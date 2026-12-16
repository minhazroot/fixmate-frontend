import {notFound} from 'next/navigation';
import {Details} from '@/components/catalog';
import type {Service} from '@/lib/data';
export default async function Page({params}:{params:Promise<{id:string}>}){
 const {id}=await params;if(!/^[a-f0-9]{24}$/i.test(id))notFound();
 const base=process.env.BACKEND_URL||process.env.NEXT_PUBLIC_API_URL||'http://localhost:5000';
 if(!/^https?:\/\//.test(base))throw new Error('Configure BACKEND_URL for server rendering.');
 const response=await fetch(base.replace(/\/$/,'')+'/api/services/'+id,{cache:'no-store',signal:AbortSignal.timeout(15000)});
 if(response.status===404||response.status===400)notFound();
 if(!response.ok)throw new Error('Unable to load repair service');
 const service:Service=await response.json();return <Details key={id} id={id} initialService={service}/>;
}
