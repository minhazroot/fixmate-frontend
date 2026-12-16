import type { Metadata } from 'next';
import './globals.css';
import { Provider } from '@/components/provider';
export const metadata: Metadata = {title:{default:'FixMate | Repair with confidence',template:'%s | FixMate'},description:'Find trusted device and appliance repair services. Track your repair and pay after completion.',openGraph:{title:'FixMate',description:'Book device and appliance repairs with clear progress and payment after completion.',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><Provider>{children}</Provider></body></html>}
