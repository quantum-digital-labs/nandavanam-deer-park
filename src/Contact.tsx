import {useEffect} from 'react';
import {Phone,MessageCircle} from 'lucide-react';
import {NAME,ADDRESS,PHONE,TEL,WA} from './data';

export default function Contact(){
useEffect(()=>{
document.title=`Contact Us | ${NAME}`;
const m=document.querySelector('meta[name=description]')!;
const old=m.getAttribute('content')!;
m.setAttribute('content',`Contact Harish on ${PHONE} for ${NAME} project details and site visits.`);
return()=>m.setAttribute('content',old);
},[]);

return <>
<section className="bg-forest py-16 text-center text-cream"><div className="wrap"><h1 className="text-5xl">Let’s Connect</h1><p className="mt-4">Interested in {NAME}? Get in touch with our representative for project details and site visits.</p></div></section>
<section className="wrap py-14">
<aside className="mx-auto max-w-xl rounded-2xl border-t-8 border-gold bg-white p-7 shadow-xl"><p>Contact Person</p><h2 className="text-forest">Harish</h2><p className="mt-2 text-xl font-bold">{PHONE}</p>
<div className="my-6 flex flex-wrap gap-3"><a href={TEL} className="btn bg-forest text-cream"><Phone size={18}/>Call Now</a><a href={WA} target="_blank" rel="noreferrer" className="btn gold"><MessageCircle size={18}/>WhatsApp Us</a></div>
<p><b>Project:</b> {NAME}</p><p><b>Location:</b> {ADDRESS}</p></aside>
</section></>;
}
