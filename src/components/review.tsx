'use client';
import {useState} from 'react';
import {toast} from 'sonner';
import {privateApi,json} from '@/lib/api';
import {useStore} from './provider';
import {Dialog} from './ui/dialog';
import type {Booking} from '@/lib/data';
export function ReviewButton({booking}:{booking:Booking}){
 const {user,refresh,refreshFeatured}=useStore();const [busy,setBusy]=useState(false);const [open,setOpen]=useState(false);const [rating,setRating]=useState(5);const [review,setReview]=useState('');
 if(booking.paymentStatus!=='paid'||booking.customerEmail!==user?.email)return null;
 return <>{booking.rating?<span className="badge">{booking.rating}/5 ★ · Reviewed</span>:<button className="btn outline small" onClick={()=>setOpen(true)}>Write review</button>}{open&&<Dialog title="Rate your repair" onClose={()=>setOpen(false)}><form className="form" onSubmit={async e=>{e.preventDefault();if(busy||review.trim().length<3||rating<1||rating>5)return;setBusy(true);try{await privateApi('/api/bookings/'+booking._id+'/review',json('PATCH',{rating,review:review.trim()}));setOpen(false);toast.success('Review saved');await Promise.all([refresh(),refreshFeatured()])}catch(e){toast.error(String(e))}finally{setBusy(false)}}}><label>Rating<select value={rating} onChange={e=>setRating(Number(e.target.value))}>{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} star{n===1?'':'s'}</option>)}</select></label><label>Review<textarea required minLength={3} maxLength={500} value={review} onChange={e=>setReview(e.target.value)}/></label><button className="btn primary" disabled={busy}>Save review</button></form></Dialog>}</>
}
