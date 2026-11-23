(function(root){
'use strict';
function clone(value){return JSON.parse(JSON.stringify(value));}
function apply(old,op){
 if(op.action==='import'&&old)return old;
 if(op.action==='remove')return {kind:op.kind,item_key:op.key,payload:{},deleted:true,revision:old?old.revision:0};
 var value=clone(op.value);
 if(op.kind==='mistake'&&op.action==='set'){
  var previous=old&&!old.deleted?old.payload:null;
  value.wrongCount=(previous?previous.wrongCount||0:0)+(op.deltaWrong||0);
  value.attemptCount=Math.max(value.wrongCount,(previous?previous.attemptCount||0:0)+(op.deltaAttempts||0));
  if(previous){value.createdAt=previous.createdAt;if(!op.statusChanged)value.status=previous.status;}
  if(op.deltaWrong>0)value.status='pending';
 }
 return {kind:op.kind,item_key:op.key,payload:value,deleted:false,revision:old?old.revision:0};
}
function create(options){
 var storage=options.storage,prefix='course-sync-v1:'+encodeURIComponent(options.scope)+':',device=options.deviceId,seq=0;
 var cacheKey=prefix+'cache',opPrefix=prefix+'op:',lock=options.lock||function(fn){return Promise.resolve().then(fn);};
 function cache(){try{var value=JSON.parse(storage.getItem(cacheKey)||'null');if(value&&value.version===1&&value.records&&typeof value.records==='object')return value;}catch(e){}return {version:1,cursor:0,records:{},published:{},acks:{}};}
 function pending(){var result=[];
  for(var i=0;i<storage.length;i++){var key=storage.key(i);if(!key||key.indexOf(opPrefix)!==0)continue;
   try{var value=JSON.parse(storage.getItem(key));if(value&&typeof value.deviceId==='string'&&value.operation&&Number.isSafeInteger(value.operation.seq))result.push({storageKey:key,deviceId:value.deviceId,operation:value.operation});}catch(e){}
  }
  return result.sort(function(a,b){return a.deviceId.localeCompare(b.deviceId)||a.operation.seq-b.operation.seq;});
 }
 function enqueue(operation){var op=clone(operation);op.seq=seq+1;
  var key=opPrefix+device+':'+String(op.seq).padStart(12,'0');
  storage.setItem(key,JSON.stringify({deviceId:device,operation:op}));seq=op.seq;return op;
 }
 function projected(extra){var saved=cache(),current=clone(saved.published||{});
  pending().filter(function(x){return x.operation.seq>Number((saved.acks||{})[x.deviceId]||0);}).map(function(x){return x.operation;}).concat(extra||[]).forEach(function(op){var k=op.kind+':'+op.key;current[k]=apply(current[k],op);});
  return Object.keys(current).map(function(key){return current[key];});
 }
 function request(){var all=pending(),stream=all.length?all[0].deviceId:device,ops=[],bytes=0;
  all.filter(function(x){return x.deviceId===stream;}).some(function(x){var size=JSON.stringify(x.operation).length*3;if(ops.length>=100||(ops.length&&bytes+size>190000))return true;ops.push(x.operation);bytes+=size;return false;});
  var observed=Array.from(new Set(all.map(function(x){return x.deviceId;}))).slice(0,50);
  return {courseId:options.courseId,deviceId:stream,operations:ops,cursor:cache().cursor,observedDevices:observed};
 }
 function accept(response){return lock(function(){
  if(!response||!Array.isArray(response.records)||!Number.isSafeInteger(response.cursor)||response.cursor<0||!response.deviceAcks)throw new Error('云端返回的同步数据无效。');
  var current=cache();response.records.forEach(function(row){
   if(!row||!['mistake','mastery'].includes(row.kind)||typeof row.item_key!=='string'||!Number.isSafeInteger(row.revision))throw new Error('云端记录格式不正确。');
   var key=row.kind+':'+row.item_key,previous=current.records[key];if(!previous||row.revision>previous.revision)current.records[key]=clone(row);
  });var previousCursor=current.cursor;current.cursor=Math.max(current.cursor,response.cursor);
  // Publish a complete changes window. Incomplete pages cannot erase pending local work.
  if(response.hasMore===false&&response.cursor>=previousCursor){
   current.published=clone(current.records);current.acks=current.acks||{};
   // Only this complete response proves which operations are in the published records.
   Object.keys(response.deviceAcks).forEach(function(id){var ack=response.deviceAcks[id];if(Number.isSafeInteger(ack)&&ack>=0)current.acks[id]=Math.max(current.acks[id]||0,ack);});
  }
  // Save downloaded records and acknowledgments before removing durable local operations.
  storage.setItem(cacheKey,JSON.stringify(current));
  pending().forEach(function(item){if(item.operation.seq<=Number((current.acks||{})[item.deviceId]||0))storage.removeItem(item.storageKey);});
  return projected();
 });}
 return {enqueue:enqueue,pending:pending,projected:projected,request:request,accept:accept,prefix:prefix};
}
var api={create:create,apply:apply};root.CourseSyncModel=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
