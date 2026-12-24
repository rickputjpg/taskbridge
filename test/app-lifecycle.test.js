'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const {makeSnapshot}=require('../lib/snapshot');
const sandbox={module:{exports:{}},require:id=>id==='homey'?{App:class{},env:{}}:require(path.join('..',id))};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../app.js'),'utf8'),sandbox);
const App=sandbox.module.exports;
const baseline=()=>makeSnapshot([{list:{id:'L',title:'Demo'},tasks:[{id:'one',title:'Original',status:'needsAction'}]}]);
function fixture(){
  const app=new App(),saved=new Map(),events=[];
  Object.assign(app,{generation:0,token:{},snapshot:baseline(),pending:false,lastSync:null,homey:{
    __:key=>key,
    settings:{set:(key,value)=>saved.set(key,value),unset:key=>saved.delete(key)},
    flow:{getTriggerCard:id=>({trigger:async tokens=>events.push({id,tokens})})}
  },error:()=>{}});
  return {app,saved,events};
}
test('a failed scan preserves the previous snapshot and emits no partial events',async()=>{
  const {app,saved,events}=fixture(),previous=app.snapshot;
  app.google={listLists:async()=>[{id:'L'},{id:'failed'}],listTasks:async id=>{if(id==='failed')throw Error('offline');return [{id:'two',title:'New'}];}};
  await assert.rejects(app.poll(),/errors.connection/);
  assert.equal(app.snapshot,previous);assert.equal(saved.size,0);assert.equal(events.length,0);
});
test('disconnect during a scan cannot restore task data or start Flows',async()=>{
  const {app,saved,events}=fixture();let release,started;
  const inFlight=new Promise(resolve=>{started=resolve;});
  app.google={listLists:async()=>[{id:'L'}],listTasks:()=>{started();return new Promise(resolve=>{release=resolve;});}};
  const polling=app.poll();await inFlight;await app.disconnect();release([{id:'two',title:'New'}]);await polling;
  assert.equal(app.token,null);assert.equal(app.snapshot,null);assert.equal(saved.size,0);assert.equal(events.length,0);
});
test('error output never includes raw upstream task or token content',()=>{
  const {app}=fixture();assert.equal(app.explain(Error('private task / secret token')),'errors.connection');
  assert.equal(app.explain({status:403}),'errors.forbidden');
  assert.equal(app.explain({code:'invalid_grant'}),'errors.revoked');
});
