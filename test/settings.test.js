'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require.resolve('../settings/index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
for(const language of ['en','nl'])test(`settings render and disconnect correctly in ${language}`,async()=>{
  const dictionary=require('../locales/'+language+'.json');
  const nodes=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(([,id])=>[id,{textContent:'',disabled:false,hidden:false,removeAttribute(name){delete this[name];}}]));
  let state={configured:true,connected:true,pending:false,lastSync:'2026-12-24T12:00:00Z'};
  const context={document:{getElementById:id=>nodes[id],documentElement:{}},URL,Date,setInterval:()=>{}};
  vm.createContext(context);vm.runInContext(script,context);
  context.onHomeyReady({__:key=>key.split('.').reduce((value,k)=>value[k],dictionary),ready:()=>{},api:(method,url,body,done)=>{
    if(url==='/disconnect')state={configured:true,connected:false,pending:false,lastSync:null};
    done(null,state);
  }});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(nodes.status.textContent,dictionary.settings.connected);
  assert.equal(context.document.documentElement.lang,language);
  assert.equal(nodes.connect.textContent,dictionary.settings.connect);
  assert.equal(nodes.refresh.disabled,false);
  nodes.login.href='https://callback.athom.com/oauth2/';nodes.login.hidden=false;
  await nodes.disconnect.onclick();
  assert.equal(nodes.status.textContent,dictionary.settings.disconnected);
  assert.equal(nodes.refresh.disabled,true);assert.equal(nodes.login.hidden,true);assert.equal(nodes.login.href,undefined);
});
