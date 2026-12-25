'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const {makeSnapshot}=require('../lib/snapshot');
const {EventEmitter}=require('node:events');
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

test('revoked grant requires reconnect, preserves snapshot, and stops repeated polls',async()=>{
  const {app,saved,events}=fixture(),previous=app.snapshot;let requests=0;
  app.google={listLists:async()=>{requests++;throw {code:'invalid_grant'};}};
  await assert.rejects(app.poll(),/errors.revoked/);
  assert.equal(app.status().connected,false);assert.equal(app.status().hasCredentials,true);assert.equal(app.status().reconnectRequired,true);
  assert.equal(app.snapshot,previous);assert.equal(events.length,0);assert.equal(saved.get('google_reconnect_required'),true);
  await app.poll();assert.equal(requests,1);
  // The marker is read on a new app instance before a network request is attempted.
  saved.set('google_token',app.token);saved.set('task_snapshot',app.snapshot);
  const restarted=new App();restarted.homey={settings:{get:key=>saved.get(key)},setInterval:()=>1};restarted.registerCards=()=>{};
  await restarted.onInit();assert.equal(restarted.status().connected,false);assert.equal(restarted.status().reconnectRequired,true);
  await app.disconnect();assert.equal(saved.has('google_reconnect_required'),false);assert.equal(app.status().hasCredentials,false);assert.equal(app.status().reconnectRequired,false);
});

test('a late revoked response cannot mark a newly connected account as revoked',async()=>{
  const {app,saved}=fixture();let fail,started;
  const requestStarted=new Promise(resolve=>{started=resolve;});
  app.google={listLists:()=>{started();return new Promise((resolve,reject)=>{fail=reject;});}};
  const polling=app.poll();await requestStarted;app.generation++;app.token={newAccount:true};fail({code:'invalid_grant'});
  await assert.rejects(polling,/errors.revoked/);assert.equal(app.status().connected,true);assert.equal(app.status().reconnectRequired,false);assert.equal(saved.size,0);
});

for(const entry of ['autocomplete','condition','action'])test(`revocation from a Flow ${entry} updates account status`,async()=>{
  const {app}=fixture(),runs=new Map(),autocomplete=new Map();
  const card=id=>({registerArgumentAutocompleteListener:(name,fn)=>autocomplete.set(id+':'+name,fn),registerRunListener:fn=>runs.set(id,fn)});
  app.homey.flow={getTriggerCard:card,getConditionCard:card,getActionCard:card};
  const fail=async()=>{throw {code:'invalid_grant'};};app.google={listLists:fail,listTasks:fail,createTask:fail};app.registerCards();
  const invoke=entry==='autocomplete'?()=>autocomplete.get('task_created:list')(''):entry==='condition'?()=>runs.get('has_open')({list:{id:'L'}}):()=>runs.get('create_task')({list:{id:'L'},title:'Demo'});
  await assert.rejects(invoke(),/errors.revoked/);assert.equal(app.status().connected,false);assert.equal(app.status().reconnectRequired,true);
});

test('successful OAuth reconnect clears the persisted marker and establishes a silent baseline',async()=>{
  const {app,saved,events}=fixture(),callback=new EventEmitter(),newToken={access_token:'test-new',refresh_token:'test-refresh'};
  app.reconnectRequired=true;saved.set('google_reconnect_required',true);
  app.homey.cloud={createOAuth2Callback:async()=>callback};app.homey.setTimeout=setTimeout;app.homey.clearTimeout=clearTimeout;
  app.google={authorization:()=>({url:'https://accounts.google.com/o/oauth2/v2/auth',verifier:'test'}),exchange:async()=>newToken,listLists:async()=>[]};
  const connecting=app.beginConnect();setImmediate(()=>callback.emit('url','https://callback.athom.com/oauth2/?token=test'));
  await connecting;callback.emit('code','test-code');await new Promise(resolve=>setImmediate(resolve));
  assert.equal(app.status().connected,true);assert.equal(app.status().reconnectRequired,false);assert.equal(saved.has('google_reconnect_required'),false);assert.equal(app.token,newToken);assert.equal(events.length,0);
});
