import type {Metadata} from 'next';
export const metadata:Metadata={title:'Browse repair services'};
import {Suspense} from 'react'; import {Catalog} from '@/components/catalog'; export default function Page(){return <Suspense fallback={<div className="container section skeleton"/>}><Catalog/></Suspense>}
