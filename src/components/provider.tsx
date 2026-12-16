'use client';
import {createContext,useContext,useEffect,useState,useCallback,useRef,type Dispatch,type SetStateAction} from 'react';
import {Toaster} from 'sonner';
import {type User,type Service,type Booking,type Payment} from '@/lib/data';
import {api,privateApi,json,sessionUser,clearToken,ApiError,type ServicePage} from '@/lib/api';
type Store={ready:boolean;user:User|null;setUser:Dispatch<SetStateAction<User|null>>;users:User[];services:Service[];bookings:Booking[];payments:Payment[];featured:Service[];featuredLoading:boolean;featuredError:string;dashboardLoading:boolean;dashboardError:string;refresh:()=>Promise<void>;refreshFeatured:()=>Promise<void>;signIn:(data:{email:string;password:string;name?:string;role?:string},signup:boolean)=>Promise<User>;signOut:()=>Promise<void>;dark:boolean;setDark:Dispatch<SetStateAction<boolean>>};
const Context=createContext<Store|null>(null);
export function Provider({children}:{children:React.ReactNode}){
 const [user,setUser]=useState<User|null>(null),[ready,setReady]=useState(false),[sessionError,setSessionError]=useState(''),[sessionRetry,setSessionRetry]=useState(0);
 const [users,setUsers]=useState<User[]>([]),[services,setServices]=useState<Service[]>([]),[bookings,setBookings]=useState<Booking[]>([]),[payments,setPayments]=useState<Payment[]>([]);
 const [featured,setFeatured]=useState<Service[]>([]),[featuredLoading,setFeaturedLoading]=useState(true),[featuredError,setFeaturedError]=useState('');
 const [dashboardLoading,setDashboardLoading]=useState(true),[dashboardError,setDashboardError]=useState('');
 const [dark,setDark]=useState(false);const [themeReady,setThemeReady]=useState(false);
 const generation=useRef(0);const userRef=useRef<User|null>(null);
 useEffect(()=>{try{setDark(localStorage.getItem('fixmate-theme')==='dark')}catch{}setThemeReady(true)},[]);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';if(themeReady)try{localStorage.setItem('fixmate-theme',dark?'dark':'light')}catch{}},[dark,themeReady]);
 const refreshFeatured=useCallback(async()=>{setFeaturedLoading(true);setFeaturedError('');try{setFeatured((await api<ServicePage>('/api/services?sort=newest&limit=6')).data)}catch(e){setFeaturedError(e instanceof Error?e.message:'Unable to load services')}finally{setFeaturedLoading(false)}},[]);
 const refresh=useCallback(async()=>{const u=userRef.current;const g=++generation.current;if(!u){setUsers([]);setServices([]);setBookings([]);setPayments([]);setDashboardLoading(false);return}setDashboardLoading(true);setDashboardError('');
 try{const [us,ss,bs,ps]=await Promise.all([
 u.role==='admin'?privateApi<User[]>('/api/admin/users'):Promise.resolve([]),
 u.role==='admin'?privateApi<Service[]>('/api/admin/services'):u.role==='technician'?privateApi<Service[]>('/api/services/my'):Promise.resolve([]),
 privateApi<Booking[]>(u.role==='admin'?'/api/admin/bookings':u.role==='technician'?'/api/bookings/technician':'/api/bookings/my'),
 u.role==='admin'?privateApi<Payment[]>('/api/admin/payments'):u.role==='customer'?privateApi<Payment[]>('/api/payments/my'):Promise.resolve([])
 ]);if(g===generation.current){setUsers(us);setServices(ss);setBookings(bs);setPayments(ps)}}
 catch(e){if(g===generation.current){setDashboardError(e instanceof Error?e.message:'Unable to load dashboard');if(e instanceof ApiError&&(e.status===401||e.status===403)){try{const current=await sessionUser();if(g===generation.current)setUser(current)}catch(err){if(g===generation.current&&err instanceof ApiError&&err.status===401){clearToken();setUser(null)}}}}}
 finally{if(g===generation.current)setDashboardLoading(false)}},[]);
 useEffect(()=>{let active=true;setReady(false);setSessionError('');sessionUser().then(u=>{if(active){setUser(u);setReady(true)}}).catch(e=>{if(!active)return;if(e instanceof ApiError&&e.status===401){setUser(null);setReady(true)}else setSessionError('Could not restore session. Make sure the backend is running, then retry.')});return()=>{active=false}},[sessionRetry]);
 useEffect(()=>{void refreshFeatured()},[refreshFeatured]);
 useEffect(()=>{userRef.current=user;setUsers([]);setServices([]);setBookings([]);setPayments([]);void refresh();return()=>{generation.current++}},[user?.email,user?.role,refresh]); 
 async function signIn(data:{email:string;password:string;name?:string;role?:string},signup:boolean){clearToken();await api('/api/auth/'+(signup?'sign-up/email':'sign-in/email'),json('POST',data));const u=await sessionUser();userRef.current=u;setUser(u);return u}
 async function signOut(){await api('/api/auth/sign-out',json('POST',{}));clearToken();userRef.current=null;generation.current++;setUser(null);setUsers([]);setServices([]);setBookings([]);setPayments([])}
 return <Context.Provider value={{ready,user,setUser,users,services,bookings,payments,featured,featuredLoading,featuredError,dashboardLoading,dashboardError,refresh,refreshFeatured,signIn,signOut,dark,setDark}}>{sessionError&&<div className="notice container" role="alert">{sessionError} <button className="btn outline small" onClick={()=>setSessionRetry(x=>x+1)}>Retry session</button></div>}{children}<Toaster richColors position="top-right"/></Context.Provider>
}
export function useStore(){const s=useContext(Context);if(!s)throw new Error('Missing provider');return s}
