import {Slot} from '@radix-ui/react-slot';
import type {ButtonHTMLAttributes} from 'react';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';
export function Button({asChild=false,variant='primary',className,...props}:ButtonHTMLAttributes<HTMLButtonElement>&{asChild?:boolean;variant?:'primary'|'outline'|'danger'}){const Comp=asChild?Slot:'button';return <Comp className={twMerge(clsx('btn',variant,className))} {...props}/>}
