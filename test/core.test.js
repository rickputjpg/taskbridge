'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {GoogleTasks,REDIRECT}=require('../lib/google');
const {makeSnapshot,compare}=require('../lib/snapshot');
const snap=tasks=>makeSnapshot([{list:{id:'L',title:'Kitchen'},tasks}]);
const task=(id,title='Dishwasher',status='needsAction',extra={})=>({id,title,status,...extra});
test('baseline does not alert for existing tasks',()=>assert.deepEqual(compare(null,snap([task('1')])),[]));
test('created, completed, edited and reopened',()=>{
  let a=snap([task('1'),task('2','Meals','completed')]);let b=snap([task('1','Clean','completed'),task('2','Meals'),task('3')]);
  assert.deepEqual(compare(a,b).map(e=>e.type),['task_completed','task_updated','task_reopened','task_created']);
});
test('hidden completed task still detected, no historic hidden create',()=>{
  assert.equal(compare(snap([task('1')]),snap([task('1','Dishwasher','completed',{hidden:true})]))[0].type,'task_completed');
  assert.deepEqual(compare(snap([]),snap([task('1','Old','completed',{hidden:true})])),[]);
});
test('unchanged and deleted tasks do not trigger',()=>{let a=snap([task('1')]);assert.deepEqual(compare(a,a),[]);assert.deepEqual(compare(a,snap([])),[]);});
test('PKCE authorization requests offline Tasks-only consent',()=>{
  const api=new GoogleTasks({clientId:'test',clientSecret:'secret'});
  const {url,verifier}=api.authorization(); const q=new URL(url).searchParams;
  assert.equal(q.get('redirect_uri'),REDIRECT);assert.equal(q.get('access_type'),'offline'); assert.equal(q.get('scope'),'https://www.googleapis.com/auth/tasks');assert.equal(q.get('code_challenge_method'),'S256'); assert.ok(verifier.length>43);assert.ok(!url.includes('secret'));
});
test('pagination, correct visibility flags, create, and patch',async()=>{
  let token={access_token:'access',refresh_token:'refresh',expires_at:Date.now()+3600000};
  const calls=[];
  const fetcher=async (url,options)=>{
    url=new URL(url);calls.push({url,options});
    assert.equal(options.headers.Authorization,'Bearer access');
    if(options.method==='POST'||options.method==='PATCH')return new Response('{}');
    return new Response(JSON.stringify(url.searchParams.get('pageToken')?{items:[{id:'2'}]}:{items:[{id:'1'}],nextPageToken:'next'}));
  };
  const api=new GoogleTasks({readToken:()=>token,writeToken:t=>{token=t},fetcher});
  assert.equal((await api.listTasks('L/A')).length,2);
  assert.equal(calls[0].url.searchParams.get('showHidden'),'true');assert.equal(calls[0].url.searchParams.get('showCompleted'),'true');assert.ok(calls[0].url.pathname.includes('L%2FA'));
  await api.createTask('L','hello','notes');
  assert.deepEqual(JSON.parse(calls.at(-1).options.body),{title:'hello',notes:'notes'});
  await api.setStatus('L','001','completed');assert.deepEqual(JSON.parse(calls.at(-1).options.body),{status:'completed'});
});
test('parallel refresh only requests one new token and preserves refresh token',async()=>{
  let token={access_token:'expired',refresh_token:'refresh',expires_at:0};let refreshes=0;
  const api=new GoogleTasks({clientId:'id',clientSecret:'secret',readToken:()=>token,writeToken:t=>{token=t},fetcher:async()=>{refreshes++;return new Response(JSON.stringify({access_token:'new',expires_in:3600}));}});
  assert.deepEqual(await Promise.all([api.access(),api.access()]),['new','new']);
  assert.equal(token.refresh_token,'refresh');assert.equal(refreshes,1);
});
test('expired authorization gets a single refresh and retry',async()=>{
  let token={access_token:'old',refresh_token:'r',expires_at:Date.now()+3600000};let requests=0;
  const api=new GoogleTasks({readToken:()=>token,writeToken:t=>{token=t},fetcher:async(url,o)=>{
    if(String(url).includes('oauth2.googleapis.com'))return new Response(JSON.stringify({access_token:'new',expires_in:3600}));
    requests++;return o.headers.Authorization==='Bearer old'?new Response('{}',{status:401}):new Response('{"items":[]}');
  }});
  assert.deepEqual(await api.listLists(),[]);assert.equal(requests,2);
});
test('revoked connection cannot be silently reused',async()=>{
  const api=new GoogleTasks({readToken:()=>null,writeToken:()=>{},fetcher:()=>{throw new Error('must not fetch');}});
  await assert.rejects(api.listLists(),/Connect your Google account/);
});
