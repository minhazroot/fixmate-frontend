'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {useRouter,useSearchParams,usePathname} from 'next/navigation';
import {CreditCard,CheckCircle2,XCircle} from 'lucide-react';
import {toast} from 'sonner';
import {useStore} from './provider';
import {privateApi,startCheckout} from '@/lib/api';
import {printInvoice} from '@/lib/invoice';
import {money,type Payment} from '@/lib/data';
export function PaymentPage({kind}:{kind:'success'|'cancel'|'preview'}){
 const {user,ready,bookings,dashboardLoading,refresh}=useStore();const router=useRouter();const path=usePathname();const params=useSearchParams();const id=params.get('bookingId'),sessionId=params.get('session_id');
 const [payment,setPayment]=useState<Payment|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[retry,setRetry]=useState(0);
 useEffect(()=>{if(ready&&!user)router.replace('/sign-in?next='+encodeURIComponent(path+(params.size?'?'+params.toString():'')));else if(ready&&user&&user.role!=='customer')router.replace('/dashboard/'+user.role)},[ready,user,router,path,params]);
 useEffect(()=>{if(kind!=='success'||!ready||user?.role!=='customer'||!sessionId)return;let active=true;setBusy(true);setError('');setPayment(null);privateApi<Payment>('/api/payments/verify?session_id='+encodeURIComponent(sessionId)).then(p=>{if(active){setPayment(p);toast.success('Payment verified');void refresh()}}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setBusy(false)});return()=>{active=false}},[kind,ready,user?.email,user?.role,sessionId,retry,refresh]);
 if(!ready||!user||user.role!=='customer')return <div className="container section skeleton"/>;
 const booking=bookings.find(b=>b._id===id&&b.customerEmail===user.email);
 return <section className="container section"><div className="panel payment-panel">{kind==='cancel'?<><XCircle size={48}/><h1>Payment cancelled</h1><p>Your booking remains unpaid unless Stripe has independently confirmed a payment.</p><Link className="btn primary" href="/dashboard/customer/bookings">Try again</Link></>:kind==='success'?<>{payment?<><CheckCircle2 size={48}/><h1>Payment successful</h1><p>{payment.serviceTitle}</p><div className="price">{money(payment.amount)}</div><p className="receipt-id">Transaction ID: {payment.transactionId}</p><p>Paid at: {new Date(payment.paidAt).toLocaleString()}</p><button className="btn outline" onClick={()=>{if(!printInvoice(payment))toast.error("Allow popups to print the invoice")}}>Print / Save PDF</button><p className="muted">Verified Stripe test payment.</p></>:<><CreditCard size={48}/><h1>{!sessionId?'Missing payment session':error?'Payment not verified':'Verifying payment…'}</h1>{error&&<><p>{error}</p><button className="btn outline" disabled={busy} onClick={()=>setRetry(n=>n+1)}>Retry verification</button></>}</>}</>:<><CreditCard size={48}/><h1>Review your payment</h1>{dashboardLoading?<p>Loading booking…</p>:booking?.status==='completed'&&booking.paymentStatus==='unpaid'?<><p>{booking.serviceTitle} · {booking.technicianName}</p><div className="price">{money(booking.finalAmount)}</div><button className="btn primary" disabled={busy} onClick={async()=>{setBusy(true);try{await startCheckout(booking._id)}catch(e){toast.error(String(e));setBusy(false)}}}>Continue to Stripe</button></>:<p>This booking is not eligible for payment.</p>}</>}<Link className="btn outline" href="/dashboard/customer/bookings">Back to My Bookings</Link></div></section>
}
