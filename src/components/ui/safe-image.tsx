'use client';
import {useState,type ImgHTMLAttributes} from 'react';
export function SafeImage({src,alt='',...props}:ImgHTMLAttributes<HTMLImageElement>){const [failed,setFailed]=useState<string|null>(null);const url=typeof src==='string'&&src!==failed?src:'/repair-6.svg';return <img {...props} src={url} alt={alt} onError={()=>{if(url!=='/repair-6.svg')setFailed(url)}}/>}
