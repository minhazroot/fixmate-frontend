'use client';
import {useEffect} from 'react';
import Link from 'next/link';
import {useRouter,useSearchParams,usePathname} from 'next/navigation';
import {CreditCard,CheckCircle2,XCircle} from 'lucide-react';
import {useStore} from './provider';
import {money} from '@/lib/data';
export function PaymentPage({kind}:{kind:'success'|'cancel'|'preview'}){
 const {user,ready,bookings,payments}=useStore();const router=useRouter();const path=usePathname();const params=useSearchParams();const id=params.get('bookingId');
 useEffect(()=>{if(ready&&!user)router.replace('/sign-in?next='+encodeURIComponent(path+(params.size?'?'+params.toString():'')));else if(ready&&user&&user.role!=='customer')router.replace('/dashboard/'+user.role)},[ready,user,router,path,params]);
 if(!ready||!user||user.role!=='customer')return <div className="container section skeleton"/>;
 const booking=bookings.find(b=>b._id===id&&b.customerEmail===user.email);
 const payment=payments.find(p=>p.customerEmail===user.email&&p.stripeSessionId===params.get('session_id')&&p.paymentStatus==='paid'&&bookings.some(b=>b._id===p.bookingId&&b.customerEmail===user.email&&b.status==='completed'&&b.paymentStatus==='paid'));
 return <section className="container section"><div className="panel payment-panel">{kind==='cancel'?<><XCircle size={48}/><h1>Payment cancelled</h1><p>No payment records were changed.</p><Link className="btn primary" href="/dashboard/customer/bookings">Try again</Link></>:kind==='success'?<>{payment?<><CheckCircle2 size={48}/><h1>Demo payment receipt</h1><p>{payment.serviceTitle}</p><div className="price">{money(payment.amount)}</div><p>Transaction ID: {payment.transactionId}</p><p className="notice">Sample record only. No Stripe verification occurred.</p></>:<><CreditCard size={48}/><h1>Payment verification required</h1><p>A valid paid Stripe session must be verified by the server. No payment has been recorded by this page.</p></>}</>:<><CreditCard size={48}/><h1>Review your payment</h1>{booking?.status==='completed'&&booking.paymentStatus==='unpaid'?<><p>{booking.serviceTitle} · {booking.technicianName}</p><div className="price">{money(booking.finalAmount)}</div><p className="notice">Stripe test checkout will be available after backend integration. This preview cannot collect money.</p><Link className="btn outline" href="/payment/cancel">Cancel checkout</Link></>:<p>This booking is not eligible for payment.</p>}</>}<Link className="btn outline" href="/dashboard/customer/bookings">Back to My Bookings</Link></div></section>
}
