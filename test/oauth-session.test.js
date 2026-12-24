'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {EventEmitter}=require('node:events');
const {OAuthSession}=require('../lib/oauth-session');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function fixture(overrides={}){
  const callback=new EventEmitter(),tokens=[],errors=[];
  let expire,cleared=false;
  const session=new OAuthSession({createCallback:async()=>callback,exchange:async()=>({access_token:'test'}),onToken:async token=>tokens.push(token),onError:err=>errors.push(err),setTimeout:fn=>{expire=fn;return 1;},clearTimeout:()=>{cleared=true;},...overrides});
  return {callback,tokens,errors,session,expire:()=>expire(),cleared:()=>cleared};
}
test('login URL returned, duplicate codes exchanged once, listeners removed',async()=>{
  let exchanges=0;const f=fixture({exchange:async()=>{exchanges++;return {access_token:'test'};}});
  const pending=f.session.start('auth','verifier');await tick();
  f.callback.emit('url','https://callback.athom.com/oauth2/?token=test');await pending;
  f.callback.emit('code','code');f.callback.emit('code','code');await tick();
  assert.equal(exchanges,1);assert.equal(f.tokens.length,1);assert.equal(f.callback.listenerCount('code'),0);assert.ok(f.cleared());
});
test('callback creation is covered by timeout',async()=>{
  let release;const f=fixture({createCallback:()=>new Promise(resolve=>{release=resolve;})});
  const p=f.session.start('auth','v');const rejected=assert.rejects(p,/timed out/);await tick();f.expire();await rejected;
  release(f.callback);await tick();assert.equal(f.callback.listenerCount('code'),0);
});
test('cancellation during exchange prevents saving a token',async()=>{
  let release;const f=fixture({exchange:()=>new Promise(resolve=>{release=resolve;})});
  const p=f.session.start('auth','v');await tick();f.callback.emit('url','https://callback.athom.com/oauth2/');await p;
  f.callback.emit('code','code');f.session.cancel();release({access_token:'late'});await tick();assert.equal(f.tokens.length,0);
});
test('untrusted login URL is rejected',async()=>{
  const f=fixture();const p=f.session.start('auth','v');const rejected=assert.rejects(p,/Invalid sign-in link/);await tick();
  f.callback.emit('url','https://callback.athom.com.attacker.example/');await rejected;assert.equal(f.tokens.length,0);
});
test('denied authorization reports error even after URL response',async()=>{
  const f=fixture();const p=f.session.start('auth','v');await tick();f.callback.emit('url','https://callback.athom.com/oauth2/');await p;
  f.callback.emit('code',new Error('denied'));await tick();assert.equal(f.errors.length,1);assert.equal(f.tokens.length,0);assert.equal(f.callback.listenerCount('code'),0);
});
