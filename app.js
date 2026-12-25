'use strict';
const Homey=require('homey');
const {GoogleTasks}=require('./lib/google');
const {OAuthSession}=require('./lib/oauth-session');
const {makeSnapshot,compare}=require('./lib/snapshot');
const POLL_MS=60000;
module.exports=class TaskBridge extends Homey.App {
  async onInit() {
    this.token=this.homey.settings.get('google_token')||null;
    this.snapshot=this.homey.settings.get('task_snapshot')||null;
    this.reconnectRequired=this.homey.settings.get('google_reconnect_required')===true;
    this.generation=0; this.lastSync=null; this.lastError=null; this.pending=false;
    this.google=new GoogleTasks({
      clientId:Homey.env.GOOGLE_CLIENT_ID,clientSecret:Homey.env.GOOGLE_CLIENT_SECRET,
      redirectUri:Homey.env.GOOGLE_REDIRECT_URI||undefined,
      readToken:()=>this.token,writeToken:t=>{this.homey.settings.set('google_token',t); this.token=t;}
    });
    this.registerCards();
    this.timer=this.homey.setInterval(()=>this.poll().catch(()=>{}),POLL_MS);
    if(this.token) this.poll().catch(()=>{});
  }
  async onUninit(){ this.generation++; this.authSession?.cancel(); if(this.timer) this.homey.clearInterval(this.timer); }
  status(){
    return {configured:!!(Homey.env.GOOGLE_CLIENT_ID&&Homey.env.GOOGLE_CLIENT_SECRET),connected:!!this.token&&!this.reconnectRequired,hasCredentials:!!this.token,reconnectRequired:!!this.token&&!!this.reconnectRequired,pending:this.pending,lastSync:this.lastSync,error:this.lastError,pollSeconds:POLL_MS/1000};
  }
  rememberRevocation(err,generation){
    if(generation!==this.generation||err?.code!=='invalid_grant'||!this.token)return;
    if(!this.reconnectRequired){this.reconnectRequired=true;this.homey.settings.set('google_reconnect_required',true);}
    this.lastError=this.explain(err);
  }
  explain(err) {
    const known={
      'Google sign-in timed out. Try again.':'timeout',
      'Google sign-in was not completed. Try again.':'incomplete',
      'Invalid sign-in link.':'login_link',
      'Select a task from the selected list.':'selection',
      'List ID and task ID are required.':'ids',
      'Task title is required.':'title',
      'Connect your Google account in the app settings.':'not_connected'
    };
    const key=err?.code==='invalid_grant'?'revoked':err?.status===403?'forbidden':err?.status===429?'rate_limit':err?.status?'request':known[err?.message]||'connection';
    return this.homey.__('errors.'+key);
  }
  async beginConnect(){
    if(this.pending) throw new Error(this.homey.__('errors.pending'));
    const {url,verifier}=this.google.authorization();
    const generation=++this.generation;
    this.pending=true; this.lastError=null;
    const session=new OAuthSession({
      createCallback:url=>this.homey.cloud.createOAuth2Callback(url),
      exchange:(code,verifier)=>this.google.exchange(code,verifier),
      setTimeout:(fn,ms)=>this.homey.setTimeout(fn,ms),
      clearTimeout:timer=>this.homey.clearTimeout(timer),
      onToken:async token=>{
        if(generation!==this.generation)return;
        this.homey.settings.set('task_snapshot',null); this.snapshot=null;
        this.homey.settings.set('google_token',token); this.token=token;
        this.reconnectRequired=false;this.homey.settings.unset('google_reconnect_required');
        this.pending=false; this.lastError=null; this.lastSync=null;
        if(this.polling)await this.polling.catch(()=>{});
        if(generation===this.generation)await this.poll();
      },
      onError:err=>{
        if(generation!==this.generation)return;
        this.pending=false;
        this.lastError=this.explain(err);
      }
    });
    this.authSession=session;
    return session.start(url,verifier);
  }
  async disconnect(){
    this.generation++;this.authSession?.cancel();this.pending=false;
    this.token=null;this.snapshot=null;
    this.reconnectRequired=false;this.homey.settings.unset('google_reconnect_required');
    this.homey.settings.unset('google_token');this.homey.settings.unset('task_snapshot');
    this.lastError=null;this.lastSync=null;
    return this.status();
  }
  async poll() {
    if(this.polling)return this.polling;
    if(!this.token||this.reconnectRequired)return this.status();
    // Suspend polling during OAuth to avoid mixing account snapshots.
    if(this.pending)return this.status();
    const generation=this.generation;
    this.polling=(async()=>{
      try{
        const lists=await this.google.listLists();
        const all=[];
        for(const list of lists) {
          if(generation!==this.generation)return this.status();
          all.push({list,tasks:await this.google.listTasks(list.id)});
        }
        if(generation!==this.generation)return this.status();
        const next=makeSnapshot(all);
        const events=compare(this.snapshot,next);
        // Persist full successful scan before triggering; avoid replay on restart.
        this.homey.settings.set('task_snapshot',next);this.snapshot=next;
        this.lastSync=new Date().toISOString();this.lastError=null;
        for(const {type,task} of events){
          if(generation!==this.generation)break;
          const {hidden,...tokens}=task;
          try { await this.homey.flow.getTriggerCard(type).trigger(tokens,{listId:task.list_id}); }
          catch { this.error('A task Flow trigger could not be delivered.'); }
        }
        return this.status();
      }catch(err){this.rememberRevocation(err,generation);if(generation===this.generation)this.lastError=this.explain(err);throw new Error(this.explain(err));}
    })().finally(()=>{this.polling=null;});
    return this.polling;
  }
  registerCards(){
    const safe=fn=>async(...args)=>{const generation=this.generation;try{if(this.reconnectRequired)throw {code:'invalid_grant'};return await fn(...args);}catch(err){this.rememberRevocation(err,generation);throw new Error(this.explain(err));}};
    const filter=(items,query)=>items.filter(k=>k.name.toLowerCase().includes(String(query||'').toLowerCase()));
    const lists=async q=>filter((await this.google.listLists()).map(l=>({id:l.id,name:l.title||'(untitled)'})),q);
    const tasks=async(q,args)=>args.list?.id?filter((await this.google.listTasks(args.list.id)).map(t=>({id:t.id,listId:args.list.id,name:t.title||'(untitled)',description:t.status==='completed'?'✓':'○'})),q):[];
    const listArg=card=>card.registerArgumentAutocompleteListener('list',safe(lists));
    const taskArg=card=>card.registerArgumentAutocompleteListener('task',safe(tasks));
    const selection=args=>{
      if(!args.list?.id||!args.task?.id||args.task.listId!==args.list.id)throw new Error('Select a task from the selected list.');
      return [args.list.id,args.task.id];
    };
    for(const id of ['task_created','task_completed','task_updated','task_reopened']){
      const c=this.homey.flow.getTriggerCard(id);listArg(c);c.registerRunListener((args,state)=>args.list.id===state.listId);
    }
    const conditions={
      has_open:async args=>(await this.google.listTasks(args.list.id)).some(t=>t.status==='needsAction'&&!t.deleted&&!t.hidden),
      is_completed:async args=>(await this.google.getTask(...selection(args))).status==='completed'
    };
    for(const [id,run] of Object.entries(conditions)){
      const c=this.homey.flow.getConditionCard(id);listArg(c);if(id==='is_completed')taskArg(c);c.registerRunListener(safe(run));
    }
    const actions={
      ensure_open:args=>this.ensureOpenTask(args.list.id,args.title),
      create_task:args=>this.google.createTask(args.list.id,args.title),
      create_task_notes:args=>this.google.createTask(args.list.id,args.title,args.notes),
      complete_task:args=>this.google.setStatus(...selection(args),'completed'),
      reopen_task:args=>this.google.setStatus(...selection(args),'needsAction'),
      delete_task:args=>this.google.deleteTask(...selection(args)),
      complete_by_id:args=>{if(!args.list_id||!args.task_id)throw new Error('List ID and task ID are required.');return this.google.setStatus(args.list_id,args.task_id,'completed');}
    };
    for(const [id,run] of Object.entries(actions)){
      const c=this.homey.flow.getActionCard(id);
      if(id!=='complete_by_id')listArg(c);
      if(['complete_task','reopen_task','delete_task'].includes(id))taskArg(c);
      c.registerRunListener(safe(async args=>{await run(args);return true;}));
    }
  }
  async ensureOpenTask(list,title){
    if(typeof title!=='string'||!title.trim())throw new Error('Task title is required.');
    title=title.trim();
    const key=JSON.stringify([list,title]);
    this.taskOperations ||= new Map();
    if(this.taskOperations.has(key))return this.taskOperations.get(key);
    const operation=(async()=>{
      const tasks=await this.google.listTasks(list);
      const matches=tasks.filter(t=>!t.deleted&&t.title===title);
      if(matches.some(t=>t.status==='needsAction'&&!t.hidden))return;
      const existing=matches.find(t=>t.status==='completed');
      if(existing)await this.google.setStatus(list,existing.id,'needsAction');
      else await this.google.createTask(list,title);
    })().finally(()=>this.taskOperations.delete(key));
    this.taskOperations.set(key,operation);
    return operation;
  }
};
