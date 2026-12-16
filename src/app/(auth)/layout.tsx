import type {Metadata} from 'next';
export const metadata:Metadata={robots:{index:false,follow:false}};
import {PublicShell} from '@/components/site';
export default function Layout({children}:{children:React.ReactNode}){return <PublicShell>{children}</PublicShell>}
