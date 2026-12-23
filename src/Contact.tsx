import {FormEvent,useEffect,useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {Phone,MessageCircle} from 'lucide-react';
import {NAME,ADDRESS,PHONE,TEL,WA,PLOTS} from './data';
export default function Contact(){
const [q]=useSearchParams();const [err,setErr]=useState<Record<string,string>>({});const [link,setLink]=useState('');
useEffect(()=>{document.title=`Contact Us | ${NAME}`;const m=document.querySelector('meta[name=description]')!;const old=m.getAttribute('content')!;m.setAttribute('content',`Contact Harish on ${PHONE} for ${NAME} project details and site visits.`);return()=>m.setAttribute('content',old)},[]);
function send(e:FormEvent<HTMLFormElement>){e.preventDefault();
const v=Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>;const x:Record<string,string>={};
const mobile=v.mobile.replace(/[\s-]/g,'').replace(/^(\+91|91(?=\d{10}$)|0)/,'');
if(v.name.trim().length<2)x.name='Enter your full name.';
if(!/^[6-9]\d{9}$/.test(mobile))x.mobile='Enter a 10-digit mobile number.';
if(v.email&&!/^\S+@\S+\.\S+$/.test(v.email))x.email='Check the email address.';
if(!v.plot)x.plot='Choose a plot size.';
if(!v.message.trim())x.message='Write a short message.';
setErr(x);if(Object.keys(x).length)return;
const text=`Hello Harish, I am interested in ${NAME}.\nName: ${v.name}\nMobile: ${mobile}${v.email?`\nEmail: ${v.email}`:''}\nPlot size: ${v.plot} Sq. Yards\nMessage: ${v.message}`;
const url=`${WA}?text=${encodeURIComponent(text)}`;setLink(url);window.open(url,'_blank','noopener');}
const F=(name:string,label:string,el:JSX.Element)=><label className="block font-bold">{label}{el}{err[name]&&<span role="alert" className="text-sm text-red-700">{err[name]}</span>}</label>;
const a=(n:string)=>({name:n,className:'field font-normal','aria-invalid':!!err[n]});
return <>
<section className="bg-forest py-16 text-center text-cream"><div className="wrap"><h1 className="text-5xl">Let’s Connect</h1><p className="mt-4">Interested in {NAME}? Get in touch with our representative for project details and site visits.</p></div></section>
<section className="wrap grid items-start gap-8 py-14 md:grid-cols-5">
<aside className="rounded-2xl border-t-8 border-gold bg-white p-7 shadow-xl md:col-span-2"><p>Contact Person</p><h2 className="text-forest">Harish</h2><p className="mt-2 text-xl font-bold">{PHONE}</p>
<div className="my-6 flex flex-wrap gap-3"><a href={TEL} className="btn bg-forest text-cream"><Phone size={18}/>Call Now</a><a href={WA} target="_blank" rel="noreferrer" className="btn gold"><MessageCircle size={18}/>WhatsApp Us</a></div>
<p><b>Project:</b> {NAME}</p><p><b>Location:</b> {ADDRESS}</p></aside>
<form noValidate onSubmit={send} className="space-y-4 md:col-span-3">
{F('name','Full Name',<input {...a('name')} autoComplete="name"/>)}
{F('mobile','Mobile Number',<input {...a('mobile')} type="tel" autoComplete="tel"/>)}
{F('email','Email Address (optional)',<input {...a('email')} type="email" autoComplete="email"/>)}
{F('plot','Interested Plot Size',<select {...a('plot')} defaultValue={q.get('plot')??''}><option value="">Select a size</option>{PLOTS.map(p=><option key={p.yd} value={p.yd}>{p.yd} Sq. Yards</option>)}</select>)}
{F('message','Message',<textarea {...a('message')} rows={4}/>)}
<button className="btn gold w-full">Send Enquiry</button>
<p className="text-sm">This opens WhatsApp with your message. Press send there to deliver it.</p>
{link&&<a href={link} target="_blank" rel="noreferrer" className="underline">WhatsApp didn’t open? Open it here.</a>}</form></section></>}
