(function(root){
'use strict';
var config=root.COURSE_SYNC_CONFIG||{},store=null,user=null,model=null,data=null,onUpdate=function(){},busy=false,authBusy=false;
var device=null,timer=null,phase='正在确认学习账号…',extra=[],tokenError=false,lastMaterialized='',lastGood='',stopped=false,authRetry=false;
var original={mistakes:'disease-biology-mistakes-v1',mastery:'disease-biology-mastery-v1'};
var mirrorPrefix='',questionMap=Object.create(null),extrasByUser=Object.create(null);
try{store=root.localStorage;}catch(e){}
function read(key){try{return store?store.getItem(key):null;}catch(e){return null;}}
var adapter={getItem:function(key){return read(mirrorPrefix+key);},setItem:function(key,value){if(!store)throw new Error('浏览器存储不可用');store.setItem(mirrorPrefix+key,value);}};
function esc(value){return String(value==null?'':value).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function legacy(){var notebook={version:1,items:[]},mastery=[];try{var n=JSON.parse(read(original.mistakes)||'null');if(n&&n.version===1&&Array.isArray(n.items))notebook=n;}catch(e){}try{var m=JSON.parse(read(original.mastery)||'[]');if(Array.isArray(m))mastery=m.filter(function(x){return typeof x==='string';});}catch(e){}return {notebook:notebook,mastery:mastery};}
function box(){return root.document&&document.getElementById('course-sync-panel');}
function countPending(){return model?model.pending().length+extra.length:0;}
function draw(){var el=box();if(!el)return;
 var old=legacy(),count=old.notebook.items.length+old.mastery.length;
 var identity=user?'学习账号：'+esc(user.username):'未登录 · 记录保存在当前浏览器';
 el.innerHTML='<div class="cloud-sync-bar"><div class="cloud-sync-message"><strong>'+identity+'</strong><span role="status">'+esc(phase)+(countPending()?' · 待同步 '+countPending()+' 条':'')+'</span></div><div class="cloud-sync-actions">'+
 (user?'<button type="button" data-cloud-action="sync"'+(busy||!config.endpoint?' disabled':'')+'>立即同步</button>':'')+
 '<button type="button" data-cloud-action="login">'+(user?'重新登录':'登录并同步')+'</button>'+
 (user&&count?'<button type="button" data-cloud-action="import" title="只补充云端缺少的记录，保留原记录">导入本机旧记录（'+count+'）</button>':'')+
 '<button type="button" data-cloud-action="export">导出备份</button><a href="'+esc(config.portalUrl||'/course-atlas/')+'">课程总入口 ↗</a></div></div>';
 if(document.body){document.body.classList.add('has-cloud-sync');document.documentElement.style.setProperty('--cloud-sync-height',el.offsetHeight+'px');}
}
function compact(item){var out={};['key','id','source','fingerprint','status','wrongCount','attemptCount','createdAt','lastWrongAt','lastReviewAt','lastSelected','lastResult','manual'].forEach(function(k){if(item[k]!==undefined)out[k]=item[k];});
 if(item.snapshot){out.module=item.snapshot.module;out.chapter=item.snapshot.chapter;if(!questionMap[item.key])out.snapshot=item.snapshot;}return out;
}
function hydrate(value){var item=JSON.parse(JSON.stringify(value)),q=questionMap[item.key]||item.snapshot;
 if(!q)q={id:item.id,stem:'历史题目 '+item.id+'：当前资料未包含原题，请保留备份并核对课件。',module:item.module||'immunology',chapter:item.chapter};
 item.snapshot=q;return item;
}
function materialize(){if(!model||!user)return;
 var rows=model.projected(extra),items=[],mastery=[];
 rows.forEach(function(row){if(row.deleted)return;if(row.kind==='mistake')items.push(hydrate(row.payload));else if(row.kind==='mastery'&&row.payload.mastered)mastery.push(row.item_key);});
 items.sort(function(a,b){return a.key.localeCompare(b.key);});mastery.sort();
 var notebook=JSON.stringify({version:1,items:items}),marks=JSON.stringify(mastery),stamp=notebook+'|'+marks;
 if(stamp===lastMaterialized)return;
 adapter.setItem(original.mistakes,notebook);adapter.setItem(original.mastery,marks);lastMaterialized=stamp;onUpdate(false);
}
function schedule(){clearTimeout(timer);timer=setTimeout(flush,12000);}
function notify(change){if(!user||!model)return;
 var op;if(change.kind==='mastery')op={kind:'mastery',key:change.key,action:change.mastered?'set':'remove',value:{mastered:true}};
 else op={kind:'mistake',key:change.key,action:change.action,value:change.item?compact(change.item):undefined,deltaWrong:change.deltaWrong||0,deltaAttempts:change.deltaAttempts||0,statusChanged:!!change.statusChanged};
 try{model.enqueue(op);phase=config.endpoint?'已保存在本机，稍后自动同步':'云同步待配置 · 更改已保存在本机';}catch(e){extra.push(op);phase='待传队列无法保存，请保持当前页并导出备份';}
 draw();schedule();
}
function endpoint(){try{var url=new URL(config.endpoint);if(url.protocol==='https:'&&/^[a-z0-9-]+\.supabase\.co$/.test(url.hostname)&&!url.username&&!url.password&&!url.port&&url.pathname==='/functions/v1/course-sync')return url.href;}catch(e){}return null;}
async function flush(){if(stopped||busy||!user||!model)return;
 var target=endpoint();if(!target){phase='云同步待配置 · 当前更改保存在本机';draw();return;}
 if(root.navigator&&navigator.onLine===false){phase='当前离线 · 本机记录和待传队列已保留';draw();return;}
 var active=model,subject=user.id,session=root.PortalAuth.getSession&&root.PortalAuth.getSession();
 if(!session||session.user.id!==subject||session.expiresAt<=Date.now()+1000){phase='登录已过期 · 请重新登录后同步';tokenError=true;draw();return;}
 busy=true;var activeExtra=extra;draw();
 try{
  while(activeExtra.length){active.enqueue(activeExtra[0]);activeExtra.shift();}
  var rounds=0,hasMore=true;
  while(hasMore&&rounds++<30){
   var request=active.request();
   var response=await fetch(target,{method:'POST',redirect:'error',headers:{Authorization:'Bearer '+session.accessToken,'Content-Type':'application/json'},body:JSON.stringify(request),signal:AbortSignal.timeout(22000)});
   var result=await response.json().catch(function(){return null;});
   if(!response.ok){
    if(response.status===401)tokenError=true;
    var detail=result&&typeof result.error==='string'?result.error:'';
    if(!detail)detail=response.status===404?'未找到同步接口，请检查 course-sync 是否已部署。':response.status===401?'登录验证未通过，请重新登录；若仍失败，请核对同步接口的登录验证配置。':response.status>=500?'云端服务暂不可用，请确认项目已恢复运行。本机记录和待传队列已保留。':'同步请求未成功（HTTP '+response.status+'），本机记录已保留。';
    throw new Error(detail);
   }
   if(!result||!Array.isArray(result.records))throw new Error('同步接口返回内容不正确，本机待传队列已保留。');
   await active.accept(result);
   if(active!==model)break;
   await navigator.locks.request('course-sync-mirror:'+active.prefix,function(){materialize();});
   hasMore=result.hasMore||active.pending().length>0;
  }
  if(active===model){lastGood=new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'});phase=hasMore?'正在继续同步…':'已同步 · '+lastGood;tokenError=false;}
 }catch(e){if(active===model)phase=e.name==='TimeoutError'||e.name==='TypeError'?'网络暂不可用 · 本机记录和待传队列已保留':e.message;}
 finally{busy=false;draw();if(model&&(!tokenError)&&(active!==model||model.pending().length))schedule();}
}
async function activate(next){
 if((user&&user.id)===(next&&next.id)){if(next)user=next;return;}
 if(user)extrasByUser[user.id]=extra;
 user=next;model=null;mirrorPrefix='';lastMaterialized='';extra=user?(extrasByUser[user.id]||(extrasByUser[user.id]=[])):[];tokenError=false;
 if(user&&store){
  var scope='6aef571a088cf3e3567dceec:'+config.courseId+':'+user.id;mirrorPrefix='course-account-v1:'+encodeURIComponent(scope)+':';
  if(root.navigator&&navigator.locks&&root.CourseSyncModel){device=crypto.randomUUID();model=CourseSyncModel.create({storage:store,scope:scope,courseId:config.courseId,deviceId:device,lock:function(fn){return navigator.locks.request('course-sync-cache:'+scope,fn);}});
   try{await navigator.locks.request('course-sync-mirror:'+model.prefix,function(){materialize();});}catch(e){phase='本机存储空间不足，请先导出备份';}
  }else phase='当前浏览器仅支持本地保存，请用新版 Edge 或 Chrome 开启云同步';
 }
 onUpdate(true);
}
async function refreshIdentity(){if(stopped)return;if(authBusy){authRetry=true;return;}authBusy=true;
 try{var next=await root.PortalAuth.getUser();await activate(next);if(!user)phase='未登录 · 本机旧记录可在登录后导入';else if(model)phase=config.endpoint?'正在读取云端记录…':'云同步待配置 · 当前更改保存在本机';}
 catch(e){phase=user?'账号服务暂不可用 · 当前账号的本机记录已保留':'账号服务暂不可用 · 本机记录继续保留';}
 finally{authBusy=false;draw();if(authRetry){authRetry=false;refreshIdentity();}else if(user)flush();}
}
async function importLegacy(){if(!user||!model)return;
 try{
  var old=legacy(),backupKey='course-sync-original-backup-v1';
  if(!read(backupKey))store.setItem(backupKey,JSON.stringify({savedAt:new Date().toISOString(),notebook:old.notebook,mastery:old.mastery}));
  old.notebook.items.forEach(function(item){if(!item||typeof item.key!=='string'||!item.snapshot)return;model.enqueue({kind:'mistake',key:item.key,action:'import',value:compact(item)});});
  old.mastery.forEach(function(id){model.enqueue({kind:'mastery',key:id,action:'import',value:{mastered:true}});});
  await navigator.locks.request('course-sync-mirror:'+model.prefix,function(){materialize();});phase='旧记录已加入待传队列 · 仅补充缺项';draw();flush();
 }catch(e){phase='导入尚未全部完成，原记录仍保留，请先导出备份';draw();}
}
function exportBackup(){
 var notebook=null,mastery=[];try{notebook=JSON.parse(adapter.getItem(original.mistakes)||'null');}catch(e){}try{mastery=JSON.parse(adapter.getItem(original.mastery)||'[]');}catch(e){}
 var backup={version:1,courseId:config.courseId,exportedAt:new Date().toISOString(),account:user?{id:user.id,username:user.username}:null,notebook:notebook,mastery:mastery,unclaimedBrowserRecords:legacy()};
 var url=URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)],{type:'application/json'}));var a=document.createElement('a');a.href=url;a.download='疾病学习记录备份_'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);
}
function start(options){data=options.data;onUpdate=options.onUpdate||function(){};
 ['practice','legacy','recall'].forEach(function(source){(data[source]||[]).forEach(function(q){questionMap[source+':'+q.id]=q;});});
 draw();if(root.PortalAuth)refreshIdentity();else{phase='登录组件未载入，本机记录继续保留';draw();}
 document.addEventListener('click',function(event){var button=event.target.closest('[data-cloud-action]');if(!button)return;
  var action=button.dataset.cloudAction;if(action==='sync')flush();if(action==='import')importLegacy();if(action==='export')exportBackup();
  if(action==='login'){if(root.PortalAuth)root.PortalAuth.login(location.href).catch(function(e){phase=e.message;draw();});else{phase='登录组件未载入，请刷新页面后重试';draw();}}
 });
 root.addEventListener('online',function(){refreshIdentity();});
 root.addEventListener('resize',draw);
 root.addEventListener('storage',function(e){if(e.key&&e.key.indexOf('authing-spa:1:6aef571a088cf3e3567dceec:')===0){refreshIdentity();return;}if(model&&e.key&&e.key.indexOf(model.prefix)===0){navigator.locks.request('course-sync-mirror:'+model.prefix,function(){materialize();}).catch(function(){});schedule();}});
 document.addEventListener('visibilitychange',function(){if(!document.hidden){if(tokenError)refreshIdentity();else flush();}});
 setInterval(function(){if(!document.hidden)flush();},60000);
}
root.CourseSync={storage:adapter,start:start,notify:notify,flush:flush,exportBackup:exportBackup};
})(window);
