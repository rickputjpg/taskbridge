'use strict';
const taskKey=(list,task)=>JSON.stringify([list,task]);
function makeSnapshot(listsWithTasks) {
  const snapshot={};
  for(const {list,tasks} of listsWithTasks) for(const task of tasks) {
    if(!task.id||task.deleted) continue;
    snapshot[taskKey(list.id,task.id)]={list_id:list.id,list_title:list.title||'',task_id:task.id,task_title:task.title||'',notes:task.notes||'',due:(task.due||'').slice(0,10),status:task.status||'needsAction',hidden:!!task.hidden};
  }
  return snapshot;
}
function compare(previous,next) {
  if(previous===null) return [];
  const events=[];
  for(const [key,task] of Object.entries(next)) {
    const old=previous[key];
    if(!old) { if(!task.hidden) events.push({type:'task_created',task}); continue; }
    if(old.status!==task.status) events.push({type:task.status==='completed'?'task_completed':'task_reopened',task});
    if(['task_title','notes','due'].some(k=>old[k]!==task[k])) events.push({type:'task_updated',task});
  }
  return events;
}
module.exports={makeSnapshot,compare};
