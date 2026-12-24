'use strict';
// Homey owns OAuth state routing; each local attempt owns its listeners and timeout.
class OAuthSession {
  constructor({createCallback,exchange,onToken,onError,setTimeout,clearTimeout,timeoutMs=300000}){
    Object.assign(this,{createCallback,exchange,onToken,onError,setTimeout,clearTimeout,timeoutMs});
    this.active=true;
  }
  start(url,verifier){
    return new Promise((resolve,reject)=>{
      this.reject=reject;
      this.timeout=this.setTimeout(()=>this.fail(new Error('Google sign-in timed out. Try again.')),this.timeoutMs);
      Promise.resolve().then(()=>this.createCallback(url)).then(callback=>{
        if(!this.active)return;
        this.callback=callback;
        this.onUrl=loginUrl=>{
          if(!this.active)return;
          try{
            const parsed=new URL(loginUrl);
            if(parsed.origin!=='https://callback.athom.com'||parsed.username||parsed.password)throw Error('Invalid sign-in link.');
            resolve({url:loginUrl});
          }catch{this.fail(new Error('Invalid sign-in link.'));}
        };
        this.onCode=async code=>{
          if(!this.active||this.handled)return;
          this.handled=true;
          try{
            if(code instanceof Error||typeof code!=='string'||!code)throw Error('Google sign-in was not completed. Try again.');
            const token=await this.exchange(code,verifier);
            if(!this.active)return;
            this.cleanup();
            await this.onToken(token);
          }catch(err){this.fail(err);}
        };
        callback.on('url',this.onUrl).on('code',this.onCode);
      }).catch(err=>this.fail(err));
    });
  }
  cleanup(){
    this.clearTimeout(this.timeout);
    if(this.callback){this.callback.removeListener('url',this.onUrl);this.callback.removeListener('code',this.onCode);}
  }
  fail(err){
    if(!this.active)return;
    this.active=false;this.cleanup();this.onError(err);this.reject(err);
  }
  cancel(){
    if(!this.active)return;
    this.active=false;this.cleanup();this.reject(new Error('Google sign-in cancelled.'));
  }
}
module.exports={OAuthSession};
