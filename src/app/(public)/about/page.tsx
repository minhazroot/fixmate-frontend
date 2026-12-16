import type {Metadata} from 'next';
export const metadata:Metadata={title:'How FixMate works'};
import {How,SectionHeading} from '@/components/site'; import Link from 'next/link'; export default function Page(){return <><section className="container section"><SectionHeading eyebrow="About FixMate" title="A better way to repair." description="FixMate connects people with technicians through approved listings, transparent starting prices and trackable repairs."/><Link href="/services" className="btn primary">Explore services</Link></section><How/></>}
