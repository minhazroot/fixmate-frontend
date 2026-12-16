import type {Metadata} from 'next';
export const metadata:Metadata={robots:{index:false,follow:false}};
import {DashboardShell} from '@/components/dashboard'; export default function Layout({children}:{children:React.ReactNode}){return <DashboardShell>{children}</DashboardShell>}
