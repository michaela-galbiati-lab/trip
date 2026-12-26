import React,{useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
export default function MobileNav({children,label='Menu principal',className=''}) {
 const [open,setOpen]=useState(false),trigger=useRef(null),dialog=useRef(null),close=useRef(null);
 const dismiss=()=>setOpen(false);
 useEffect(()=>{if(!open)return;const d=dialog.current;const opener=trigger.current;const previous=document.body.style.overflow;document.body.style.overflow='hidden';
 if(d&&typeof d.showModal==='function'&&!d.open)d.showModal();else if(d)d.setAttribute('open','');
 close.current?.focus();
 const keys=e=>{if(e.key==='Escape'){e.preventDefault();dismiss()}if(e.key==='Tab'&&d){let items=[...d.querySelectorAll('button:not([disabled]),a[href]')];if(!items.length)return;let first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};
 const change=()=>dismiss(); const resize=()=>{if(window.innerWidth>900)dismiss()};
 window.addEventListener('keydown',keys);window.addEventListener('hashchange',change);window.addEventListener('popstate',change);window.addEventListener('resize',resize);
 return()=>{window.removeEventListener('keydown',keys);window.removeEventListener('hashchange',change);window.removeEventListener('popstate',change);window.removeEventListener('resize',resize);document.body.style.overflow=previous;if(d?.open&&typeof d.close==='function')d.close();opener?.focus()};
 },[open]);
 return <><nav className={'mg-desktop-nav '+className} aria-label={label}>{children}</nav><button ref={trigger} type="button" className="mg-menu-trigger" aria-label="Abrir menu" aria-haspopup="dialog" aria-expanded={open} aria-controls="mg-mobile-drawer" onClick={()=>setOpen(true)}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></button>{open&&createPortal(<dialog ref={dialog} id="mg-mobile-drawer" className="mg-mobile-drawer" aria-label="Menu de navegação" onCancel={e=>{e.preventDefault();dismiss()}} onClick={e=>{if(e.target===e.currentTarget)dismiss()}}><div className="mg-drawer-inner"><div className="mg-drawer-head"><strong>Navegação</strong><button ref={close} className="mg-drawer-close" type="button" onClick={dismiss} aria-label="Fechar menu">×</button></div><nav aria-label={label} onClick={e=>{if(e.target.closest('a'))dismiss()}}>{children}</nav></div></dialog>,document.body)}</>
}
