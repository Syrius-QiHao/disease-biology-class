(function(){
'use strict';
function merge(data){
 if(data.courseUpdateVersion==='20261119')return;
 var update=window.COURSE_UPDATE_DATA;if(!update)return;
 data.courseUpdateVersion='20261119';
 data.supplementalChapters=update.chapters;
 data.supplementalFiles=update.files;
 data.courseGaps=update.gaps;
 update.chapters.forEach(function(c){data.files[c.id]=c.filename;});
 data.modules.forEach(function(m){
  if(m.id==='parasitology'){m.status='现有资料已整理';m.description='已整理医学寄生虫学总论、医学节肢动物两份课件，共100页；原虫与蠕虫专论等内容待补，不表示全科已学完。';m.topics=['总论与宿主','寄生虫感染免疫','医学节肢动物'];}
  if(m.id==='microbiology'){m.status='现有资料已整理';m.description='已整理五份基础课件，共302张幻灯片：细菌结构与遗传、致病与感染免疫、病毒基本性状与致病性、真菌总论；具体病原体各论待补。';m.topics=['细菌','病毒','真菌'];}
 });
 update.questions.forEach(function(r){
  var q=(data[r.bankCollection]||[]).find(function(x){return x.id===r.question.id;});
  if(q)Object.assign(q,r.question);
 });
 update.crossQuestions.forEach(function(r){
  var q=(data[r.bankCollection]||[]).find(function(x){return x.id===r.id;});if(!q)return;
  q.crossCourseRefs=r.sourceEvidence;q.crossCourseNote=r.note;q.crossCourseStatus=r.associationStatus;
 });
}
window.CourseUpdate={merge:merge};
})();
