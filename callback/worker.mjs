// Candidate for Cloudflare Pages advanced mode. Not activated in production.
const headers={'Cache-Control':'no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'",'X-Content-Type-Options':'nosniff'};
export default {
  async fetch(request,env){
    const url=new URL(request.url);
    if(url.pathname!=='/oauth/callback')return env.ASSETS.fetch(request);
    if(request.method!=='GET')return new Response('Method not allowed',{status:405,headers:{...headers,Allow:'GET'}});
    if(url.origin!=='https://taskbridge.rputter.nl')return new Response('Invalid callback host',{status:400,headers});
    const q=url.searchParams;
    const state=q.get('state'),code=q.get('code'),error=q.get('error');
    if(q.getAll('state').length!==1||q.getAll('code').length>1||q.getAll('error').length>1||!state||!/^[a-zA-Z0-9_-]{16,512}$/.test(state)||!!code===!!error||code?.length>4096||error?.length>256){
      return new Response('Incomplete sign-in response. Return to Task Bridge and start again.',{status:400,headers});
    }
    // Athom validates its state and delivers the code to the originating Homey.
    // No dynamic redirect target, token exchange, token storage, cookies or logging.
    const target=new URL('https://callback.athom.com/oauth2/callback');
    target.searchParams.set('state',state);
    target.searchParams.set(code?'code':'error',code||error);
    return new Response(null,{status:303,headers:{...headers,Location:target.href}});
  }
};
