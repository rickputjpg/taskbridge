'use strict';
const { randomBytes, createHash } = require('node:crypto');
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const REDIRECT = 'https://callback.athom.com/oauth2/callback';
const SCOPE = 'https://www.googleapis.com/auth/tasks';

class GoogleError extends Error {
  constructor(status, code) { super('Google request failed (' + status + ')'); this.status = status; this.code = code; }
}
class GoogleTasks {
  constructor({ clientId, clientSecret, readToken, writeToken, fetcher = globalThis.fetch, redirectUri = REDIRECT }) {
    const redirect=new URL(redirectUri);
    if(redirect.protocol!=='https:'||redirect.username||redirect.password||redirect.search||redirect.hash)throw new Error('Invalid OAuth redirect URI.');
    Object.assign(this, {clientId, clientSecret, readToken, writeToken, fetcher,redirectUri});
  }
  authorization() {
    if (!this.clientId || !this.clientSecret) throw new Error('Google OAuth client is not configured.');
    const verifier = randomBytes(48).toString('base64url');
    const challenge = createHash('sha256').update(verifier).digest('base64url');
    const params = new URLSearchParams({client_id:this.clientId, redirect_uri:this.redirectUri, response_type:'code', scope:SCOPE, access_type:'offline', prompt:'consent', code_challenge:challenge, code_challenge_method:'S256'});
    return {url:'https://accounts.google.com/o/oauth2/v2/auth?' + params, verifier};
  }
  async json(url, options = {}) {
    const response = await this.fetcher(url, {...options, redirect:'error', signal:AbortSignal.timeout(20000)});
    const body = await response.text();
    let data = {};
    if (body) { try { data = JSON.parse(body); } catch { if(response.ok) throw new Error('Invalid Google response.'); } }
    if (!response.ok) throw new GoogleError(response.status, typeof data.error === 'string' ? data.error : undefined);
    return data;
  }
  async tokenGrant(params) {
    return this.json(TOKEN_URL,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:this.clientId,client_secret:this.clientSecret,...params})});
  }
  normalize(token, previous = {}) {
    if (!token.access_token || !Number.isFinite(Number(token.expires_in)) || Number(token.expires_in) <= 0) throw new Error('Google did not return a valid access token.');
    const refresh = token.refresh_token || previous.refresh_token;
    if (!refresh) throw new Error('Google did not return a refresh token; reconnect and grant access.');
    if (token.scope && !token.scope.split(' ').includes(SCOPE)) throw new Error('Google Tasks permission was not granted.');
    return {access_token:token.access_token,refresh_token:refresh,expires_at:Date.now()+Number(token.expires_in)*1000};
  }
  async exchange(code, verifier) {
    const token = this.normalize(await this.tokenGrant({code,code_verifier:verifier,redirect_uri:this.redirectUri,grant_type:'authorization_code'}));
    return token;
  }
  async access(rejectedToken = null) {
    const token = this.readToken();
    if (!token?.refresh_token) throw new Error('Connect your Google account in the app settings.');
    if (token.access_token && token.access_token !== rejectedToken && token.expires_at > Date.now()+60000) return token.access_token;
    if (!this.refreshing) {
      this.refreshing = (async () => {
        const updated = this.normalize(await this.tokenGrant({refresh_token:token.refresh_token,grant_type:'refresh_token'}),token);
        if (this.readToken() !== token) throw new Error('Google connection changed during refresh.');
        this.writeToken(updated);
        return updated.access_token;
      })().finally(() => { this.refreshing = null; });
    }
    return this.refreshing;
  }
  async request(path, {method='GET',query={},body}={}) {
    const url = new URL('https://tasks.googleapis.com/tasks/v1/' + path);
    for(const [key,value] of Object.entries(query)) if(value !== undefined) url.searchParams.set(key,String(value));
    const send = async (access) => this.json(url,{method,headers:{Authorization:'Bearer '+access,...(body===undefined?{}:{'Content-Type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})});
    const access = await this.access();
    try { return await send(access); }
    catch (err) { if(err.status !== 401) throw err; return send(await this.access(access)); }
  }
  async pages(path, query={}) {
    const items=[]; let pageToken; const seen=new Set();
    do {
      const page = await this.request(path,{query:{...query,pageToken}});
      items.push(...(page.items||[])); pageToken=page.nextPageToken;
      if(pageToken && seen.has(pageToken)) throw new Error('Repeated Google page token.');
      if(pageToken) seen.add(pageToken);
    } while(pageToken);
    return items;
  }
  listLists() { return this.pages('users/@me/lists',{maxResults:1000}); }
  listTasks(list) { return this.pages('lists/'+encodeURIComponent(list)+'/tasks',{maxResults:100,showCompleted:true,showHidden:true,showDeleted:false}); }
  taskPath(list,task) { return 'lists/'+encodeURIComponent(list)+'/tasks'+(task===undefined?'':'/'+encodeURIComponent(task)); }
  getTask(list,task) { return this.request(this.taskPath(list,task)); }
  createTask(list,title,notes) {
    if(typeof title!=='string'||!title.trim()) throw new Error('Task title is required.');
    return this.request(this.taskPath(list),{method:'POST',body:{title:title.trim(),...(notes?{notes:String(notes)}:{})}});
  }
  setStatus(list,task,status) {
    if(!['completed','needsAction'].includes(status)) throw new Error('Invalid status.');
    return this.request(this.taskPath(list,task),{method:'PATCH',body:{status,...(status==='needsAction'?{completed:null}:{})}});
  }
  deleteTask(list,task) { return this.request(this.taskPath(list,task),{method:'DELETE'}); }
}
module.exports={GoogleTasks,GoogleError,REDIRECT,SCOPE};
