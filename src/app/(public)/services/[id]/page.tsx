import {Details} from '@/components/catalog'; export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;return <Details id={id}/> }
