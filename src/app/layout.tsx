import type { Metadata } from 'next';
import './globals.css';
import { Provider } from '@/components/provider';
export const metadata: Metadata = {title:'FixMate | Repair with confidence',description:'Find trusted device and appliance repair services.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><Provider>{children}</Provider></body></html>}
