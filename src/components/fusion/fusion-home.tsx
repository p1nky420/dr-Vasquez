"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, LockKeyhole } from "lucide-react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { AcademicCredentials } from "@/components/academic-credentials";
import { PanoramicHero } from "@/components/panoramic-hero";
import { heroPhotos } from "@/lib/hero-photos";
import { ConsultationActions } from "@/components/consultation-actions";
import { books } from "@/lib/publications";
import { press } from "@/lib/press";
import { heritage } from "@/lib/patrimonio";
import { socialLinks } from "@/lib/site";
import { faqs } from "@/lib/home-content";
import { MethodChess } from "./method-chess";
import "./fusion.css";
import "./signature.css";

const practices = [
  { title: "Administración pública", label: "La responsabilidad no se presume por el cargo.", text: "Peculado, cohecho, concusión y enriquecimiento ilícito. Defensa de funcionarios, exfuncionarios y contratistas. Representación de instituciones, previa revisión de conflictos de interés.", href: "/areas-de-practica/delitos-administracion-publica", image: "/estudio/preparacion-expediente.webp", tags: "Peculado · Cohecho · Concusión" },
  { title: "Penal económico", label: "La prueba contable exige lectura jurídica.", text: "Defensa técnica en investigaciones que comprometen decisiones empresariales, prueba documental, operaciones mercantiles y patrimonio.", href: "/derecho-penal-economico", image: "/estudio/laptop-quito.webp", tags: "Empresa · Patrimonio · Prueba" },
  { title: "Delitos financieros", label: "Toda operación se valora en su contexto.", text: "Análisis de origen de fondos, trazabilidad patrimonial y prueba financiera en investigaciones por lavado de activos.", href: "/areas-de-practica/lavado-de-activos", image: "/estudio/firmando.webp", tags: "Origen de fondos · Pericias" },
  { title: "Garantías y litigio", label: "Los límites del poder punitivo también son defensa.", text: "Debido proceso, garantías jurisdiccionales, audiencias y medios de impugnación. Segunda opinión técnica en asuntos penales de alta complejidad.", href: "/areas-de-practica/litigio-penal-estrategico", image: "/estudio/mesa-litigio.webp", tags: "Libertad · Debido proceso · Recursos" },
];
const featured = faqs.filter(f => ["¿Qué debo hacer si recibo una notificación de Fiscalía?", "¿El Dr. Fausto Vásquez Cevallos atiende personalmente?", "¿La información del cliente es confidencial?", "¿Atienden casos de funcionarios públicos?"].includes(f.question));
const ease = [0.22, 1, 0.36, 1] as const;

function Hero() {
  return (
    <PanoramicHero photo={heroPhotos.home} variant="home" titleId="sv-title">
      <p className="sv-kicker">Quito, Ecuador · Ejercicio desde 2000</p>
      <h1 id="sv-title">Fausto <span>Vásquez Cevallos<span className="fv-cover__point">.</span></span></h1>
      <p className="fv-cover__line">El arte de <em>anticiparse.</em></p>
      <p className="fv-cover__lead">Defensa penal en Quito. Delitos contra la administración pública y derecho penal económico.</p>
      <Link className="fv-cover__action" href="#consulta-form">
        Solicitar evaluación privada <ArrowUpRight size={19} aria-hidden="true" />
      </Link>
    </PanoramicHero>
  );
}

function AuthorityBand() {
  const facts = [
    { value: <><em>Desde</em> 2000</>, key: "ejercicio", label: "Ejercicio penal" },
    { value: <>{books.length} <em>obras</em></>, key: "obras", label: "Jurídicas publicadas" },
    { value: <>3 <em>universidades</em></>, key: "docencia", label: "Docencia y dirección de tesis" },
  ];
  const backdrop = heritage.garciaMoreno;
  return <section className="fv-authority" aria-label="Trayectoria verificable">
    <Image className="fv-authority__backdrop" src={backdrop.src} alt="" fill sizes="70vw" />
    <ul className="fv-authority__facts">{facts.map(fact => <li key={fact.key}><strong>{fact.value}</strong><span>{fact.label}</span></li>)}</ul>
    <div className="fv-authority__press">
      <p className="sv-kicker">Consultado por</p>
      <ul>{press.map(item => <li key={item.url}><a href={item.url} target="_blank" rel="noreferrer" title={item.title} aria-label={`${item.outlet}: ${item.title} (${item.dateLabel})`}><span>{item.outlet}</span><small>{item.dateLabel}</small></a></li>)}</ul>
    </div>
    <p className="fv-authority__social">Divulgación jurídica en {socialLinks.map((link, index) => <span key={link.href}>{index > 0 && " · "}<a href={link.href} target="_blank" rel="noreferrer">{link.label}</a></span>)}</p>
    <p className="fv-authority__credit">{backdrop.place} · <a href={backdrop.source} target="_blank" rel="noreferrer">{backdrop.author}</a>, <a href={backdrop.licenseUrl} target="_blank" rel="noreferrer">{backdrop.license}</a></p>
  </section>;
}

function PracticeExplorer() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const p = practices[active];
  return <section id="especialidades" className="sv-practice">
    <div className="sv-section-heading"><p className="sv-kicker">Especialidades</p><h2>Ámbitos de <em>defensa.</em></h2><p>Libertad. Patrimonio. Reputación.<br />Cada asunto exige un análisis jurídico propio.</p></div>
    <div className="sv-explorer"><div className="sv-explorer__tabs" role="tablist" aria-label="Especialidades">{practices.map((item,index) => <button key={item.title} type="button" role="tab" id={`practice-tab-${index}`} aria-selected={active===index} aria-controls={`practice-panel-${index}`} tabIndex={active===index ? 0 : -1} onClick={()=>setActive(index)} onKeyDown={e=>{if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?practices.length-1:(index+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)+practices.length)%practices.length;setActive(n);document.getElementById(`practice-tab-${n}`)?.focus();}}}><span>{item.title}</span><ArrowUpRight size={24}/></button>)}</div>
    <div className="sv-explorer__visual"><AnimatePresence mode="wait"><motion.div key={p.title} role="tabpanel" id={`practice-panel-${active}`} aria-labelledby={`practice-tab-${active}`} className="sv-practice-panel" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .2, ease }}><Image src={p.image} alt="Detalle del trabajo y despacho del Dr. Fausto Vásquez Cevallos" width={960} height={1280} sizes="(max-width:760px) 88vw, 32vw"/><div className="sv-practice-panel__body"><p className="sv-kicker">{p.tags}</p><h3>{p.label}</h3><p>{p.text}</p><Link href={p.href} className="sv-link">Explorar esta especialidad <ArrowUpRight size={20}/></Link></div></motion.div></AnimatePresence></div></div>
    <Link href="/areas-de-practica" className="sv-all-practices">Todas las áreas de práctica <ArrowRight size={18}/></Link>
  </section>;
}

function CityBand() {
  const photo = heritage.panorama;
  return <section className="fv-city" aria-labelledby="ciudad-titulo">
    <Image src={photo.src} alt="Centro Histórico de Quito visto desde El Panecillo, con la Basílica del Voto Nacional al fondo" fill sizes="100vw" />
    <div className="fv-city__copy">
      <p className="sv-kicker">Quito · Ecuador</p>
      <h2 id="ciudad-titulo">En el corazón de Quito, <em>desde 2000.</em></h2>
    </div>
    <p className="fv-city__credit">{photo.place} · <a href={photo.source} target="_blank" rel="noreferrer">{photo.author}</a>, <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a></p>
  </section>;
}

function JuristPortrait() {
  const [selected, setSelected] = useState("litigio");
  const views = [
    {id:"litigio", name:"El litigante", title:"La práctica afina el criterio.", text:"Ejercicio profesional desde el año 2000. Estudio del expediente, valoración de la prueba y diseño de la estrategia defensiva en asuntos penales de alta complejidad.", href:"/firma", link:"Conocer su trayectoria"},
    {id:"docencia", name:"El profesor", title:"Enseñar también es profundizar.", text:"La docencia en derecho penal complementa el ejercicio profesional: examinar los fundamentos dogmáticos, contrastar los argumentos y transmitir el conocimiento jurídico.", href:"/academia", link:"Explorar la actividad académica"},
    {id:"obra", name:"El autor", title:"El pensamiento jurídico queda por escrito.", text:"Obras dedicadas al derecho penal, la prueba documental y el proceso. Una obra que prolonga el diálogo entre la dogmática y la práctica forense.", href:"/publicaciones", link:"Consultar publicaciones"},
  ];
  const current = views.find(view=>view.id===selected)!;
  return <section id="jurista" className="sv-jurist sv-jurist--curated"><figure className="sv-jurist__frame"><Image src="/estudio/fausto-trayectoria.webp" alt="Fausto Vásquez Cevallos sentado junto a los diplomas de su despacho" fill sizes="(max-width:760px) 100vw, 48vw"/><figcaption><span>Fausto Vásquez Cevallos</span><small>Jurista penalista · Quito</small></figcaption></figure><div className="sv-jurist__body"><p className="sv-kicker">El criterio tiene autor</p><h2>Litigante, profesor<br /><em>y autor.</em></h2><div className="sv-jurist__tabs" aria-label="Perspectivas del jurista">{views.map(view=><button type="button" key={view.id} aria-pressed={selected===view.id} onClick={()=>setSelected(view.id)}>{view.name}</button>)}</div><div className="sv-jurist__perspective" aria-live="polite"><h3>{current.title}</h3><p>{current.text}</p><Link className="sv-link" href={current.href}>{current.link}<ArrowUpRight size={18}/></Link></div><div className="sv-books"><p className="sv-kicker">Obra jurídica</p>{books.map(book=><Link href={`/publicaciones#${book.id}`} key={book.id}><span>{book.title}</span><ArrowUpRight size={18}/></Link>)}</div></div></section>;
}

export function FusionHome() {
  return <div className="sv"><Hero/><AuthorityBand/><AcademicCredentials showAcademicLink/><PracticeExplorer/>
    <MethodChess/>
    <CityBand/>
    <JuristPortrait/>
    <section id="consulta-rapida" className="sv-contact" aria-labelledby="sv-contact-title">
      <div className="sv-contact__intro">
        <p className="sv-kicker"><LockKeyhole size={13} aria-hidden="true" /> Admisión confidencial</p>
        <h2 id="sv-contact-title">Evaluación <em>privada.</em></h2>
        <p>Revisamos disponibilidad y posibles conflictos de interés antes de coordinar una reunión privada.</p>
      </div>
      <div className="fv-contact-card" id="consulta-form">
        <p className="sv-kicker">Quito · Con cita previa</p>
        <h3>Coordine su consulta.</h3>
        <p>Atención de 9:30 a 19:00. Comparta solo sus datos de contacto en el primer mensaje.</p>
        <ConsultationActions source="home-signature" message="Estimado Dr. Fausto Vásquez Cevallos: deseo coordinar una evaluación privada." />
      </div>
    </section>
    <section className="sv-faq" id="faq"><p className="sv-kicker">Orientación preliminar</p><div>{featured.map(faq=><details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></section>
    <section className="sv-close" id="perspectiva"><div className="sv-close__copy"><p className="sv-kicker">Fausto Vásquez Cevallos · Estudio Jurídico</p><p>El arte de<br /><em>anticiparse.</em></p><Link className="sv-link" href="#consulta-form">Solicitar evaluación privada <ArrowUpRight size={20}/></Link></div><figure className="sv-close__portrait"><Image src="/estudio/ventana-quito.webp" alt="El Dr. Fausto Vásquez Cevallos junto al ventanal del despacho, con el rostro y la ciudad de Quito a la vista" fill sizes="(max-width:760px) 88vw, 40vw"/></figure></section>
  </div>;
}
