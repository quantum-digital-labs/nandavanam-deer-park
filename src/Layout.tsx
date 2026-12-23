import {ReactNode,useEffect,useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {Menu,X,Trees} from 'lucide-react';
import {NAME,NAV,PLOTS,PHONE,TEL,WA} from './data';
const Brand=()=> <Link to="/#home" className="flex items-center gap-2 font-serif text-lg"><Trees className="text-gold"/>{NAME}</Link>;
export default function Layout({children}:{children:ReactNode}){
const [open,setOpen]=useState(false);const {pathname,hash,key}=useLocation();
useEffect(()=>{setOpen(false);const el=hash&&document.getElementById(hash.slice(1));el?el.scrollIntoView():window.scrollTo(0,0)},[pathname,hash,key]);
return <>
<header className="sticky top-0 z-40 bg-forest text-cream"><nav className="wrap flex min-h-[4.5rem] flex-wrap items-center justify-between">
<Brand/><button className="p-2 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
<div className={`${open?'flex':'hidden'} w-full flex-col gap-4 py-4 text-sm lg:flex lg:w-auto lg:flex-row lg:items-center lg:py-0`}>
{NAV.map(([l,to])=><Link key={l} to={to} className="hover:text-gold">{l}</Link>)}</div></nav></header>
<main>{children}</main>
<footer className="bg-[#042b1a] py-12 text-cream"><div className="wrap grid gap-8 md:grid-cols-4">
<div><Brand/><p className="mt-3 text-sm opacity-80">Premium gated community plots in the green surroundings of Korremula, Ghatkesar.</p></div>
<div className="flex flex-col gap-2 text-sm"><h3 className="text-gold">Quick links</h3>{NAV.map(([l,to])=><Link key={l} to={to}>{l}</Link>)}</div>
<div className="text-sm"><h3 className="text-gold">Plot sizes</h3>{PLOTS.map(p=><p key={p.yd} className="mt-2">{p.yd} Sq. Yards</p>)}</div>
<div className="flex flex-col gap-2 text-sm"><h3 className="text-gold">Contact Person: Harish</h3><a href={TEL}>{PHONE}</a><a href={WA} target="_blank" rel="noreferrer">WhatsApp Harish</a></div>
</div><p className="wrap mt-10 text-xs opacity-60">© {new Date().getFullYear()} {NAME}. All rights reserved. Images are artist’s impressions.</p></footer></>}
