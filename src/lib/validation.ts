export function localDate(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(k=>parts.find(p=>p.type===k)?.value).join('-')}
export function validPhone(s:string){return /^[+()\d\s-]+$/.test(s)&&s.replace(/\D/g,'').length>=7&&s.replace(/\D/g,'').length<=15}
export function safeReturn(value:string|null,fallback:string){if(!value||!value.startsWith('/')||value.startsWith('//')||value.includes('\\')||/[\u0000-\u001f]/.test(value))return fallback;try{const u=new URL(value,'https://fixmate.example');return u.origin==='https://fixmate.example'&&!u.pathname.startsWith('//')&&!['/sign-in','/sign-up'].includes(u.pathname)?u.pathname+u.search+u.hash:fallback}catch{return fallback}}

export function normalizeCatalogQuery(params:Pick<URLSearchParams,'get'>,categories:readonly string[]){
 const c=params.get('category')||'',m=params.get('serviceMode')||'',s=params.get('sort')||'newest',raw=Number(params.get('page')||1);
 return {search:(params.get('search')||'').trim().slice(0,100),category:categories.includes(c)?c:'',mode:['Home Visit','Shop Drop-off'].includes(m)?m:'',sort:['newest','price-low','price-high'].includes(s)?s:'newest',page:Number.isSafeInteger(raw)&&raw>=1&&raw<=100000?raw:1}
}
