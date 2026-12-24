'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const sandbox={module:{exports:{}},require:id=>id==='homey'?{App:class{}}:require(path.join('..',id))};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../app.js'),'utf8'),sandbox);
const App=sandbox.module.exports;
function app(tasks){const a=new App();a.calls=[];a.google={listTasks:async()=>tasks,createTask:async(...args)=>a.calls.push(['create',...args]),setStatus:async(...args)=>a.calls.push(['status',...args])};return a;}
test('existing open task prevents duplicate creation',async()=>{const a=app([{id:'1',title:'Afval',status:'needsAction'}]);await a.ensureOpenTask('list','Afval');assert.equal(a.calls.length,0);});
test('completed matching task is reused',async()=>{const a=app([{id:'1',title:'Afval',status:'completed',hidden:true}]);await a.ensureOpenTask('list','Afval');assert.deepEqual(a.calls,[['status','list','1','needsAction']]);});
test('parallel requests create missing task only once',async()=>{const a=app([]);await Promise.all([a.ensureOpenTask('list','Afval'),a.ensureOpenTask('list','Afval')]);assert.deepEqual(a.calls,[['create','list','Afval']]);});
test('unrelated tasks are unchanged',async()=>{const a=app([{id:'2',title:'Andere taak',status:'completed'}]);await a.ensureOpenTask('list','Afval');assert.deepEqual(a.calls,[['create','list','Afval']]);});

test('trimmed title matches the title saved by Google task creation',async()=>{
  const a=app([{id:'1',title:'Afval',status:'needsAction'}]);
  await a.ensureOpenTask('list','  Afval  ');
  assert.equal(a.calls.length,0);
});

test('blank title never queries or writes Google',async()=>{
  const a=app([]);a.google.listTasks=()=>{throw new Error('must not query');};
  await assert.rejects(a.ensureOpenTask('list','  '),/Task title is required/);
});
