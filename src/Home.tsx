import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ShieldCheck,Trees,Route,Leaf,Users,ArrowLeftRight,MapPin,X} from 'lucide-react';
import {NAME,ADDRESS,PRICE,PLOTS} from './data';
const about=[['Premium Gated Community','entrance'],['Green & Peaceful Surroundings','deer'],['Modern Infrastructure','road']];
const features=[[ShieldCheck,'Gated Community'],[Trees,'Society and Playground'],[Route,'Wide Internal Roads'],[Leaf,'Green Surroundings'],[Users,'Community Facilities'],[ArrowLeftRight,'Two-Way Access']] as const;
const places=[['Warangal Highway','About 500 m'],['Uppal Metro','About 5 km'],['Ghatkesar Exit 9','Nearby'],['Nandanavanam Deer Society','Next door'],['International schools and colleges','Nearby'],['Community entrances','Two']];
const gallery=[['Gated community entrance','entrance'],['Internal roads','road'],['Landscaped gardens','garden'],['Green surroundings','deer'],['Society and playground',''],['Community infrastructure','']];
export default function Home(){
const [pic,setPic]=useState<string[]|null>(null);const dlg=useRef<HTMLDialogElement>(null);
useEffect(()=>{document.title=`${NAME} | Gated Community Plots in Korremula`},[]);
useEffect(()=>{if(pic)dlg.current?.showModal()},[pic]);
return <>
<section id="home" className="relative flex min-h-[88vh] items-center bg-forest text-cream">
<img src="/img/hero.jpg" alt="Artist’s impression of the community entrance" className="absolute inset-0 h-full w-full object-cover"/>
<div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/85 to-forest/20"/>
<div className="wrap relative w-full py-16"><div className="max-w-xl">
<h1 className="text-5xl leading-tight md:text-7xl">{NAME}</h1><p className="mt-3 font-serif text-2xl text-gold">Live Green. Live Premium.</p>
<p className="mt-5 text-lg">Discover premium gated community plots in the peaceful green surroundings of {ADDRESS}.</p>
<dl className="my-7 border-l-4 border-gold pl-4"><dt className="font-bold">Premium Gated Community Plots</dt><dd>120, 160 and 202 Sq. Yards</dd><dd className="font-serif text-3xl text-gold">₹1.10 Cr to ₹3 Cr</dd><dd>{ADDRESS}</dd></dl>
<div className="flex flex-wrap gap-3"><Link to="/#about" className="btn gold">Explore Project</Link><Link to="/contact" className="btn line">Contact Us</Link></div></div></div></section>

<section id="about" className="wrap py-20"><h2 className="text-forest">A Better Way to Live</h2>
<p className="mt-4 max-w-2xl leading-8">Welcome to {NAME}, a premium gated community designed for peaceful living, greenery and convenient connectivity. Discover thoughtfully planned residential plots in a nature-inspired environment.</p>
<div className="mt-10 grid gap-6 md:grid-cols-3">{about.map(([t,i])=><figure key={t} className="overflow-hidden rounded-t-[8rem] rounded-b-xl bg-white shadow-lg"><img loading="lazy" src={`/img/${i}.jpg`} alt={t} className="h-72 w-full object-cover"/><figcaption className="p-5 text-center font-serif text-xl">{t}</figcaption></figure>)}</div></section>

<section id="plots" className="bg-forest py-20 text-cream"><div className="wrap"><h2>Choose Your Perfect Plot</h2><p className="mt-3">Plot shapes are drawn to the same scale. Overall indicative price range: <b className="text-gold">{PRICE}</b></p>
<div className="mt-10 grid gap-6 md:grid-cols-3">{PLOTS.map(p=><article key={p.yd} className="flex flex-col rounded-2xl bg-cream p-6 text-center text-ink">
<div className="flex h-80 items-end justify-center"><div style={{width:p.w*4,height:p.d*4}} role="img" aria-label={`${p.w} by ${p.d} feet plot`} className="flex flex-col items-center justify-between border-2 border-dashed border-leaf bg-leaf/15 py-2 text-sm font-bold"><span>{p.w} ft</span><span className="-rotate-90">{p.d} ft</span><span/></div></div>
<h3 className="mt-5 text-3xl text-forest">{p.yd} Sq. Yards</h3><p>{p.w} ft × {p.d} ft, {p.ft} Sq. Ft.</p><Link to={`/contact?plot=${p.yd}`} className="btn gold mt-5">Enquire about {p.yd}</Link></article>)}</div></div></section>

<section className="wrap py-20"><h2 className="text-forest">Project Highlights</h2><ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-forest/15 sm:grid-cols-2 lg:grid-cols-3">
{features.map(([I,t])=><li key={t} className="flex items-center gap-4 bg-cream p-7"><I size={34} className="text-leaf"/><h3 className="text-xl">{t}</h3></li>)}</ul></section>

<section id="location" className="bg-[#e9eedc] py-20"><div className="wrap grid gap-10 md:grid-cols-2"><div><h2 className="text-forest">Connected to Everything That Matters</h2><p className="mt-4 flex gap-2"><MapPin className="text-leaf"/>{ADDRESS}</p>
<dl className="mt-6">{places.map(([a,b])=><div key={a} className="flex justify-between gap-4 border-b border-forest/20 py-3"><dt>{a}</dt><dd className="text-right font-bold text-leaf">{b}</dd></div>)}</dl></div>
<div><iframe title="Map of Korremula area" loading="lazy" src="https://maps.google.com/maps?q=Korremula,Ghatkesar,Hyderabad&z=13&output=embed" className="h-96 w-full rounded-2xl border-0"/><p className="mt-2 text-sm">The map shows the Korremula area, not the exact site. Ask us for the site pin.</p></div></div></section>

<section id="gallery" className="wrap py-20"><h2 className="text-forest">Gallery</h2><p className="mt-2 text-sm">Artist’s impressions.</p><div className="mt-8 grid auto-rows-[14rem] gap-4 sm:grid-cols-2 lg:grid-cols-3">
{gallery.map(([t,i])=>i?<button key={t} onClick={()=>setPic([t,i])} className="relative overflow-hidden rounded-xl"><img loading="lazy" src={`/img/${i}.jpg`} alt={t} className="h-full w-full object-cover transition duration-500 hover:scale-105"/><span className="absolute bottom-0 left-0 rounded-tr-xl bg-forest px-4 py-2 text-cream">{t}</span></button>
:<div key={t} className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-leaf/50"><h3 className="text-xl">{t}</h3><p className="text-sm">Photo coming soon</p></div>)}</div>
<dialog ref={dlg} onClose={()=>setPic(null)} onClick={()=>dlg.current?.close()} className="max-w-4xl bg-forest p-3 text-cream backdrop:bg-black/80">{pic&&<><button aria-label="Close" className="ml-auto block p-1"><X/></button><img src={`/img/${pic[1]}.jpg`} alt={pic[0]} className="max-h-[75vh] w-[56rem] object-contain"/><p className="pt-2 text-center">{pic[0]}</p></>}</dialog></section>

<section className="bg-gold py-20 text-center text-forest"><div className="wrap"><h2>Your Dream Plot Awaits!</h2><p className="mx-auto mt-4 max-w-xl">Take the first step towards a greener and better future. Contact our representative today to know more about {NAME}.</p><Link to="/contact" className="btn mt-7 bg-forest text-cream">Contact Us Today</Link></div></section></>}
