// Optional same-origin adapter for deployments where frontend and API use different sites.
// Stripe webhooks must go directly to Express; this route is for browser API calls only.
import {NextRequest} from 'next/server';
export const runtime='nodejs';
export const dynamic='force-dynamic';
type RouteContext={params:Promise<{path:string[]}>};
async function forward(req:NextRequest,ctx:RouteContext){
 const {path}=await ctx.params;
 const base=process.env.BACKEND_URL;
 if(!base)return Response.json({message:'Backend proxy is not configured'},{status:503});
 if(path[0]!=='api'||path.some(p=>!/^[a-zA-Z0-9_-]+$/.test(p))||path.join('/')==='api/payments/webhook')return Response.json({message:'Not found'},{status:404});
 const target=new URL('/'+path.map(encodeURIComponent).join('/'),base);target.search=req.nextUrl.search;
 const headers=new Headers();for(const name of ['content-type','authorization','cookie','origin','referer','accept']){const value=req.headers.get(name);if(value)headers.set(name,value)}
 if(!['GET','HEAD'].includes(req.method)){
  const expected=process.env.CLIENT_ORIGIN;const origin=req.headers.get('origin');
  if(!expected||origin!==expected)return Response.json({message:'Invalid request origin'},{status:403});
 }
 try{
 const response=await fetch(target,{method:req.method,headers,body:['GET','HEAD'].includes(req.method)?undefined:await req.arrayBuffer(),redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(45000)});
 const out=new Headers();out.set('Cache-Control','no-store');for(const name of ['content-type','location','retry-after']){const v=response.headers.get(name);if(v)out.set(name,v)}
 for(const cookie of response.headers.getSetCookie())out.append('Set-Cookie',cookie);
 return new Response(response.body,{status:response.status,headers:out});
 }catch{return Response.json({message:'Unable to reach FixMate API'},{status:502})}
}
export const GET=forward,POST=forward,PATCH=forward,DELETE=forward;
