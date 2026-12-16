'use client';
import {useEffect,useRef,type ReactNode} from 'react';
export function Dialog({title,children,onClose}:{title:string;children:ReactNode;onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const d=ref.current;d?.showModal();return()=>d?.close()},[]);
 return <dialog ref={ref} className="modal native-dialog" onCancel={e=>{e.preventDefault();onClose()}} aria-label={title}><div className="heading-row"><h2>{title}</h2><button className="btn outline small" type="button" onClick={onClose} aria-label="Close dialog">Close</button></div>{children}</dialog>
}
export function ConfirmDialog({title,description,action,onClose,onConfirm}:{title:string;description:string;action:string;onClose:()=>void;onConfirm:()=>void}){
 return <Dialog title={title} onClose={onClose}><p>{description}</p><div className="actions dialog-actions"><button type="button" className="btn outline" onClick={onClose} autoFocus>Keep unchanged</button><button type="button" className="btn danger" onClick={()=>{onConfirm();onClose()}}>{action}</button></div></Dialog>
}
