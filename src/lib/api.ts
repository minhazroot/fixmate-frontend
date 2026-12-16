import type {User,Service} from './data';
export const API_URL=(process.env.NEXT_PUBLIC_API_URL||'http://localhost:5000').replace(/\/$/,'');
export class ApiError extends Error {constructor(public status:number,message:string){super(message)}}
let accessToken:string|undefined;
let expiresAt=0;
let pending:Promise<User>|undefined;
let authEpoch=0;
export function clearToken(){authEpoch++;accessToken=undefined;expiresAt=0;pending=undefined}
export async function api<T>(path:string,options:RequestInit={},token?:string):Promise<T>{
 const headers=new Headers(options.headers);
 if(options.body&&!(options.body instanceof FormData))headers.set('Content-Type','application/json');
 if(token)headers.set('Authorization','Bearer '+token);
 const timeout=AbortSignal.timeout(45000);const signal=options.signal?AbortSignal.any([options.signal,timeout]):timeout;let res:Response;try{res=await fetch(API_URL+path,{...options,signal,headers,credentials:'include',cache:'no-store'})}catch(e){if(options.signal?.aborted)throw e;throw new ApiError(0,timeout.aborted?'Request timed out. Please retry.':'Unable to reach FixMate API. Check your connection.')}
 const result=await res.json().catch(()=>null);
 if(!res.ok)throw new ApiError(res.status,result?.errors?.map((e:{field:string;message:string})=>e.field+': '+e.message).join('; ')||result?.message||'Request failed ('+res.status+')');
 return result as T;
}
export function sessionUser():Promise<User>{
 if(!pending){const epoch=authEpoch;const request=api<{token:string;expiresIn:number;user:User}>('/api/auth/token').then(r=>{if(epoch!==authEpoch)throw new ApiError(401,'Session changed');accessToken=r.token;expiresAt=Date.now()+r.expiresIn*1000-30000;return r.user});pending=request;request.then(()=>{if(pending===request)pending=undefined},()=>{if(pending===request)pending=undefined})}
 return pending;
}
export async function privateApi<T>(path:string,options:RequestInit={}):Promise<T>{
 const epoch=authEpoch;if(!accessToken||Date.now()>=expiresAt)await sessionUser();if(epoch!==authEpoch)throw new ApiError(401,"Session changed");
 try{return await api<T>(path,options,accessToken)}catch(e){if(!(e instanceof ApiError)||e.status!==401||epoch!==authEpoch)throw e;await sessionUser();if(epoch!==authEpoch)throw new ApiError(401,"Session changed");return api<T>(path,options,accessToken)}
}
export const json=(method:string,body?:unknown):RequestInit=>({method,...(body===undefined?{}:{body:JSON.stringify(body)})});
export async function uploadImage(file:File){if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024)throw new Error('Choose a JPEG, PNG or WebP image under 5 MB.');const body=new FormData();body.append('image',file);return (await privateApi<{url:string}>('/api/uploads/image',{method:'POST',body})).url}
export type ServicePage={data:Service[];total:number;page:number;limit:number;totalPages:number};
export async function startCheckout(bookingId:string){const r=await privateApi<{url?:string;alreadyPaid?:boolean;sessionId:string}>('/api/payments/create-checkout-session',json('POST',{bookingId}));if(r.alreadyPaid){window.location.assign('/payment/success?session_id='+encodeURIComponent(r.sessionId));return}if(!r.url)throw new Error('Checkout URL unavailable');window.location.assign(r.url)}
