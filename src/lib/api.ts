// Proposed Express contract. Demo mode never calls this API.
export const API_URL=process.env.NEXT_PUBLIC_API_URL||'http://localhost:5000';
export const DEMO=process.env.NEXT_PUBLIC_DEMO_MODE!=='false';
export async function api<T>(path:string,options:RequestInit={},token?:string):Promise<T>{const headers=new Headers(options.headers);if(!(options.body instanceof FormData))headers.set('Content-Type','application/json');if(token)headers.set('Authorization',`Bearer ${token}`);const res=await fetch(`${API_URL}${path}`,{...options,headers,credentials:'include',cache:'no-store'});if(!res.ok)throw new Error((await res.json().catch(()=>({}))).message||`Request failed (${res.status})`);return res.json() as Promise<T>}
