(() => {
 'use strict';
 const loaded=new Set(),pending=new Map();
 const groups={"knowledge": ["./knowledge-data.js", "./knowledge.js"]};
 function required(route){return route.path==='knowledge'?['knowledge']:[];}
 function load(key){
  if(loaded.has(key))return Promise.resolve();if(pending.has(key))return pending.get(key);
  const promise=groups[key].reduce((before,src)=>before.then(()=>new Promise((resolve,reject)=>{
   const script=document.createElement('script');script.src=src+'?v=20261202-stability1';
   const timer=setTimeout(()=>{script.remove();reject(new Error('资料加载超时，请检查网络后重试。'));},15000);
   script.onload=()=>{clearTimeout(timer);resolve();};script.onerror=()=>{clearTimeout(timer);script.remove();reject(new Error('资料文件暂时无法载入，请重试。'));};
   document.head.append(script);
  })),Promise.resolve()).then(()=>{loaded.add(key);pending.delete(key);},error=>{pending.delete(key);throw error;});
  pending.set(key,promise);return promise;
 }
 window.StudyRouteData={ready:route=>required(route).every(key=>loaded.has(key)),ensure:route=>Promise.all(required(route).map(load))};
})();
