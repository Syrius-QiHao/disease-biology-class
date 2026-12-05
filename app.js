/* Generated performance runtime; source: course-atlas/shared */
window.StudyBuildVersion="20261205-library-v1-748af5f0b6a7";
window.STUDY_SITES={"portal":{"folder":"course-atlas","name":"温医大整合课程","url":"https://syrius-qihao.github.io/course-atlas/","local":false,"published":true,"status":"ready"},"disease-biology":{"folder":"disease-biology-class","name":"疾病的生物学基础","url":"https://syrius-qihao.github.io/disease-biology-class/","local":false,"published":true,"status":"ready"},"urinary-system":{"folder":"urinary-system-class","name":"泌尿系统","url":"https://syrius-qihao.github.io/urinary-system-class/","local":false,"availabilityConfirmedBy":"user on 2026-11-25","published":false,"status":"planned"},"immune-system-diseases":{"folder":"immune-system-class","name":"免疫系统","url":"https://syrius-qihao.github.io/immune-system-class/","local":false,"availabilityConfirmedBy":"user on 2026-11-25","published":false,"status":"planned"},"cardiovascular-system":{"folder":"cardiovascular-system-class","name":"心血管系统","url":"https://syrius-qihao.github.io/cardiovascular-system-class/","local":false,"availabilityConfirmedBy":"user on 2026-11-25","published":true,"status":"framework"},"hematology":{"folder":"hematology-class","name":"血液系统","url":"https://syrius-qihao.github.io/hematology-class/","local":false,"availabilityConfirmedBy":"user on 2026-11-25","published":false,"status":"planned"},"atlas":{"folder":"medical-atlas","name":"医学图谱","url":"https://syrius-qihao.github.io/medical-atlas/","local":true,"availabilityConfirmedBy":"user on 2026-11-25","published":true,"status":"ready"},"regional-anatomy":{"folder":"regional-anatomy-class","name":"局部解剖学整合课程","url":"https://syrius-qihao.github.io/regional-anatomy-class/","local":true,"published":true,"status":"ready"}};

(function(){'use strict';const defs=window.STUDY_SITES;const local=location.protocol==='file:'||['127.0.0.1','localhost','::1'].includes(location.hostname);function url(key,hash){const d=defs[key];if(!d||d.status==='planned')return '';let value='';if(local&&d.local)value=new URL('../'+d.folder+'/index.html',location.href).href;else if(d.published&&d.url)value=d.url;if(!value)return '';try{const u=new URL(value);if(!['https:','http:','file:'].includes(u.protocol)||u.username||u.password)return '';if(hash)u.hash=hash;return u.href;}catch{return '';}}window.StudyLinks={url,local,courseUrl:function(course,hash){return url(course.siteKey||course.id,hash);}};})();

(() => {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const target = () => document.querySelector('#main, #app');
  function fail(message = '页面资料暂时无法载入。请重试，或返回课程首页。') {
    const el = target();
    if (el) el.innerHTML = `<section class="content-panel load-error" role="alert"><h1>暂时无法打开内容</h1><p>${escape(message)}</p><button type="button" class="button" data-reload-page>重试</button> <a class="button" href="#home">返回首页</a></section>`;
  }
  function params(raw) {
    const result = new URLSearchParams(raw);
    for (const key of ['page', 'image', 'paragraph']) {
      if (result.has(key) && !/^[1-9]\d{0,6}$/.test(result.get(key))) result.delete(key);
    }
    return result;
  }
  function page(value, first, last) {
    const n = Number(value);
    return Math.min(last, Math.max(first, Number.isSafeInteger(n) ? n : first));
  }
  // Availability remains explicit when the optional provenance UI fails to load.
  window.SourceYears ||= {source:()=>'',question:()=>'',citation:()=>'',label:()=> '年份信息暂不可用'};
  function parseRoute(hash, defaultPage='home') {
    const raw=String(hash||'').replace(/^#/,'')||defaultPage, parts=raw.split('?');let tokens;
    try { tokens=parts[0].split('/').map(decodeURIComponent); } catch { tokens=['missing']; }
    if(raw.length>8192)tokens=['missing'];
    return {name:tokens[0]||defaultPage,id:tokens[1]||'',path:tokens.join('/')||defaultPage,params:params(parts.slice(1).join('?'))};
  }
  window.StudyRuntime = {fail, params, page, escape, parseRoute};
  document.addEventListener('DOMContentLoaded',()=>{if(!window.StudyBooted)fail('必要脚本未载入，请重试。');});
  const base = new URL('./', location.href);
  function variant(original, size = 'preview') {
    try {
      const url = new URL(original, location.href);
      if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return original;
      const path = decodeURIComponent(url.pathname.slice(base.pathname.length));
      if (!/^(?:images|netter|study-images|assets)\/.+\.(?:jpe?g|png)$/i.test(path)) return original;
      return new URL('optimized/' + path + (size === 'thumb' ? '.thumb.webp' : '.preview.webp'), base).href + '?v=20261201-p2';
    } catch { return original; }
  }
  function image(original, options = {}) {
    const src = variant(original, options.size);
    const dimensions = options.width && options.height ? ` width="${Number(options.width)}" height="${Number(options.height)}"` : '';
    return `<img src="${escape(src)}" data-medical-image data-original="${escape(original)}" data-preview="${escape(src)}" data-loading="true" alt="${escape(options.alt || '医学图片')}"${dimensions} loading="${options.eager ? 'eager' : 'lazy'}" decoding="async"${options.className ? ` class="${escape(options.className)}"` : ''}>`;
  }
  window.StudyMedia = {variant, image};
  document.addEventListener('load', event => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement)) return;
    img.removeAttribute('data-loading');
    if (img._mediaStatus) { img._mediaStatus.remove(); img._mediaStatus = null; }
  }, true);
  document.addEventListener('error', event => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || !img.matches('[data-medical-image]') || img._mediaStatus) return;
    img.hidden = true;
    const status = document.createElement('span');
    status.className = 'media-error'; status.setAttribute('role', 'status');
    status.append(document.createTextNode('图片暂时无法加载。 '));
    const retry = document.createElement('button'); retry.type = 'button'; retry.className = 'button'; retry.textContent = '重试图片';
    retry.addEventListener('click', () => {
      status.remove(); img._mediaStatus = null; img.hidden = false;
      const url = new URL(img.dataset.preview || img.dataset.original, location.href); url.searchParams.set('retry', Date.now()); img.src = url.href;
    });
    status.append(retry);
    const original = document.createElement('a'); original.href = img.dataset.original; original.target = '_blank'; original.rel = 'noopener noreferrer'; original.textContent = ' 查看高清原图'; status.append(original);
    (img.closest('button, a') || img).insertAdjacentElement('afterend', status); img._mediaStatus = status;
  }, true);
  document.addEventListener('click', event => {
    if (event.target.closest('[data-reload-page]')) location.reload();
    const button = event.target.closest('[data-load-original]');
    if (!button) return;
    const img = document.querySelector('#info-dialog img[data-medical-image]');
    if (img) { img.hidden = false; img.src = img.dataset.original; button.disabled = true; button.textContent = '已载入高清原图'; }
  });
})();

/* End generated performance runtime. */
(function(){
'use strict';
window.StudyBooted=true;
if(!window.StudyRuntime){document.querySelector('#main,#app').innerHTML='<section role="alert"><h1>必要脚本未载入</h1><p>请检查网络后刷新页面。</p><a href="">重新打开</a></section>';return;}

var Years=window.SourceYears;
var Library=window.MedicalLibrary;
var data=null;
var quiz=null;
var previousRoute=null;
var bankQueue=[];
var pptFiles=window.PPT_FILES||[];
var updateLog=[{date:'2026-12-05',title:'分类、关联与复习功能完善',items:['原始资料调整为外部共享入口，来源年份与页码保留。','题库增加标准题型与系统、疾病、知识点关联筛选；存疑答案不自动判分。','背诵整合名词解释和简答题，增加收藏、关键词提纲和掌握状态筛选。']},{date:'2026-11-28',title:'近期更新安排',items:['近期主要维护《疾病的生物学基础》《局部解剖学》题库；其他课程、图谱、切片及影像资料的扩充暂缓，计划寒假再逐步继续。','现有已上线内容继续保留。详细说明见首页的网站更新安排公告。']},{date:'2026-11-28',title:'资料与题目来源年份',items:['课件和资料按文件名、封面正文核对年份；题目分别标明考试年、资料年或所属年级。','未能确认年份的保留未注明提示；自测题的课件依据不当作考试年份。']},{date:'2026-11-23',title:'学习记录云同步接入',items:['接入课程页面的登录和同步状态，错题本与背诵掌握标记可按账号同步。','保留寄生虫、微生物、资料题去重和逐题作答；旧浏览器记录可手动导入，原记录继续保留。','同步失败时保留本机待传队列，并提示接口部署、登录或云端服务问题。']},{date:'2026-11-19',title:'寄生虫、微生物资料与逐题练习',items:['新增寄生虫学2章、微生物学5章，共7份课件、60节梳理，保留原文件下载和具体页码。','核对23条相关习题；16条考点可对应、5条存疑、2条不完整，恢复原图中可确认的4题选项。','补充11条跨学科习题关联，保留原题号；题库改为一次一道，手动提交后查看解析，答错继续进入错题本。']},{date:'2026-11-11',title:'资料题库合并更新',items:['课程练习题统一合并至资料题库，按题干去重；选项不同的重复题只保留一个版本。','补充题目来源位置、课件核对信息和待核提示，支持搜索与筛选。']},{date:'2026-11-08',title:'学习记录同步接入',items:['新增学习账号与同步状态入口，支持错题本和背诵掌握标记按账号保存。','本机旧记录可手动导入；离线记录保留在本机，联网并登录后继续同步。','支持导出学习记录备份；云端是否已连接请查看页面顶部状态。']},{
date:'2026-11-06',title:'题库与学习功能更新',items:[
'免疫学练习题去重后收录 283 题，标注题目来源与对应课件；存疑题暂不收录。',
'整合发病学总论及应激、缺氧、休克、发热、缺血再灌注损伤五个专题，补充课件、题目和背诵卡。',
'新增免疫知识点梳理，按细胞查看相关分子、作用和易混点。',
'选择题支持选好后手动提交，显示对错与解析；答错自动加入错题本，方便回头复习。',
'首页移除三个统计卡片，新增更新日志，方便查看网站变化。'
]}];
var state={xtSection:'all',xtStatus:'all',xtQuery:'',xtPage:1,bankTab:'practice',bankChapter:'all',bankType:'all',bankTopic:'all',bankSource:'all',bankPageIndex:1,reciteChapter:'all',mapModule:'immunology',bankModule:'immunology',reciteModule:'immunology',pptModule:'immunology',mistakeModule:'all',mistakeType:'all',mistakeStatus:'pending',bankSystem:'all',bankDisease:'all',bankKnowledge:'all',reciteType:'all',reciteStatus:'all',reciteFavorite:'all',knowledgeScope:'immune',knowledgeModule:'immunology',knowledgeChapter:'all'};
var mastery=new Set();
function learningStorage(){try{return window.CourseSync?window.CourseSync.storage:window.localStorage;}catch(e){return null;}}
function readMastery(){try{var store=learningStorage();mastery=new Set(JSON.parse(store&&store.getItem('disease-biology-mastery-v1')||'[]'));}catch(e){mastery=new Set();}}
readMastery();
var app=document.getElementById('app');
function esc(v){return String(v==null?'':v).replace(/学习通免疫题目(?:\.docx)?|学习通题目|学习通/g,'课程练习资料').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function clean(v){return String(v||'').replace(/\*\*/g,'');}
function icon(name){
var paths={
notebook:'<path d="M5 3h14v18H5zM9 3v18M12 8h4M12 12h4M12 16h3"/>',
home:'<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-7h6v7"/>',
map:'<circle cx="12" cy="4" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 6v6M5 17v-5h14v5"/>',
bank:'<path d="M4 4h7a3 3 0 0 1 3 3v14H7a3 3 0 0 0-3 0zM20 4h-3a3 3 0 0 0-3 3v14h3a3 3 0 0 1 3 0z"/>',
recite:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
slides:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 9h10M7 12h7"/>',
layers:'<path d="m12 2 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 17l9 5 9-5"/>',
search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
menu:'<path d="M3 6h18M3 12h18M3 18h18"/>'
};
return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(paths[name]||paths.home)+'</svg>';
}
function route(){if(location.hash==='#xuexitong'){state.bankTab='legacy';state.bankModule='immunology';location.hash='#bank';}var parsed=window.StudyRuntime.parseRoute(location.hash,'home');return {path:parsed.path,query:parsed.params};}
function go(hash){location.hash=hash;}
function chapter(id){return allChapters().find(function(c){return c.id===id;});}

function allChapters(){return data.chapters.concat(data.pathogenesisChapters||[],data.supplementalChapters||[]);}
function moduleChapters(id){return allChapters().filter(function(c){return (c.module||'immunology')===id;});}
function courseRefsText(refs){return (refs||[]).map(function(r){return r.file+'（'+Years.label(r.file)+'） · '+(r.format==='pdf'?'PDF 第':'幻灯片第')+r.pages.join('、')+'页';}).join('；');}
function courseQuestionButton(q,source,text){return '<a class="link" href="#bank" data-bank-module="'+esc(q.module||'immunology')+'" data-bank-tab="'+source+'" data-bank-question="'+esc(q.id)+'">'+esc(text||q.prompt||q.stem)+'</a>';}
function supplementalModule(m){
 var chapters=moduleChapters(m.id),number=m.id==='parasitology'?'03':'04';
 return '<div class="module-hero"><div><div class="eyebrow">MODULE '+number+' · 现有资料已整理</div><h1>'+esc(m.name)+'</h1><p>'+esc(m.description)+'</p></div><div class="module-number">'+number+'</div></div><div class="quick-links"><a href="#map" data-open-module="map" data-open-value="'+m.id+'">章节导图</a><a href="#ppt" data-open-module="ppt" data-open-value="'+m.id+'">共享资料入口</a><a href="#bank" data-bank-module="'+m.id+'" data-bank-tab="practice">考点自测</a><a href="#bank" data-bank-module="'+m.id+'" data-bank-tab="recall">考试回忆</a></div><div class="subtle-alert">按实际收到的课件顺序整理。PDF采用文件实际页码，PPTX采用幻灯片序号。存疑习题保留核对说明，题干或选项不全时不自动判分。</div><div class="chapter-grid">'+chapters.map(function(c){return '<a class="chapter-card" href="#chapter/'+c.id+'"><small>CHAPTER '+String(c.number).padStart(2,'0')+'</small><h3>'+esc(c.title)+'</h3><p>'+esc(c.topics[0].body)+'</p><div class="foot">'+c.topics.length+' 节 · '+c.pages+(c.filename.endsWith('.pdf')?' 页 PDF':' 张幻灯片')+'<br>'+esc(c.filename)+'</div></a>';}).join('')+'</div>';
}
function chapterCourseExtras(c){
 if(!c.crossLinks)return '';
 var links=(c.crossLinks||[]).map(function(x){return '<div class="course-link"><h3>'+esc(x.title)+'</h3><p>'+esc(x.note)+'</p>'+sourceChip(x.citation)+'</div>';}).join('');
 var refs=[];
 ['practice','recall','legacy'].forEach(function(source){(data[source]||[]).forEach(function(q){
  if(q.archiveOnly||q.mergedInto)return;
  var associated=(q.crossCourseRefs||[]).some(function(r){return r.file===c.filename;});
  if(q.chapter===c.id||associated)refs.push('<li>'+courseQuestionButton(q,source,q.id+' · '+(q.prompt||q.stem))+'<small>'+esc(q.chapter===c.id?(q.reviewStatus||'已归档'):(q.crossCourseStatus==='supplemented'?'跨章节课件依据补充':'仅作主题关联，原核对状态保留'))+'</small></li>');
 });});
 return (links?'<section class="topic-card"><h2>跨章节联系</h2>'+links+'</section>':'')+(refs.length?'<section class="topic-card"><h2>相关习题与考点</h2><p>点题目进入对应题库；同一道题保留原来的编号与学科分类。</p><ul class="course-question-links">'+refs.join('')+'</ul></section>':'');
}

function module(id){return data.modules.find(function(m){return m.id===id;});}
function sourceText(cit){return String(cit||'').replace(/[SP]\d{2}/g,function(id){return data.files[id]||id;});}
function sourceChip(cit){return '<div class="citation"><span>来源 · </span>'+esc(sourceText(cit))+Years.citation(cit)+'</div>';}
function statusClass(s){return (s==='已整理'||s==='已学完'||s==='现有资料已整理')?'ready':s==='学习中'?'current':'';}
function selected(v,target){return v===target?' selected':'';}
function navItem(href,name,label,active){return '<a class="nav-item'+(active?' active':'')+'" href="#'+href+'">'+icon(name)+'<span>'+label+'</span></a>';}
function shell(content,r){
var key=r.path.split('/')[0];
var crumbs={home:'课程首页',map:'思维导图',bank:'题库',xuexitong:'课程练习资料',recite:'问答背诵',ppt:'共享资料',diseases:'系统疾病',knowledge:'知识点梳理',mistakes:'错题本',module:'课程模块',chapter:'章节学习',search:'搜索结果'};
var crumb=crumbs[key]||'课程首页';
if(key==='module'){var m=module(r.path.split('/')[1]);if(m)crumb=m.name;}
if(key==='chapter'){var c=chapter(r.path.split('/')[1]);if(c)crumb=c.title;}
return '<div class="layout">'+
'<div class="overlay" id="overlay"></div><aside class="side" id="side">'+
'<a class="brand" href="#home"><span class="brand-symbol">生</span><span class="brand-text"><strong>疾病的生物学基础</strong><small>CLASS STUDY ATLAS</small></span></a>'+
'<div class="nav-label">学习空间</div>'+
navItem('home','home','课程首页',key==='home')+
navItem('map','map','思维导图',key==='map')+
navItem('knowledge','layers','知识点梳理',key==='knowledge')+
navItem('bank','bank','题库',key==='bank')+
navItem('mistakes','notebook','错题本',key==='mistakes')+
navItem('recite','recite','问答背诵',key==='recite')+
navItem('diseases','layers','系统疾病',key==='diseases')+
navItem('ppt','slides','共享资料',key==='ppt')+
'<div class="nav-label">课程模块</div>'+
navItem('module/immunology','layers','免疫学',r.path==='module/immunology'||key==='chapter')+
navItem('module/pathogenesis','layers','发病学',r.path==='module/pathogenesis')+
navItem('module/parasitology','layers','寄生虫学',r.path==='module/parasitology')+
'<div class="side-footer"><strong>资料持续整理中</strong>课件与题目保留来源。免疫学及发病学资料已整合，考试回忆仅供复习定位。</div></aside>'+
'<div class="main"><header class="topbar"><div style="display:flex;align-items:center;gap:10px;min-width:0"><button class="mobile-menu" aria-label="打开菜单" id="menuBtn">'+icon('menu')+'</button><div class="crumb">疾病的生物学基础 / <strong>'+esc(crumb)+'</strong></div></div>'+
'<div class="top-actions"><form class="search-form" id="globalSearch">'+icon('search')+'<input aria-label="搜索知识点" name="q" placeholder="搜索知识点、题目..." autocomplete="off"></form><div class="avatar" title="班级学习站">学</div></div></header>'+
'<main class="container">'+content+'<footer class="site-footer">《疾病的生物学基础》班级学习站 · 资料依课件整理，页码指幻灯片顺序。考试回忆并非正式试卷。<br>免疫学按幻灯片序号标注，发病学按PDF页码并列幻灯片序号。其余模块随课程进度补充。</footer></main></div></div>';
}
function maintenanceNotice(){return "<details class=\"maintenance-notice\"><summary><span class=\"maintenance-title\">网站更新安排</span><span class=\"maintenance-brief\">近期主要维护病生与局解题库，其他资料扩充暂缓</span><time datetime=\"2026-11-28\">2026.11.28</time></summary><div class=\"maintenance-body\"><p>近期进入期末复习阶段，我还需要兼顾课程、实验等安排。图谱、切片、影像等资料的核对和网站开发工作量较大，工具使用额度限制也影响了持续整理的效率，因此决定暂缓网站的大规模更新。</p><p>接下来主要维护和补充《疾病的生物学基础》《局部解剖学》的题库；其他课程、图谱、切片及影像资料的扩充暂时暂停，计划寒假有时间后再逐步继续。现有已上线内容继续保留，已经搜集和处理的资料也会保存。</p><p>更新节奏会优先兼顾学业安排和内容准确性，感谢大家理解。</p></div></details>";}
function home(){
var cards=[
{href:'map',icon:'☷',title:'思维导图',desc:'从整门课进入，沿着章节与机制线索梳理知识。'},
{href:'bank',icon:'▤',title:'题库',desc:'按模块、题源和题型查找课件自测、考试回忆与旧资料核对题。'},
{href:'recite',icon:'▣',title:'问答题背诵',desc:'遮住答案先回忆，再按来源页码查缺补漏。'},
{href:'ppt',icon:'▧',title:'共享资料',desc:'原始资料由独立共享网盘保存，站内保留来源索引。'}
];
return maintenanceNotice()+'<section class="hero"><div class="hero-copy"><div class="eyebrow">DISEASE BIOLOGY · COURSE ATLAS</div><h1>疾病的生物学基础</h1><p>免疫学、发病学及现有寄生虫与微生物课件按模块整理，练习题和考试回忆保留来源与核对状态。通过知识梳理、练习和错题复习串起学习进度。</p><div class="hero-actions"><a class="btn btn-primary" href="#map">打开思维导图 <span>↗</span></a><a class="btn btn-secondary" href="#module/immunology">开始学免疫</a></div></div><div class="hero-art"><div class="orbit"><div class="orbit-core">疾病的<br>生物学基础</div><span class="orbit-node a">知识结构</span><span class="orbit-node b">考点定位</span><span class="orbit-node c">机制串联</span></div><div class="hero-small">LEARN · CONNECT · RECALL</div></div></section>'+
'<div class="section-heading"><div><div class="eyebrow">CHOOSE YOUR PATH</div><h2>从这里开始</h2><p>导图、知识梳理、练习和背诵，按学习需要进入。</p></div></div>'+
'<div class="gateway-grid">'+cards.map(function(c){return '<a class="gateway" href="#'+c.href+'"><span class="gate-icon">'+c.icon+'</span><span class="arrow">↗</span><h3>'+c.title+'</h3><p>'+c.desc+'</p></a>';}).join('')+'</div>'+
'<a class="kg-home-banner" href="#knowledge"><div><span class="eyebrow">细胞与分子</span><strong>知识点梳理</strong><p>CD4 T、CD8 T、B细胞…按细胞找分子，按分子查作用。</p></div><span class="kg-home-action">打开免疫学梳理 →</span></a>'+
'<a class="notebook-entry-banner" href="#mistakes"><span><strong>错题本</strong><small>把做错的题留下，选好答案后提交，再回看解析。</small></span><span class="notebook-entry-count"><b data-notebook-count>'+quiz.pendingCount()+'</b> 题待复习 →</span></a>'+
'<div class="section-heading" id="modules"><div><div class="eyebrow">COURSE MODULES</div><h2>课程模块</h2><p>先把已学内容整理清楚，其余内容随着课程推进补充。</p></div><span class="link">共 8 个模块</span></div>'+
'<div class="module-grid">'+data.modules.map(function(m,i){return '<a class="module-card'+(i===0?' featured':'')+'" href="#module/'+m.id+'"><div class="mod-top"><span class="number">'+String(i+1).padStart(2,'0')+' / MODULE</span><span class="status '+statusClass(m.status)+'">'+m.status+'</span></div><h3>'+esc(m.name)+'</h3><p>'+esc(m.description)+'</p><div class="mod-foot">'+(i===0?'进入 15 章目录 →':i===1?'查看已讲主题 →':'查看模块 →')+'</div></a>';}).join('')+'</div>'+
'<div class="study-banner"><div><strong>发病学五个专题已学完</strong><p>应激、缺氧、休克、发热、缺血再灌注损伤，已按六份PDF整理总论与专题。</p></div><a class="link" href="#module/pathogenesis">查看发病学 →</a></div>'+homeUpdateLog();
}
function homeUpdateLog(){
return '<section class="update-log" aria-labelledby="update-log-title"><div class="section-heading"><div><div class="eyebrow">WHAT’S NEW</div><h2 id="update-log-title">更新日志</h2><p>记录新增资料与功能变化。</p></div></div><ol class="update-log-list">'+updateLog.map(function(entry,i){return '<li class="update-log-entry"><div class="update-log-meta"><time datetime="'+esc(entry.date)+'">'+esc(entry.date)+'</time>'+(i===0?'<span class="update-log-latest">最新</span>':'')+'</div><div class="update-log-content"><h3>'+esc(entry.title)+'</h3><ul>'+entry.items.map(function(item){return '<li>'+esc(item)+'</li>';}).join('')+'</ul></div></li>';}).join('')+'</ol></section>';
}
function modulePage(id){
var m=module(id);if(!m)return notFound();
if(moduleChapters(id).length&&id!=='immunology'&&id!=='pathogenesis')return supplementalModule(m);
if(id==='pathogenesis'){
return '<div class="module-hero"><div><div class="eyebrow">MODULE 02 · 五专题已学完</div><h1>发病学</h1><p>总论加应激、缺氧、休克、发热、缺血再灌注损伤。按PDF页码回看知识点，再到题库和背诵卡复习。</p></div><div class="module-number">02</div></div><div class="quick-links"><a href="#bank" data-bank-module="pathogenesis" data-bank-tab="legacy">进入发病学题库 ↗</a><a href="#ppt" data-open-module="ppt" data-open-value="pathogenesis">共享资料入口 ↗</a><a href="#recite" data-open-module="recite" data-open-value="pathogenesis">问答背诵 ↗</a><a href="#map" data-open-module="map" data-open-value="pathogenesis">专题导图 ↗</a></div><div class="chapter-grid">'+(data.pathogenesisChapters||[]).map(function(c){var n=(data.legacy||[]).filter(function(q){return q.chapter===c.id;}).length;return '<a class="chapter-card" href="#chapter/'+c.id+'"><small>CHAPTER '+String(c.number).padStart(2,'0')+'</small><h3>'+esc(c.title)+'</h3><p>'+esc(c.topics[0].body)+'</p><div class="foot">'+c.topics.length+' 节 · 资料题 '+n+' 条 · '+esc(c.filename)+'</div></a>';}).join('')+'</div>';
}
if(id!=='immunology'){
var nRecall=data.recall.filter(function(q){return q.module===id;}).length;
var nPractice=data.practice.filter(function(q){return q.module===id;}).length;
return '<div class="page-head"><div><div class="eyebrow">COURSE MODULE</div><h1>'+esc(m.name)+'</h1><p>模块状态与已确认的学习进度</p></div><span class="status '+statusClass(m.status)+'">'+m.status+'</span></div>'+
'<div class="placeholder"><div class="eyebrow">'+(id==='pathogenesis'?'IN PROGRESS':'COMING SOON')+'</div><div class="big">'+(id==='pathogenesis'?'目前已讲四个主题':'未完待续')+'</div><p>'+esc(m.description)+' 回忆题已按学科先行归档，自测题依回忆考点新编；课程知识内容仍待课件补充。</p>'+(m.topics.length?'<div class="pill-row">'+m.topics.map(function(t){return '<span class="pill">'+esc(t)+'</span>';}).join('')+'</div>':'')+'<a class="btn btn-soft" href="#bank" data-bank-module="'+id+'" data-bank-tab="recall">考试回忆 '+nRecall+' 条 · 自测 '+nPractice+' 题 →</a></div>';
}
return '<div class="module-hero"><div><div class="eyebrow">MODULE 01 · 已整理</div><h1>免疫学</h1><p>从抗原和抗体出发，连起补体、免疫细胞、抗原提呈、免疫应答以及耐受与超敏反应。内容逐条保留课件来源，便于回看原页。</p></div><div class="module-number">01</div></div>'+
'<div class="quick-links"><a href="#knowledge">细胞与分子梳理 ↗</a><a href="#map">查看思维导图 ↗</a><a href="#bank" data-bank-module="immunology" data-bank-tab="practice">进入题库 ↗</a><a href="#recite">开始问答背诵 ↗</a><a href="#ppt">查看原始课件 ↗</a></div>'+
'<div class="section-heading"><div><div class="eyebrow">CHAPTERS</div><h2>按课件顺序学习</h2><p>15 个章节 · '+data.chapters.reduce(function(n,c){return n+c.topics.length;},0)+' 条来源清楚的知识梳理</p></div></div>'+
'<div class="chapter-grid">'+data.chapters.map(function(c){return '<a class="chapter-card" href="#chapter/'+c.id+'"><small>CHAPTER '+String(c.number).padStart(2,'0')+'</small><h3>'+esc(c.title)+'</h3><p>'+esc(clean(c.topics[0]?c.topics[0].body:''))+'</p><div class="foot">'+esc(c.filename)+' · '+c.topics.length+' 节</div></a>';}).join('')+'</div>';
}

function pptPage(){return Library.resourcesPage();}
function mapPage(){
var m=module(state.mapModule)||data.modules[0];
var select='<select class="filter-select" data-filter="mapModule" aria-label="选择模块">'+data.modules.map(function(x){return '<option value="'+x.id+'"'+selected(x.id,state.mapModule)+'>'+esc(x.name)+' · '+x.status+'</option>';}).join('')+'</select>';
var head='<div class="page-head"><div><div class="eyebrow">VISUAL LEARNING</div><h1>思维导图</h1><p>先看整体，再沿分支进入章节；每个节点都可以打开对应内容。</p></div>'+select+'</div>';
if(m.id==='pathogenesis')return head+'<div class="map-board"><div class="map-root">发病学<br><small>总论与五个已学专题</small></div><div class="chapter-grid">'+(data.pathogenesisChapters||[]).map(function(c){return '<a class="map-node" href="#chapter/'+c.id+'"><span>'+c.number+'</span>'+esc(c.title)+'<p>'+esc(c.topics[0].body)+'</p></a>';}).join('')+'</div></div>';
if(m.id!=='immunology'){var chapters=moduleChapters(m.id);if(!chapters.length)return head+placeholderFor(m);return head+'<div class="map-board"><div class="map-root">'+esc(m.name)+'<br><small>现有课件知识主线</small></div><div class="chapter-grid">'+chapters.map(function(c){return '<a class="map-node" href="#chapter/'+c.id+'"><span>'+c.number+'</span>'+esc(c.title)+'<p>'+esc(c.topics.map(function(t){return t.title;}).join(' · '))+'</p></a>';}).join('')+'</div></div><div class="subtle-alert">'+esc(m.description)+'</div>';}
var groups=[{title:'基础与效应分子',desc:'从免疫概念到可参与效应的分子',ids:['S01','S02','S03','S04','S05']},{title:'细胞识别与提呈',desc:'谁识别抗原，信息如何传给 T/B 细胞',ids:['S06','S07','S08','S09','S10']},{title:'应答、调节与应用',desc:'怎样应答，何时造成疾病，如何检测',ids:['S11','S12','S13','S14','S15']}];
return head+'<div class="map-board"><div class="map-root">免疫学<br><small style="font-size:11px;color:#a8d0c8;font-weight:500">15 章知识主线</small></div><div class="map-clusters">'+groups.map(function(g){return '<div class="map-cluster"><h3>'+g.title+'</h3><p>'+g.desc+'</p>'+g.ids.map(function(id){var c=chapter(id);return '<a class="map-node" href="#chapter/'+id+'"><span>'+String(c.number).padStart(2,'0')+'</span>'+esc(c.title)+'</a>';}).join('')+'</div>';}).join('')+'</div></div>'+
'<div class="map-notes"><div class="note"><strong>主线 01 · 抗原怎样被识别？</strong><p>抗原表位 → MHC 呈递 → TCR/BCR 识别 → 双信号活化。点击相关章节查看每一步。</p></div><div class="note"><strong>主线 02 · 应答何时造成疾病？</strong><p>抗体、补体和 T 细胞执行效应，也可能形成超敏反应；免疫耐受负责约束自身反应。</p></div></div>';
}
function placeholderFor(m){return '<div class="placeholder"><div class="eyebrow">'+esc(m.status)+'</div><div class="big">'+esc(m.name)+' · '+(m.status==='学习中'?'资料待补':'未完待续')+'</div><p>'+esc(m.description)+'</p>'+(m.topics.length?'<div class="pill-row">'+m.topics.map(function(t){return '<span class="pill">'+esc(t)+'</span>';}).join('')+'</div>':'')+'<a class="link" href="#module/'+m.id+'">查看模块状态 →</a></div>';}
function knowledgePage(){
 var tabs='<div class="ml-tabs"><button class="button tiny-btn" data-knowledge-scope="chapters" aria-pressed="'+(state.knowledgeScope==='chapters')+'">按学科与章节</button><button class="button tiny-btn" data-knowledge-scope="immune" aria-pressed="'+(state.knowledgeScope==='immune')+'">免疫细胞与分子</button></div>';
 if(state.knowledgeScope==='immune')return tabs+(window.CourseKnowledge?CourseKnowledge.render(state,data):'<p>免疫知识正在载入。</p>');
 var chapters=moduleChapters(state.knowledgeModule),current=chapters.find(function(c){return c.id===state.knowledgeChapter;})||chapters[0];
 var controls='<div class="filters"><label>学科<select class="filter-select" data-filter="knowledgeModule">'+data.modules.map(function(m){return '<option value="'+m.id+'"'+selected(m.id,state.knowledgeModule)+'>'+esc(m.name)+'</option>';}).join('')+'</select></label><label>章节<select class="filter-select" data-filter="knowledgeChapter">'+chapters.map(function(c){return '<option value="'+c.id+'"'+selected(c.id,current&&current.id)+'>'+esc(c.title)+'</option>';}).join('')+'</select></label></div><p class="ml-study-note">知识点收藏和掌握标记保存在当前浏览器。原背诵掌握记录继续沿用课程同步。</p>';
 return tabs+controls+Library.notice()+(current?chapterPage(current.id):'<p>该学科尚无已整理的章节内容。</p>');
}
function chapterPage(id){
var c=chapter(id);if(!c)return notFound();var mid=c.module||'immunology',isPath=mid==='pathogenesis';
var recalls=data.recall.filter(function(x){return x.chapter===id||(x.citation||'').indexOf(id)>=0;});
var verified=(data.legacy||[]).filter(function(x){return !x.archiveOnly&&!x.mergedInto&&x.chapter===id;});var cards=data.recitation.filter(function(x){return x.chapter===id;});
return '<div class="page-head"><div><div class="eyebrow">'+esc(module(mid).name)+' / CHAPTER '+String(c.number).padStart(2,'0')+'</div><h1>'+esc(c.title)+'</h1><p>知识点、机制和来源页码</p></div><a class="link" href="#module/'+mid+'">← 返回模块目录</a></div><div class="chapter-meta"><span class="meta-chip">'+esc(c.filename)+'</span><span class="meta-chip">'+c.topics.length+' 个小节</span><span class="meta-chip">'+verified.length+' 条资料题</span></div><div class="chapter-layout"><nav class="chapter-aside"><strong>本章目录</strong>'+c.topics.map(function(t,i){return '<a href="#chapter/'+id+'/'+id+'-'+(i+1)+'">'+String(i+1).padStart(2,'0')+' '+esc(t.title)+'</a>';}).join('')+'</nav><div>'+c.topics.map(function(t,i){return '<section class="topic-card" id="'+id+'-'+(i+1)+'"><small>SECTION '+String(i+1).padStart(2,'0')+'</small><h2>'+esc(t.title)+'</h2><p style="white-space:pre-line">'+esc(clean(t.body))+'</p>'+Library.statusButtons('knowledge:'+(t.id||id+'-'+(i+1)))+Library.related(id,t.id)+sourceChip(t.citation)+'</section>';}).join('')+(c.focus?'<section class="topic-card"><h2>复习要求与建议</h2>'+c.focus.map(function(t){return '<p>'+esc(sourceText(t))+'</p>';}).join('')+'</section>':'')+(c.confusions?'<section class="topic-card"><h2>易混点</h2>'+c.confusions.map(function(t){return '<h3>'+esc(t[0])+'</h3><p>'+esc(t[1])+'</p>'+sourceChip(t[2]);}).join('')+'</section>':'')+chapterCourseExtras(c)+'<div class="related-box"><h3>继续复习本章</h3><div class="related-links">'+'<a href="#bank" data-bank-module="'+mid+'" data-bank-chapter="'+id+'" data-bank-tab="legacy">资料题 · '+verified.length+' 条</a><a href="#bank" data-bank-module="'+mid+'" data-bank-chapter="'+id+'" data-bank-tab="recall">考试回忆 · '+recalls.length+' 条</a><a href="#recite" data-open-module="recite" data-open-value="'+mid+'" data-open-chapter="'+id+'">背诵卡 · '+cards.length+' 张</a>'+(mid==='immunology'?'<a href="#knowledge">细胞与分子梳理</a>':'')+'</div></div></div></div>';
}
function moduleSelect(kind){return '<select class="filter-select" data-filter="'+kind+'Module" aria-label="选择学科模块">'+data.modules.map(function(m){return '<option value="'+m.id+'"'+selected(m.id,state[kind+'Module'])+'>'+esc(m.name)+' · '+m.status+'</option>';}).join('')+'</select>';}
function chapterSelect(kind){var list=moduleChapters(state[kind+'Module']);return '<select class="filter-select" data-filter="'+kind+'Chapter" aria-label="选择章节"><option value="all">全部章节</option>'+list.map(function(c){return '<option value="'+c.id+'"'+selected(c.id,state[kind+'Chapter'])+'>'+String(c.number).padStart(2,'0')+' '+esc(c.title)+'</option>';}).join('')+'</select>';}
function questionTypeName(v){return Library.TYPE_NAMES[v]||'待分类';}
function typeSelect(){return Library.typeOptions(state.bankType,'data-filter','bankType');}
function topicSelect(){return '<select class="filter-select" data-filter="bankTopic" aria-label="选择发病学专题"><option value="all">全部专题</option>'+(data.pathogenesisTopics||[]).map(function(t){return '<option value="'+t.id+'"'+selected(t.id,state.bankTopic)+'>'+esc(t.name)+'</option>';}).join('')+'</select>';}
function sourceSelect(){return '<select class="filter-select" data-filter="bankSource" aria-label="选择资料来源"><option value="all">全部资料来源</option><option value="slides"'+selected('slides',state.bankSource)+'>课堂病例整理</option><option value="pdf"'+selected('pdf',state.bankSource)+'>整合资料 PDF</option><option value="document"'+selected('document',state.bankSource)+'>课程练习资料</option></select>';}
function bankPage(){
var m=module(state.bankModule)||data.modules[0],tab=state.bankTab;
if(tab==='xuexitong'){tab='legacy';state.bankTab='legacy';}
var all=tab==='practice'?data.practice:tab==='recall'?data.recall:(data.legacy||[]);
var list=all.filter(function(q){
 if(q.archiveOnly||q.mergedInto)return false;
 if((q.module||'immunology')!==m.id)return false;
 if(!Library.matches(q,tab,{type:state.bankType,system:state.bankSystem,disease:state.bankDisease,knowledge:state.bankKnowledge}))return false;
 if(tab==='legacy'&&state.bankSource!=='all'&&(q.sourceKind||'pdf')!==state.bankSource)return false;
 if(state.xtStatus==='review'&&!Library.uncertain(q))return false;
 if(state.xtQuery&&((q.prompt||q.stem||'')+' '+(q.options||[]).join(' ')+' '+q.id).toLowerCase().indexOf(state.xtQuery.toLowerCase())<0)return false;
 if(m.id==='pathogenesis'&&state.bankTopic!=='all'&&q.topic!==state.bankTopic)return false;
 return state.bankChapter==='all'||q.chapter===state.bankChapter||(tab==='recall'&&(q.citation||'').indexOf(state.bankChapter)>=0);
});
var signature=[m.id,tab,state.bankType,state.bankChapter,state.bankTopic,state.bankSource,state.xtStatus,state.xtQuery,state.bankSystem,state.bankDisease,state.bankKnowledge].join('|');
if(state.bankSignature!==signature){state.bankIndex=0;state.bankSignature=signature;}
if(state.bankTarget){var target=list.findIndex(function(q){return q.id===state.bankTarget;});if(target>=0)state.bankIndex=target;state.bankTarget=null;}
state.bankIndex=Math.min(Math.max(0,state.bankIndex||0),Math.max(0,list.length-1));bankQueue=list;
var head='<div class="page-head"><div><div class="eyebrow">QUESTION LIBRARY</div><h1>题库</h1><p>一次专注一道题。选好后手动提交，查看解析，再进入下一题；答错自动加入错题本。</p></div><a class="btn btn-soft" href="#mistakes">错题本 · <span data-notebook-count>'+quiz.pendingCount()+'</span> 题待复习</a></div><div class="filters">'+moduleSelect('bank')+'<div class="tabs"><button class="tab'+(tab==='practice'?' active':'')+'" data-tab="practice">考点自测</button><button class="tab'+(tab==='recall'?' active':'')+'" data-tab="recall">考试回忆</button><button class="tab'+(tab==='legacy'?' active':'')+'" data-tab="legacy">资料题库</button></div>'+(moduleChapters(m.id).length?chapterSelect('bank'):'')+(m.id==='pathogenesis'?topicSelect():'')+(tab==='legacy'?sourceSelect():'')+typeSelect()+Library.facets(all.filter(function(q){return !q.archiveOnly&&!q.mergedInto&&(q.module||'immunology')===m.id;}),tab,{system:state.bankSystem,disease:state.bankDisease,knowledge:state.bankKnowledge})+'<span class="count">'+list.length+' 条</span></div>';
var intro=tab==='practice'?'<div class="subtle-alert">此栏为新编自测题。原始资料题和考试回忆分别分类。</div>':tab==='recall'?'<div class="subtle-alert">此栏来自考试回忆图片。仅恢复原图中可确认的选项，缺失题干或选项不补造；完整题目才可自动判分。</div>':'<div class="subtle-alert">资料题已按题干合并，相同题目保留一组选项。待核题保留原文答案和核对提示，不自动判分。</div>';
var tools='<div class="filters xt-filters"><form id="materialsSearch" class="xt-search" role="search"><input name="query" type="search" value="'+esc(state.xtQuery||'')+'" placeholder="搜索题干、选项或题号" aria-label="搜索资料题目"><button type="submit" class="tiny-btn">搜索</button></form><select class="filter-select" data-material-status aria-label="资料核对状态"><option value="all"'+selected('all',state.xtStatus)+'>全部题目</option><option value="review"'+selected('review',state.xtStatus)+'>待核对</option></select><button type="button" class="tiny-btn" data-material-reset>重置</button></div>';
if(!list.length)return head+intro+tools+'<div class="empty">此筛选下暂没有已收录的题目。</div>';
var q=list[state.bankIndex],card=tab==='practice'?practiceCard:tab==='recall'?recallCard:legacyCard;
var progress='<div class="bank-progress"><strong>第 '+(state.bankIndex+1)+' / '+list.length+' 题</strong><form id="bankJump"><label>跳到 <input type="number" name="question" min="1" max="'+list.length+'" value="'+(state.bankIndex+1)+'" aria-label="跳到题号"> 题</label><button class="tiny-btn" type="submit">跳转</button></form></div>';
var controls='<div class="bank-sequence-actions"><button type="button" class="tiny-btn" data-bank-step="-1"'+(state.bankIndex===0?' disabled':'')+'>上一题</button><span>提交后保留解析，由你决定何时继续。</span><button type="button" class="tiny-btn primary" data-bank-step="1"'+(state.bankIndex===list.length-1?' disabled':'')+'>下一题</button></div>';
return head+intro+tools+'<section class="bank-runner" aria-label="逐题练习">'+progress+'<div class="question-list">'+card(q)+'</div>'+controls+(state.bankIndex===list.length-1?'<p class="bank-end" role="status">已到本组最后一题。可用“上一题”回看，或筛选其他题目继续练习。</p>':'')+'</section>';
}
function materialSourceText(q){return (q.sourceRefs||[{kind:'pdf',file:'疾病的生物学基础整合资料.pdf',page:q.pdfPage,question:q.originalNo}]).map(function(r){return (r.file||'资料')+(r.section?' · '+r.section:'')+(r.page?' 第'+r.page+'页':'')+(r.question?' · 第'+r.question+'题':'')+(r.paragraph?'（文档段落'+r.paragraph+'）':'');}).join('；');}
function quizFooter(q,source){
var mid=q.module||'immunology',c=q.chapter&&chapter(q.chapter),href=c?'#chapter/'+c.id:'#module/'+mid;
var text='';
if(source==='practice')text=sourceText(q.source||q.citation||'');
else if(source==='legacy'){
if(q.sourceRefs&&q.sourceRefs.length)text=materialSourceText(q);
else text='旧版整合资料 PDF 第'+q.pdfPage+'页 · '+(q.originalNo||'');

}else text=sourceText(q.citation||q.source||'考试回忆');
var course=q.courseSourceRefs?'<br><span class="course-citation">对应课件：'+esc(courseRefsText(q.courseSourceRefs))+'</span>':'';
if(q.crossCourseRefs)course+='<br><span class="course-citation">'+(q.crossCourseStatus==='supplemented'?'补充课件依据：':'主题关联（原核对状态保留）：')+esc(courseRefsText(q.crossCourseRefs))+'</span><br>'+esc(q.crossCourseNote);
var body=esc(text)+Years.citation(text)+course+(source==='legacy'?'<br>对应课件：'+esc(sourceText(q.pptCitation||q.rainCitation||''))+Years.citation(q.pptCitation||q.rainCitation||''):'');
return '<div class="question-foot"><span>'+body+((q.reference||q.external)&&/^https?:\/\//i.test(q.reference||q.external)?' <a class="source-ref" href="'+esc(q.reference||q.external)+'" target="_blank" rel="noopener">资料核对 ↗</a>':'')+'</span><a class="link" href="'+esc(href)+'">'+(c?'查看章节':'查看模块')+' →</a></div>';
}
function letters(indexes){return indexes.map(function(i){return String.fromCharCode(65+i);}).join('、');}
function choiceCard(q,source){
var key=CourseQuiz.key(source,q.id),m=quiz.resolve(key),a=quiz.attempt(key),right=CourseQuiz.answers(q),submitted=a.submitted;
var isMulti=q.questionType==='multiple'||right.length>1;
var label=source==='practice'?(q.kind||'考点自测'):source==='legacy'?(q.sourceKind==='slides'?'课件病例':'资料题库'):'考试回忆';
var promptId='prompt-'+source+'-'+String(q.id).replace(/[^\w-]/g,'_');
var options=q.options.map(function(o,i){
var picked=a.selected.indexOf(i)>=0,good=submitted&&right.indexOf(i)>=0,bad=submitted&&picked&&!good;
var classes='choice'+(picked?' selected':'')+(good?' correct':'')+(bad?' wrong':'');
var mark=submitted?(good?'<small class="choice-mark">✓ 正确选项</small>':bad?'<small class="choice-mark">✕ 你选的</small>':''):'';
return '<button type="button" class="'+classes+'" data-choice="'+i+'" aria-pressed="'+picked+'"'+(submitted?' disabled':'')+'><b>'+String.fromCharCode(65+i)+'</b><span class="choice-copy">'+esc(o)+'</span>'+mark+'</button>';
}).join('');
var result='';
if(submitted){
var detail='';
if(!a.result.correct&&isMulti){if(a.result.extra.length)detail+='错选：'+letters(a.result.extra)+'。';if(a.result.missing.length)detail+='漏选：'+letters(a.result.missing)+'。';}
result='<div class="quiz-feedback '+(a.result.correct?'is-correct':'is-wrong')+'" role="status" tabindex="-1" data-quiz-feedback><strong>'+(a.result.correct?'✓ 答对了':'✕ 答错了')+'</strong><p>你的答案：'+letters(a.selected)+' · 正确答案：'+letters(right)+'</p>'+(detail?'<p>'+detail+'</p>':'')+'<div class="quiz-analysis"><b>解析</b><p>'+esc(quiz.explanation(m)).replace(/\n/g,'<br>')+'</p></div>'+(!a.result.correct?'<p class="save-hint">已加入错题本，可稍后重新作答。</p>':'')+(quiz.storageError()?'<p class="storage-error">'+esc(quiz.storageError())+'</p>':'')+'</div>';
}
return '<article class="question choice-card" data-quiz-key="'+esc(key)+'"><div class="question-top"><span class="type">'+esc(label)+' · '+esc(Library.TYPE_NAMES[Library.type(q,source)])+'</span><span class="qid">'+esc(q.id)+'</span></div>'+(q.progress?'<span class="question-progress">'+esc(q.progress)+'</span>':'')+Years.question(q,source)+Library.favoriteButton('question:'+key)+'<h3 id="'+promptId+'">'+esc(q.prompt||q.stem)+'</h3><p class="quiz-instruction">'+(isMulti?'可选多个选项，全部选对才算正确。':'选择一个选项。')+'选好后点击“提交答案”。</p><div class="choices" role="group" aria-labelledby="'+promptId+'">'+options+'</div><div class="quiz-actions">'+(submitted?'<button type="button" class="tiny-btn" data-retry-choice="'+esc(key)+'">重新作答</button>':'<button type="button" class="tiny-btn primary" data-submit-choice="'+esc(key)+'"'+(!a.selected.length?' disabled':'')+'>提交答案</button>')+'<span class="selection-hint" aria-live="polite">'+(submitted?'本次作答已提交':a.selected.length?'已选 '+letters(a.selected)+'，尚未提交':'尚未选择')+'</span></div>'+result+quizFooter(q,source)+'</article>';
}
function manualSaveButton(q,source){var key=CourseQuiz.key(source,q.id),saved=!!quiz.getEntry(key);return '<button type="button" class="tiny-btn" data-save-mistake="'+esc(key)+'"'+(saved?' disabled':'')+'>'+(saved?'已在错题本':'加入错题本')+'</button>';}
function practiceCard(q){return CourseQuiz.answers(q)?choiceCard(q,'practice'):manualCard(q,'practice');}
function manualCard(q,source){
var title=q.prompt||q.stem||'',key=CourseQuiz.key(source,q.id),label=source==='legacy'?(q.sourceKind==='slides'?'课件病例':'资料题库'):source==='recall'?'考试回忆':'考点自测';
var answer=Library.uncertain(q)?'原文参考答案：'+(q.originalAnswer||'原资料未提供完整答案')+'。\n待核对：'+q.reviewNote:q.courseReferenceAnswer||q.answer||q.note||'原资料未提供可确认的答案。';
var caseWork=q.questionType==='case'?'<section class="ml-case-step"><h4>分步作答</h4><label>按原题小问列出判断、依据与结论<textarea class="note-input" placeholder="先独立列出各小问的答案，再展开原题参考答案。"></textarea></label></section>':'';
var options=q.options?'<div class="legacy-options">'+q.options.map(function(o,i){return '<div class="legacy-option"><b>'+String.fromCharCode(65+i)+'</b><span>'+esc(o)+'</span></div>';}).join('')+'</div>':'';
var extra=(q.image?'<a href="'+esc(window.StudyMedia.variant('assets/'+q.image,'preview'))+'" target="_blank" rel="noopener">查看回忆预览 ↗</a> · <a href="./assets/'+encodeURIComponent(q.image)+'" target="_blank" rel="noopener">高清原图 ↗</a>':'');
return '<article class="question '+(source==='recall'?'recall-card':'legacy-card')+'" data-quiz-key="'+esc(key)+'"><div class="question-top"><span class="type">'+label+' · '+questionTypeName(q.questionType||'single')+'</span><span class="qid">'+esc(q.id)+'</span></div>'+(q.progress?'<span class="question-progress">'+esc(q.progress)+'</span>':'')+Years.question(q,source)+'<h3>'+esc(title)+'</h3>'+caseWork+(Library.uncertain(q)?'<p class="xt-review-note">'+esc(q.reviewStatus||'待核对')+'：本题保留原文内容，暂不自动判分。</p>':'')+options+Library.favoriteButton('question:'+key)+'<div class="quiz-actions"><button type="button" class="tiny-btn primary" data-reveal-manual>查看'+(q.requiresReview?'原文答案与核对说明':(q.answer||q.courseReferenceAnswer)?'参考答案':'核对状态')+'</button>'+manualSaveButton(q,source)+'</div><div class="recall-answer" hidden><strong>'+esc(q.requiresReview?'原文答案（待核对）':(q.courseReferenceAnswer?'课件整理参考答案（原回忆未提供）':q.answerLabel||(source==='legacy'?'课件核对后的参考答案':'参考答案')))+'</strong><p>'+esc(answer).replace(/\n/g,'<br>')+'</p>'+(q.answer&&q.note?'<p class="answer-note">'+esc(q.note)+'</p>':'')+extra+'</div>'+quizFooter(q,source)+'</article>';
}
function recallCard(q){return CourseQuiz.answers(q)?choiceCard(q,'recall'):manualCard(q,'recall');}
function legacyCard(q){return CourseQuiz.answers(q)?choiceCard(q,'legacy'):manualCard(q,'legacy');}
function mistakeStatusOptions(){return '<select class="filter-select" data-filter="mistakeStatus" aria-label="错题复习状态">'+[['pending','待复习'],['mastered','已掌握'],['all','全部状态']].map(function(x){return '<option value="'+x[0]+'"'+selected(x[0],state.mistakeStatus)+'>'+x[1]+'</option>';}).join('')+'</select>';}
function studyDay(iso){var d=new Date(iso);return isNaN(d.getTime())?'':d.toLocaleDateString('zh-CN');}
function mistakesPage(){
var all=quiz.entries(),pending=all.filter(function(x){return x.status==='pending';}).length;
var list=all.filter(function(x){var m=quiz.resolve(x.key),q=m.q;if(state.mistakeModule!=='all'&&(q.module||'immunology')!==state.mistakeModule)return false;if(state.mistakeType!=='all'&&(q.questionType||'single')!==state.mistakeType)return false;return state.mistakeStatus==='all'||x.status===state.mistakeStatus;});
var head='<div class="page-head"><div><div class="eyebrow">REVIEW NOTEBOOK</div><h1>错题本</h1><p>答错的选择题自动收录，也可手动收录回忆题与主观题。</p></div><a class="btn btn-soft" href="#bank">返回题库 →</a></div>';
var stats='<div class="notebook-summary"><div><strong>'+pending+'</strong><span>待复习</span></div><div><strong>'+(all.length-pending)+'</strong><span>已掌握</span></div><div><strong>'+all.length+'</strong><span>收录总数</span></div></div><p class="notebook-note">登录并连接云同步后，可在其他设备继续复习；同步状态见页面顶部。复习答对后，可自行标记“已掌握”。</p>';
var filter='<div class="filters"><select class="filter-select" data-filter="mistakeModule" aria-label="错题所属模块"><option value="all">全部模块</option>'+data.modules.map(function(m){return '<option value="'+m.id+'"'+selected(m.id,state.mistakeModule)+'>'+esc(m.name)+'</option>';}).join('')+'</select><select class="filter-select" data-filter="mistakeType" aria-label="错题题型"><option value="all">全部题型</option>'+['single','multiple','term','short','case'].map(function(t){return '<option value="'+t+'"'+selected(t,state.mistakeType)+'>'+questionTypeName(t)+'</option>';}).join('')+'</select>'+mistakeStatusOptions()+'<span class="count">本次筛选 '+list.length+' 题</span></div>';
var cards=list.map(function(x){var m=quiz.resolve(x.key),day=studyDay(x.lastWrongAt||x.createdAt||'');return '<section class="notebook-item"><div class="notebook-meta"><span class="notebook-state '+x.status+'">'+(x.status==='mastered'?'已掌握':'待复习')+'</span><span>'+(x.wrongCount?'答错 '+x.wrongCount+' 次':'手动收录')+(day?' · '+esc(day):'')+'</span></div>'+(m.orphan?'<p class="notebook-note">当前题库已找不到此题，以下保留的是历史题目。</p>':m.changed?'<p class="notebook-note">题目内容已有更新，请按当前版本重新复习。</p>':'')+(CourseQuiz.answers(m.q)?choiceCard(m.q,m.source):manualCard(m.q,m.source))+'<div class="notebook-tools"><button type="button" class="tiny-btn" data-master-mistake="'+esc(x.key)+'">'+(x.status==='mastered'?'标记需再复习':'标记已掌握')+'</button><button type="button" class="tiny-btn remove-mistake" data-remove-mistake="'+esc(x.key)+'">移出错题本</button></div></section>';}).join('');
return head+stats+(quiz.storageError()?'<div class="subtle-alert" role="status">'+esc(quiz.storageError())+'</div>':'')+filter+'<div class="question-list">'+(list.length?cards:'<div class="empty notebook-empty">'+(!all.length?'这里还没有错题。去题库试做一题，提交后答错的题会自动记在这里。':'此筛选下没有题目，可以切换模块、题型或复习状态。')+'<br><a class="link" href="#bank">进入题库 →</a></div>')+'</div>';
}
function quizCardElement(key){return Array.from(app.querySelectorAll('[data-quiz-key]')).find(function(el){return el.dataset.quizKey===key;});}
function updateNotebookIndicators(){app.querySelectorAll('[data-notebook-count]').forEach(function(el){el.textContent=quiz.pendingCount();});}
function redrawChoice(key,focus){var el=quizCardElement(key),m=quiz.resolve(key);if(!el||!m)return;el.outerHTML=choiceCard(m.q,m.source);updateNotebookIndicators();var next=quizCardElement(key);if(next&&focus){var target=next.querySelector(focus);if(target)target.focus({preventScroll:true});}}
function handleQuizClick(e){
var choice=e.target.closest('[data-choice]');
if(choice){var card=choice.closest('[data-quiz-key]');if(!card)return true;var key=card.dataset.quizKey;if(!quiz.select(key,Number(choice.dataset.choice)))return true;var a=quiz.attempt(key);card.querySelectorAll('[data-choice]').forEach(function(b){var picked=a.selected.indexOf(Number(b.dataset.choice))>=0;b.classList.toggle('selected',picked);b.setAttribute('aria-pressed',String(picked));});var submit=card.querySelector('[data-submit-choice]');if(submit)submit.disabled=!a.selected.length;card.querySelector('.selection-hint').textContent=a.selected.length?'已选 '+letters(a.selected)+'，尚未提交':'尚未选择';return true;}
var submit=e.target.closest('[data-submit-choice]');if(submit){var key=submit.dataset.submitChoice;if(quiz.submit(key))redrawChoice(key,'[data-quiz-feedback]');return true;}
var retry=e.target.closest('[data-retry-choice]');if(retry){var key=retry.dataset.retryChoice;quiz.reset(key);redrawChoice(key,'[data-choice]');return true;}
var reveal=e.target.closest('[data-reveal-manual]');if(reveal){var box=reveal.closest('.question').querySelector('.recall-answer');box.hidden=!box.hidden;var q=quiz.resolve(reveal.closest('[data-quiz-key]').dataset.quizKey).q;reveal.textContent=box.hidden?'查看'+(q.requiresReview?'原文答案与核对说明':(q.answer||q.courseReferenceAnswer)?'参考答案':'核对状态'):'收起答案';return true;}
var save=e.target.closest('[data-save-mistake]');if(save){quiz.add(save.dataset.saveMistake);save.textContent='已在错题本';save.disabled=true;updateNotebookIndicators();if(quiz.storageError()){var note=document.createElement('p');note.className='storage-error';note.setAttribute('role','status');note.textContent=quiz.storageError();save.closest('.question').appendChild(note);}return true;}
var master=e.target.closest('[data-master-mistake]');if(master){quiz.mark(master.dataset.masterMistake);render(true);return true;}
var remove=e.target.closest('[data-remove-mistake]');if(remove){quiz.remove(remove.dataset.removeMistake);render(true);return true;}
return false;
}

function recitePage(){
 var cards=data.recitation.filter(function(x){return (x.module||'immunology')===state.reciteModule&&(state.reciteChapter==='all'||x.chapter===state.reciteChapter)&&(state.reciteType==='all'||x.questionType===state.reciteType)&&(state.reciteStatus==='all'||(state.reciteStatus==='mastered'?mastery.has(x.id):!mastery.has(x.id)))&&(state.reciteFavorite==='all'||Library.read().favorites.includes('recite:'+x.id));});
 var head='<div class="page-head"><div><div class="eyebrow">ACTIVE RECALL</div><h1>问答题背诵</h1><p>按学科、章节与题型背诵。先回忆，再翻转查看参考答案；病例分析仍在题库独立作答。</p></div></div><div class="filters">'+moduleSelect('recite')+chapterSelect('recite')+Library.typeOptions(state.reciteType,'data-filter','reciteType',false)+Library.esc(' ')+ '<select class="filter-select" data-filter="reciteStatus" aria-label="掌握状态">'+[['all','全部状态'],['mastered','已掌握'],['review','待复习']].map(function(x){return '<option value="'+x[0]+'"'+selected(x[0],state.reciteStatus)+'>'+x[1]+'</option>';}).join('')+'</select><select class="filter-select" data-filter="reciteFavorite" aria-label="背诵收藏"><option value="all">全部卡片</option><option value="saved"'+selected('saved',state.reciteFavorite)+'>仅收藏</option></select><span class="count">'+cards.length+' 张卡片</span></div><p class="ml-study-note">背诵掌握标记沿用课程同步；新增收藏保存在当前浏览器。原答案提纲为原文分句，存疑卡不参与掌握自评。</p>';
 return head+Library.notice()+(cards.length?'<div class="recite-grid">'+cards.map(function(c){return Library.reciteCard(c,{mastered:mastery.has(c.id),chapter:chapter(c.chapter)?.title||module(c.module||'immunology')?.name||'综合',years:Years.question(c,'recitation'),source:sourceText(c.source)});}).join('')+'</div>':'<div class="empty">当前筛选下没有背诵卡。</div>');
}

function searchPage(query){
var term=(query||'').trim().toLowerCase();
var results=[];
if(term){
allChapters().forEach(function(c){c.topics.forEach(function(t){if((c.title+' '+t.title+' '+t.body).toLowerCase().indexOf(term)>=0)results.push({type:'知识点 · '+c.title,title:t.title,body:clean(t.body),href:'#chapter/'+c.id});});});
data.recitation.forEach(function(c){if((c.prompt+' '+c.answer).toLowerCase().indexOf(term)>=0)results.push({type:'问答背诵 · '+chapter(c.chapter).title,title:c.prompt,body:c.answer,href:'#recite'});});
data.recall.forEach(function(q){if((q.stem+' '+q.citation+' '+(q.source||'')).toLowerCase().indexOf(term)>=0)results.push({type:'考试回忆 · '+(module(q.module||'immunology')||{}).name,title:q.stem,body:q.source||sourceText(q.citation),href:'#bank',bankModule:q.module||'immunology'});});
(data.legacy||[]).forEach(function(q){if(q.mergedInto)return;if((q.prompt+' '+q.answer+' '+(q.pptCitation||'')).toLowerCase().indexOf(term)>=0)results.push({type:'旧资料核对题 · '+questionTypeName(q.questionType),title:q.prompt,body:materialSourceText(q),href:'#bank',bankModule:q.module||'immunology',bankTab:'legacy',archive:false});});
if(window.IMMUNE_KNOWLEDGE){IMMUNE_KNOWLEDGE.molecules.forEach(function(m){if((m.name+' '+m.aliases.join(' ')+' '+m.function+' '+m.partner).toLowerCase().indexOf(term)>=0)results.push({type:'知识点梳理 · 分子作用',title:m.name,body:m.function,href:'#knowledge',knowledgeMolecule:m.id});});IMMUNE_KNOWLEDGE.cells.forEach(function(c){if((c.name+' '+c.phenotype+' '+c.intro).toLowerCase().indexOf(term)>=0)results.push({type:'知识点梳理 · 细胞分类',title:c.name,body:c.phenotype,href:'#knowledge',knowledgeCell:c.id});});}
}
return '<div class="page-head"><div><div class="eyebrow">SEARCH</div><h1>搜索结果</h1><p>关键词：'+esc(query||'（空）')+' · 共 '+results.length+' 条</p></div></div>'+
(results.length?'<div class="search-results">'+results.slice(0,80).map(function(x){return '<a class="search-result" href="'+(x.archive?'#xuexitong':x.href)+'"'+(x.knowledgeMolecule?' data-knowledge-molecule="'+esc(x.knowledgeMolecule)+'"':x.knowledgeCell?' data-knowledge-cell="'+esc(x.knowledgeCell)+'"':'')+(x.bankModule&&!x.archive?' data-bank-module="'+x.bankModule+'" data-bank-tab="'+(x.bankTab||'recall')+'"':'')+'><small>'+esc(x.type)+'</small><h3>'+esc(x.title)+'</h3><p>'+esc(x.body.length>160?x.body.slice(0,160)+'…':x.body)+'</p></a>';}).join('')+'</div>':'<div class="empty">没有找到相关条目。可以换一个关键词，或从模块目录进入。</div>');
}
function notFound(){return '<div class="placeholder"><div class="big">页面未找到</div><p>这个入口可能尚未建立。</p><a class="link" href="#home">返回首页 →</a></div>';}
function page(r){
if(r.path==='home')return home();
if(r.path==='map')return mapPage();
if(r.path==='knowledge')return knowledgePage();
if(r.path==='diseases'||r.path.indexOf('diseases/')===0)return Library.diseasesPage(r.path.split('/')[1]||'');
if(r.path==='bank')return bankPage();
if(r.path==='xuexitong'){state.bankTab='legacy';state.bankModule='immunology';return bankPage();}
if(r.path==='mistakes')return mistakesPage();
if(r.path==='recite')return recitePage();
if(r.path==='ppt')return pptPage();
if(r.path==='search')return searchPage(r.query.get('q'));
if(r.path.indexOf('module/')===0)return modulePage(r.path.split('/')[1]);
if(r.path.indexOf('chapter/')===0)return chapterPage(r.path.split('/')[1]);
return notFound();
}
function render(preserve){
 if(!data)return;var current=route(),hash=location.hash;
 if(window.StudyRouteData&&!window.StudyRouteData.ready(current)){
  app.innerHTML='<p class="boot" role="status">正在载入知识点资料…</p>';
  window.StudyRouteData.ensure(current).then(function(){if(location.hash===hash)render(preserve);}).catch(function(error){if(location.hash===hash)window.StudyRuntime.fail(error.message);});return;
 }
 try{renderContent(preserve);}catch(error){window.StudyRuntime.fail('本页数据暂时不可用，请返回课程首页或重试。');console.warn('Course render failed:',error.message);}
}
function renderContent(preserve){
if(!data)return;
var y=preserve?window.scrollY:0;
var r=route();
if(r.path==='mistakes'&&previousRoute!=='mistakes')quiz.entries().forEach(function(x){quiz.reset(x.key);});
previousRoute=r.path;
app.innerHTML=shell(page(r),r);
document.title=(r.path==='home'?'疾病的生物学基础':(r.path.split('/')[0]==='chapter'?(chapter(r.path.split('/')[1])||{}).title:'疾病的生物学基础'))+' · 班级学习站';
if(preserve)window.scrollTo(0,y);else window.scrollTo(0,0);
if(r.path.indexOf('chapter/')===0){var anchor=r.path.split('/')[2];if(anchor){var el=document.getElementById(anchor);if(el)el.scrollIntoView();}}
}
window.addEventListener('hashchange',function(){render(false);});
app.addEventListener('click',function(e){
if(Library.click(e)){render(true);return;}
var knowledgeScope=e.target.closest('[data-knowledge-scope]');if(knowledgeScope){state.knowledgeScope=knowledgeScope.dataset.knowledgeScope;render(true);return;}
var menu=e.target.closest('#menuBtn');if(menu){document.getElementById('side').classList.toggle('open');document.getElementById('overlay').classList.toggle('show');return;}
if(e.target.closest('#overlay')){document.getElementById('side').classList.remove('open');document.getElementById('overlay').classList.remove('show');return;}
var nav=e.target.closest('.side a');if(nav){document.getElementById('side').classList.remove('open');document.getElementById('overlay').classList.remove('show');}
var openModule=e.target.closest('[data-open-module]');if(openModule){e.preventDefault();state[openModule.dataset.openModule+'Module']=openModule.dataset.openValue;if(openModule.dataset.openModule==='recite')state.reciteChapter=openModule.dataset.openChapter||'all';go('#'+openModule.dataset.openModule);return;}
var bankLink=e.target.closest('[data-bank-module]');if(bankLink){e.preventDefault();state.bankModule=bankLink.dataset.bankModule;state.bankSystem='all';state.bankDisease='all';state.bankKnowledge='all';state.bankTarget=bankLink.dataset.bankQuestion||null;state.bankIndex=0;state.bankChapter=bankLink.dataset.bankChapter||'all';state.bankType='all';state.bankTopic=bankLink.dataset.bankTopic||'all';state.bankSource='all';state.bankPageIndex=1;state.bankTab=bankLink.dataset.bankTab||'recall';state.xtQuery='';state.xtStatus='all';if(state.bankTab==='xuexitong'){state.xtPage=1;state.xtSection='all';state.xtStatus='all';state.xtQuery='';}if(location.hash==='#bank')render(false);else go('#bank');return;}
var sequence=e.target.closest('[data-bank-step]');if(sequence&&!sequence.disabled){state.bankIndex+=Number(sequence.dataset.bankStep);render(false);var runner=app.querySelector('.bank-runner');if(runner){runner.scrollIntoView({block:'start'});var heading=runner.querySelector('h3');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}}return;}
var pageButton=e.target.closest('[data-bank-page]');if(pageButton&&!pageButton.disabled){state.bankPageIndex=Number(pageButton.dataset.bankPage);render(false);return;}
var tab=e.target.closest('[data-tab]');if(tab){state.bankTab=tab.dataset.tab;state.xtQuery='';state.xtStatus='all';state.bankType='all';state.bankChapter='all';state.bankPageIndex=1;state.bankSource='all';render(true);return;}
if(window.CourseKnowledge){var knowledgeAction=CourseKnowledge.click(e,state);if(knowledgeAction.handled){e.preventDefault();if(route().path==='knowledge')render(knowledgeAction.preserve);else go('#knowledge');return;}}
var xtPage=e.target.closest('[data-xt-page]');if(xtPage&&!xtPage.disabled){state.xtPage=Number(xtPage.dataset.xtPage);render(false);return;}
var xtReset=e.target.closest('[data-xt-reset]');if(xtReset){state.xtSection='all';state.xtStatus='all';state.xtQuery='';state.xtPage=1;state.bankChapter='all';state.bankType='all';render(false);return;}
var materialReset=e.target.closest('[data-material-reset]');if(materialReset){state.xtQuery='';state.xtStatus='all';state.bankChapter='all';state.bankType='all';state.bankSource='all';state.bankSystem='all';state.bankDisease='all';state.bankKnowledge='all';state.bankPageIndex=1;render(false);return;}
if(handleQuizClick(e))return;
var reveal=e.target.closest('[data-reveal]');if(reveal){var card=reveal.closest('.flashcard');var answer=card.querySelector('.answer');answer.hidden=!answer.hidden;reveal.textContent=answer.hidden?'翻转查看答案':'收起答案';reveal.setAttribute('aria-expanded',String(!answer.hidden));return;}
var mark=e.target.closest('[data-mastery]');if(mark){var id=mark.dataset.mastery;var cardModel=data.recitation.find(function(c){return c.id===id;});if(!cardModel||Library.uncertain(cardModel)||!cardModel.answer)return;if(mastery.has(id))mastery.delete(id);else mastery.add(id);try{learningStorage().setItem('disease-biology-mastery-v1',JSON.stringify(Array.from(mastery)));}catch(err){}if(window.CourseSync)window.CourseSync.notify({kind:'mastery',key:id,mastered:mastery.has(id)});render(true);return;}
});
app.addEventListener('change',function(e){
if(e.target.hasAttribute('data-ml-filter')){var facet=e.target.dataset.mlFilter;state['bank'+facet[0].toUpperCase()+facet.slice(1)]=e.target.value;state.bankIndex=0;render(true);return;}
if(window.CourseKnowledge&&CourseKnowledge.change(e,state)){render(true);return;}
var xtFilter=e.target.dataset.xtFilter;if(xtFilter){state[xtFilter]=e.target.value;state.xtPage=1;render(true);return;}
if(e.target.hasAttribute('data-material-status')){state.xtStatus=e.target.value;state.bankPageIndex=1;render(true);return;}
var f=e.target.dataset.filter;if(!f)return;
state[f]=e.target.value;if(f.indexOf('bank')===0){state.bankPageIndex=1;state.xtPage=1;}
if(f==='knowledgeModule')state.knowledgeChapter='all';
if(f==='bankModule'){state.bankSystem='all';state.bankDisease='all';state.bankKnowledge='all';state.xtQuery='';state.xtStatus='all';state.bankChapter='all';state.bankType='all';state.bankTopic='all';state.bankSource='all';}
if(f==='reciteModule')state.reciteChapter='all';
render(true);
});
app.addEventListener('submit',function(e){if(window.CourseKnowledge&&CourseKnowledge.submit(e,state)){render(true);return;}if(e.target.id==='bankJump'){e.preventDefault();var raw=Number(e.target.elements.question.value);if(Number.isInteger(raw)&&raw>=1&&raw<=bankQueue.length){state.bankIndex=raw-1;render(false);var runner=app.querySelector('.bank-runner');if(runner)runner.scrollIntoView({block:'start'});}return;}if(e.target.id==='materialsSearch'){e.preventDefault();state.xtQuery=e.target.elements.query.value.trim();state.bankPageIndex=1;render(false);return;}if(e.target.id==='globalSearch'){e.preventDefault();var q=e.target.elements.q.value.trim();go('#search?q='+encodeURIComponent(q));}});
function createQuiz(){return CourseQuiz.create(data,{storage:learningStorage(),onChange:function(change){if(window.CourseSync)window.CourseSync.notify(change);}});}
function initCourse(d){if(!d||!Array.isArray(d.modules)||!Array.isArray(d.chapters)||!d.files||!window.CourseQuiz){window.StudyRuntime.fail('课程数据缺失或格式不完整，请重试。');return;}for(var key of ['practice','legacy','recall','recitation','pathogenesisChapters','pathogenesisTopics','pathogenesisFiles'])if(!Array.isArray(d[key]))d[key]=[];if(window.CourseMaterials)window.CourseMaterials.merge(d);if(window.CourseUpdate)window.CourseUpdate.merge(d);d.recitation=Library.recitation(d);data=d;quiz=createQuiz();render(false);if(window.CourseSync)window.CourseSync.start({data:data,onUpdate:function(ownerChanged){if(ownerChanged)quiz=createQuiz();else quiz.reload();readMastery();render(true);}});}
window.addEventListener('storage',function(e){if(quiz&&e.key===CourseQuiz.storageKey){quiz.reload();if(route().path==='mistakes')render(true);else updateNotebookIndicators();}});
if(window.COURSE_DATA){initCourse(window.COURSE_DATA);}else fetch('./content.json?v=20261128-source-years').then(function(r){if(!r.ok)throw new Error('内容文件读取失败');return r.json();}).then(function(d){initCourse(d);}).catch(function(err){app.innerHTML='<div class="boot"><div class="boot-mark">!</div><p>课程资料暂时无法载入，请刷新页面。</p><small>'+esc(err.message)+'</small></div>';});
})();




