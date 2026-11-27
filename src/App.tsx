import React, { useEffect, useRef, useState } from "react";
import { Zap, Smartphone, Palette, MessageCircle, MapPin, PenLine, ShoppingBag, User, CalendarCheck, RefreshCw, Check, ArrowRight, ArrowUpRight, Star, Sparkles, Monitor, Search, Clock, ShieldCheck, MousePointerClick, Heart, Scissors, Camera, UtensilsCrossed, Menu, X, Send, Instagram, Mail, ChevronDown, Scale, RotateCcw, Code2, Eye, Plus, Minus, Trash2, ShoppingCart, Leaf, SprayCan, Home, Building2, Flame } from "lucide-react";
import logoUrl from "./assets/5525f5276f812632-img-u7531789518483401510-2.jpg";
import AbogadoDemo from "./AbogadoDemo";

type Lead = { nombre:string; email:string; tipo:string; necesidad:string; mensaje:string };

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim() || "";
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL?.trim() || "";
const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");
const INSTAGRAM_URL = import.meta.env.VITE_INSTAGRAM_URL?.trim() || "https://www.instagram.com/nexusweboficial/";

type SendResult = "email" | "draft";

function buildBody(form: Lead, plan: string){
  return [
    `Nombre: ${form.nombre}`,
    `Email: ${form.email}`,
    `Tipo de negocio: ${form.tipo}`,
    `Necesidad: ${plan || form.necesidad}`,
    "",
    "Mensaje:",
    form.mensaje,
  ].join("\n");
}

async function sendLead(form: Lead, plan: string): Promise<SendResult>{
  const asunto = `Solicitud de presupuesto — ${form.tipo}`;
  const cuerpo = buildBody(form, plan);

  if (WHATSAPP_NUMBER) {
    const texto = `Hola NEXUS, quiero pedir un presupuesto.\n\n${cuerpo}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
  }

  if (FORM_ENDPOINT) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 6000);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: form.nombre,
          email: form.email,
          tipo: form.tipo,
          necesidad: plan || form.necesidad,
          mensaje: form.mensaje,
          _subject: asunto,
        }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      return "email";
    } catch {
      if (!CONTACT_EMAIL) throw new Error("No pudimos enviar el email y no hay un correo de respaldo configurado.");
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  if (CONTACT_EMAIL) {
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    return "draft";
  }

  throw new Error("Configurá VITE_FORM_ENDPOINT o VITE_CONTACT_EMAIL para recibir las solicitudes.");
}

function Reveal({children, className=""}:{children:React.ReactNode; className?:string}){
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el = ref.current; if(!el) return;
    const obs = new IntersectionObserver(([e])=>{ if(e.isIntersecting){ el.classList.add("is-visible"); obs.disconnect(); } },{threshold:.12});
    obs.observe(el); return ()=>obs.disconnect();
  },[]);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

const servicios = [
  { icon: MousePointerClick, title:"Landing Page que vende", desc:"Ideal para promocionar un producto o servicio y convertir visitas en consultas.", price:"Desde $ — precio a definir", tag:"La más pedida", items:["Diseño a medida","Textos pensados para vender","Botón de WhatsApp","Formulario de contacto"] },
  { icon: Monitor, title:"Página Web para Negocios", desc:"Para peluquería, fotógrafo, local, profesional o emprendimiento que necesita presencia seria.", price:"Desde $ — precio a definir", tag:"Para negocios", items:["Secciones: servicios, trabajos, opiniones","Google Maps y contacto","Diseño responsive","Textos y fotos organizados"] },
  { icon: ShoppingBag, title:"Tienda Online / Catálogo", desc:"Mostrá tus productos con orden, precios y un camino simple para comprar o consultar.", price:"Desde $ — precio a definir", tag:"Ventas", items:["Catálogo con productos","Botón de compra / consulta","Filtros y categorías","Fácil de actualizar"] },
  { icon: User, title:"Portfolio / Marca Personal", desc:"Que tu trabajo hable por vos. Una página que transmite tu estilo y tu nivel profesional.", price:"Desde $ — precio a definir", tag:"Marca personal", items:["Galería de trabajos","Sobre vos / tu historia","Contacto directo","Estilo 100% tuyo"] },
  { icon: CalendarCheck, title:"Página para Turnos y Reservas", desc:"Que tus clientes reserven sin vueltas, desde el celular, en cualquier horario.", price:"Desde $ — precio a definir", tag:"Reservas", items:["Botón de reserva / WhatsApp","Horarios y servicios claros","Recordatorio de turno","Calendario simple"] },
  { icon: RefreshCw, title:"Rediseño de página existente", desc:"Tu página actual puede vender más. La modernizamos sin perder lo que ya funciona.", price:"Desde $ — precio a definir", tag:"Mejora", items:["Diagnóstico de lo actual","Nuevo diseño moderno","Mejora de velocidad","Textos más claros"] },
];

const planes = [
  { name:"Landing Esencial", desc:"Para lanzar una oferta y empezar a vender ya.", price:"Ideal para empezar", features:["1 página completa","Diseño a medida","Botón de WhatsApp","Formulario de contacto","Adaptable a celular","Entrega rápida"], featured:false, cta:"Quiero la Landing" },
  { name:"Web Completa", desc:"Tu negocio con presencia profesional en internet.", price:"La más elegida", features:["Hasta 5 secciones","Diseño a medida","Google Maps + redes","Galería y testimonios","Textos pensados para vender","Soporte inicial"], featured:true, cta:"Quiero la Web Completa" },
  { name:"Web + Tienda", desc:"Para vender productos sin depender solo de redes.", price:"Para vender más", features:["Todo lo de Web Completa","Catálogo / tienda","Filtros y productos","Botón de compra","Panel simple de actualizar","Acompañamiento inicial"], featured:false, cta:"Quiero Web + Tienda" },
];

type CodeTab = "html" | "css" | "js";
const CODE_SAMPLES: Record<CodeTab, string> = {
  html: `<!-- Hero de ejemplo -->
<section class="hero">
  <span class="etiqueta">Páginas que venden</span>
  <h1>Tu negocio merece vender más</h1>
  <p>Una página rápida y clara para convertir visitas en clientes.</p>
  <button class="btn" onclick="empezar()">Quiero mi página</button>
</section>`,
  css: `/* Estilos del hero */
.hero {
  background: linear-gradient(90deg, #0080FF, #7C3AED);
  color: #ffffff;
  padding: 48px 32px;
  border-radius: 24px;
  text-align: center;
}
.btn {
  background: #ffffff;
  color: #1e1b4b;
  padding: 12px 24px;
  border-radius: 999px;
  font-weight: 800;
}`,
  js: `// Botón del hero
const boton = document.querySelector(".btn");

function empezar() {
  boton.textContent = "¡Vamos! Te escribo ahora";
  boton.style.transform = "scale(1.05)";
}

boton.addEventListener("click", empezar);`,
};

function highlightHtml(code: string) {
  const out: React.ReactNode[] = [];
  let k = 0;
  code.split(/(<[^>]*>)/g).forEach((part, pi) => {
    if (!part) return;
    if (part.startsWith("<!--")) { out.push(<span key={`${pi}-${k++}`} className="text-[#8b949e] italic">{part}</span>); return; }
    if (part.startsWith("<")) {
      const m = part.match(/^(<\/?)([A-Za-z][\w-]*)((?:[^"']|"[^"]*"|'[^']*')*)(>)$/);
      if (!m) { out.push(<span key={`${pi}-${k++}`} className="text-white/90">{part}</span>); return; }
      out.push(<span key={`${pi}-${k++}`} className="text-white/70">{m[1]}</span>);
      out.push(<span key={`${pi}-${k++}`} className="text-[#4aa8ff] font-semibold">{m[2]}</span>);
      const rest = m[3];
      const attrRe = /(\s+)([A-Za-z_:][\w:.-]*)(=)?("(?:[^"]*)"|'(?:[^']*)')?/g;
      let last = 0; let am: RegExpExecArray | null; let ak = 0;
      while ((am = attrRe.exec(rest)) !== null) {
        if (am.index > last) out.push(<span key={`${pi}-r${ak++}`} className="text-white/70">{rest.slice(last, am.index)}</span>);
        out.push(<span key={`${pi}-s${ak++}`} className="text-white/70">{am[1]}</span>);
        out.push(<span key={`${pi}-a${ak++}`} className="text-[#7dd3fc]">{am[2]}</span>);
        if (am[3]) out.push(<span key={`${pi}-e${ak++}`} className="text-white/70">{am[3]}</span>);
        if (am[4]) out.push(<span key={`${pi}-v${ak++}`} className="text-[#fbbf24]">{am[4]}</span>);
        last = am.index + am[0].length;
      }
      if (last < rest.length) out.push(<span key={`${pi}-tail`} className="text-white/70">{rest.slice(last)}</span>);
      out.push(<span key={`${pi}-close`} className="text-white/70">{m[4]}</span>);
      return;
    }
    out.push(<span key={`${pi}-t`} className="text-[#e6edf3]">{part}</span>);
  });
  return out;
}

function highlightCss(code: string) {
  const out: React.ReactNode[] = [];
  code.split("\n").forEach((line, li) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("/*")) {
      out.push(<span key={li} className="text-[#8b949e] italic">{line}</span>);
    } else if (line.includes("{")) {
      const idx = line.indexOf("{");
      out.push(<span key={`${li}-s`} className="text-[#4aa8ff] font-semibold">{line.slice(0, idx)}</span>);
      out.push(<span key={`${li}-b`} className="text-white/80">{line.slice(idx)}</span>);
    } else if (line.includes(":")) {
      const idx = line.indexOf(":");
      out.push(<span key={`${li}-p`} className="text-[#7dd3fc]">{line.slice(0, idx)}</span>);
      out.push(<span key={`${li}-c`} className="text-white/80">:</span>);
      line.slice(idx + 1).split(/("(?:[^"]*)"|'(?:[^']*)'|#[0-9a-fA-F]{3,8}|\b\d+(?:\.\d+)?(?:px|%|rem|em)?\b)/g).forEach((p, pi) => {
        if (!p) return;
        let cls = "text-[#e6edf3]";
        if (p.startsWith('"') || p.startsWith("'")) cls = "text-[#fbbf24]";
        else if (p.startsWith("#")) cls = "text-[#a7f3d0]";
        else if (/^\d/.test(p)) cls = "text-[#a7f3d0]";
        out.push(<span key={`${li}-v${pi}`} className={cls}>{p}</span>);
      });
    } else {
      out.push(<span key={li} className="text-[#e6edf3]">{line}</span>);
    }
    if (li < code.split("\n").length - 1) out.push("\n");
  });
  return out;
}

function highlightJs(code: string) {
  const out: React.ReactNode[] = [];
  const re = /(\/\/.*|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b(?:const|let|var|function|return|document|addEventListener|querySelector|if|else|for|new)\b)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][\w]*)(?=\s*\()/g;
  let last = 0; let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(code)) !== null) {
    if (m.index > last) out.push(<span key={k++} className="text-[#e6edf3]">{code.slice(last, m.index)}</span>);
    let cls = "text-[#e6edf3]";
    if (m[1]) cls = "text-[#8b949e] italic";
    else if (m[2]) cls = "text-[#fbbf24]";
    else if (m[3]) cls = "text-[#c792ea] font-semibold";
    else if (m[4]) cls = "text-[#a7f3d0]";
    else if (m[5]) cls = "text-[#7dd3fc]";
    out.push(<span key={k++} className={cls}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push(<span key={k++} className="text-[#e6edf3]">{code.slice(last)}</span>);
  return out;
}

/* ---------- Modal tipo navegador reutilizable ---------- */
function DemoModal({ url, onClose, children }: { url: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[90] overflow-y-auto bg-black/80 backdrop-blur-sm pt-[max(1rem,var(--safe-area-inset-top))] pb-6" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Vista previa de ${url}`}>
      <div className="min-h-full flex items-start justify-center px-3 sm:px-6">
        <div className="w-full max-w-5xl overflow-hidden rounded-[22px] bg-white text-stone-900 shadow-2xl" onClick={(e) => e.stopPropagation()}>
          <div className="flex flex-wrap items-center gap-3 border-b border-stone-200 bg-[#f1f5f9] px-4 py-3">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-full bg-white px-4 py-1.5 text-center text-[13px] font-semibold text-stone-600 ring-1 ring-stone-200">{url}</span>
            <button type="button" onClick={onClose} className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-4 py-2 text-[13px] font-bold text-white hover:bg-stone-700">Cerrar ✕</button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ---------- DEMO 1: EL CORTE ---------- */
function ElCorteDemo({ prefix = "elcorte" }: { prefix?: string }) {
  const [nombre, setNombre] = useState("");
  const [servicio, setServicio] = useState("Corte clásico — $8.000 / 30 min");
  const [dia, setDia] = useState("");
  const [enviado, setEnviado] = useState(false);
  const irTurno = () => { document.getElementById(`${prefix}-turno`)?.scrollIntoView({ behavior: "smooth" }); };
  const reservar = (s: string) => { setServicio(s); irTurno(); };
  const serviciosElCorte = [
    { nombre: "Corte clásico", precio: "$8.000", duracion: "30 min", detalle: "Corte a máquina o tijera, lavado y peinado final.", destacado: false },
    { nombre: "Corte + Barba", precio: "$12.000", duracion: "45 min", detalle: "Corte completo + perfilado de barba con toalla caliente.", destacado: true },
    { nombre: "Barba premium", precio: "$6.000", duracion: "30 min", detalle: "Perfilado, afeitado y aceites para una barba prolija.", destacado: false },
    { nombre: "Corte infantil", precio: "$6.500", duracion: "30 min", detalle: "Corte cómodo y con paciencia para los más chicos.", destacado: false },
  ];
  return (
    <div className="bg-[#0b0b0c] text-white">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111111] px-5 py-4 shadow-sm sm:px-8">
        <span className="text-lg font-extrabold tracking-[.18em]">EL <span className="text-[#d4af37]">CORTE</span> <span className="text-[#d4af37]">✂</span></span>
        <span className="hidden gap-5 text-[13px] font-bold text-white/70 sm:flex"><span>Servicios</span><span>Opiniones</span><span>Turnos</span></span>
        <button type="button" onClick={irTurno} className="rounded-full bg-[#d4af37] px-4 py-2 text-[13px] font-extrabold text-black">Sacar turno</button>
      </div>

      <section className="px-5 py-10 text-center sm:px-8 sm:py-14">
        <span className="rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 px-4 py-1.5 text-[12px] font-bold tracking-widest text-[#d4af37]">BARBERÍA &amp; PELUQUERÍA</span>
        <h2 className="mx-auto mt-5 max-w-xl text-[clamp(1.9rem,6vw,3.2rem)] font-extrabold leading-[1.05]">Cortes que hablan <span className="text-[#d4af37]">por vos.</span></h2>
        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-white/70">Turnos en menos de 1 minuto con confirmación por WhatsApp. Elegí tu servicio, tu horario y listo.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={irTurno} className="inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg">Pedir por WhatsApp</button>
          <button type="button" onClick={irTurno} className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold">Sacar turno</button>
        </div>
        <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-2 text-center sm:gap-3">
          {[["4.9 ★","Reseñas de clientes"],["< 1 min","Para sacar tu turno"],["100%","Confirmación por WhatsApp"]].map(([a, b]) => (
            <div key={a} className="rounded-2xl bg-white/[.06] p-3 ring-1 ring-white/10 sm:p-4"><div className="font-extrabold text-sm text-[#d4af37] sm:text-base">{a}</div><div className="mt-1 text-[11px] leading-tight text-white/60 sm:text-xs">{b}</div></div>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-10 text-stone-900 sm:px-8">
        <p className="text-xs font-extrabold tracking-widest text-[#a07d1f]">SERVICIOS Y PRECIOS</p>
        <h3 className="mt-2 text-2xl font-extrabold">Elegí tu corte</h3>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {serviciosElCorte.map((s) => (
            <article key={s.nombre} className={`relative rounded-2xl border p-4 ${s.destacado ? "border-[#d4af37] bg-[#fff9e6] shadow-md" : "border-stone-200 bg-[#fafafa]"}`}>
              {s.destacado && <span className="absolute -top-2.5 right-4 rounded-full bg-[#d4af37] px-3 py-1 text-[11px] font-extrabold text-black">Más elegido</span>}
              <div className="flex items-start justify-between gap-2"><h4 className="font-extrabold">{s.nombre}</h4><span className="font-extrabold text-[#a07d1f]">{s.precio}</span></div>
              <p className="mt-1 text-[13px] leading-relaxed text-stone-600">{s.detalle}</p>
              <div className="mt-3 flex items-center justify-between"><span className="text-xs font-bold text-stone-500">⏱ {s.duracion}</span><button type="button" onClick={() => reservar(`${s.nombre} — ${s.precio} / ${s.duracion}`)} className="rounded-full bg-stone-900 px-3.5 py-2 text-[12px] font-bold text-white">Reservar</button></div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8">
        <p className="text-xs font-extrabold tracking-widest text-[#d4af37]">OPINIONES</p>
        <h3 className="mt-2 text-2xl font-extrabold">Clientes que ya pasaron por la silla</h3>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {["Saque turno en un minuto y me confirmaron por WhatsApp. El corte quedó impecable.", "Se nota el cuidado en cada detalle. Es mi barbería de siempre.", "Reservé desde el celular sin vueltas. El Corte + Barba es un golazo."].map((q, i) => (
            <figure key={i} className="rounded-2xl bg-white/[.06] p-4 ring-1 ring-white/10"><div className="text-[#d4af37]">★★★★★</div><blockquote className="mt-2 text-sm leading-relaxed">«{q}»</blockquote><figcaption className="mt-3 text-[13px] font-bold">Cliente {i + 1} · 4.9 ★</figcaption></figure>
          ))}
        </div>
      </section>

      <section id={`${prefix}-turno`} className="bg-[#d4af37] px-5 py-10 text-center text-black sm:px-8">
        <h3 className="text-2xl font-extrabold">Sacá tu turno</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-black/70">Dejá tus datos y te confirmamos por WhatsApp. Sin llamados, sin espera.</p>
        {enviado ? <p role="status" className="mx-auto mt-5 w-fit rounded-xl bg-black px-4 py-3 text-sm font-bold text-[#d4af37]">¡Pedido recibido! Te confirmamos tu turno por WhatsApp a la brevedad.</p> : (
          <form className="mx-auto mt-5 grid max-w-lg gap-3 text-left" onSubmit={(e) => { e.preventDefault(); if (nombre.trim() && dia) setEnviado(true); }}>
            <label className="block"><span className="text-sm font-bold">Tu nombre *</span><input required value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="¿Cómo te llamás?" className="mt-1 w-full rounded-xl border border-black/20 bg-white px-4 py-3 text-sm text-stone-900" /></label>
            <label className="block"><span className="text-sm font-bold">Servicio</span><select value={servicio} onChange={(e) => setServicio(e.target.value)} className="mt-1 w-full rounded-xl border border-black/20 bg-white px-4 py-3 text-sm text-stone-900"><option>Corte clásico — $8.000 / 30 min</option><option>Corte + Barba — $12.000 / 45 min</option><option>Barba premium — $6.000 / 30 min</option><option>Corte infantil — $6.500 / 30 min</option></select></label>
            <label className="block"><span className="text-sm font-bold">Día preferido *</span><input required type="date" value={dia} onChange={(e) => setDia(e.target.value)} className="mt-1 w-full rounded-xl border border-black/20 bg-white px-4 py-3 text-sm text-stone-900" /></label>
            <button type="submit" className="rounded-full bg-black px-6 py-3.5 text-sm font-extrabold text-white">Confirmar turno por WhatsApp</button>
          </form>
        )}
        <p className="mt-6 text-xs text-black/60">© El Corte · Barbería &amp; Peluquería — Demo creada con NEXUS</p>
      </section>
    </div>
  );
}

/* ---------- DEMO 2: ECO LIMPIO ---------- */
function EcoLimpioDemo() {
  const [nombre, setNombre] = useState("");
  const [necesidad, setNecesidad] = useState("Hogar y multiusos");
  const [enviado, setEnviado] = useState(false);
  const [pedido, setPedido] = useState<string[]>([]);
  const ir = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  const agregar = (p: string) => { setPedido((prev) => prev.includes(p) ? prev : [...prev, p]); };
  const categorias = [
    { icon: Home, nombre: "Hogar y multiusos", desc: "Para toda la casa, todos los días." },
    { icon: UtensilsCrossed, nombre: "Cocina y superficies", desc: "Grasa, mesadas y pisos impecables." },
    { icon: SprayCan, nombre: "Higiene y desinfección", desc: "Cuidado para tu familia y tu espacio." },
    { icon: Building2, nombre: "Institucional", desc: "Para oficinas, locales y consorcios." },
  ];
  const productos = [
    { nombre: "Detergente multiusos", cat: "Hogar y multiusos", desc: "Limpia, desengrasa y deja rico aroma.", badge: "Más vendido" },
    { nombre: "Desengrasante cocina", cat: "Cocina y superficies", desc: "Potente contra la grasa de todos los días.", badge: "" },
    { nombre: "Desinfectante", cat: "Higiene y desinfección", desc: "Higiene profunda para baños y superficies.", badge: "" },
  ];
  return (
    <div className="bg-[#f6fbf8] text-stone-900">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white px-5 py-4 shadow-sm sm:px-8">
        <span className="text-lg font-extrabold tracking-tight"><span className="text-[#0f9d6e]">ECO</span> LIMPIO <span className="text-[#0f9d6e]">✦</span></span>
        <span className="hidden gap-5 text-[13px] font-bold text-stone-600 sm:flex"><span>Categorías</span><span>Productos</span><span>Ofertas</span></span>
        <button type="button" onClick={() => ir("ecolimpio-pedido")} className="rounded-full bg-[#0f9d6e] px-4 py-2 text-[13px] font-bold text-white">Pedir por WhatsApp</button>
      </div>

      <section className="px-5 py-10 text-center sm:px-8 sm:py-14">
        <span className="rounded-full bg-[#d9f5e6] px-4 py-1.5 text-[12px] font-bold text-[#0f7a55]">TIENDA DE LIMPIEZA · HOGAR Y NEGOCIOS</span>
        <h2 className="mx-auto mt-5 max-w-xl text-[clamp(1.9rem,6vw,3.2rem)] font-extrabold leading-[1.05]">Todo limpio, <span className="text-[#0f9d6e]">sin vueltas.</span></h2>
        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-stone-600">Catálogo moderno para hogar y negocios, con pedidos y cotizaciones por WhatsApp.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => ir("ecolimpio-pedido")} className="inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg">Pedir por WhatsApp</button>
          <button type="button" onClick={() => ir("ecolimpio-productos")} className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-bold">Ver catálogo</button>
        </div>
        <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-2 text-center sm:gap-3">
          {[["Catálogo","Ordenado por categorías"],["Ofertas","Combos para ahorrar"],["WhatsApp","Pedidos y cotizaciones"]].map(([a, b]) => (
            <div key={a} className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-stone-100 sm:p-4"><div className="font-extrabold text-sm sm:text-base">{a}</div><div className="mt-1 text-[11px] leading-tight text-stone-500 sm:text-xs">{b}</div></div>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-10 sm:px-8">
        <p className="text-xs font-extrabold tracking-widest text-[#0f9d6e]">CATEGORÍAS</p>
        <h3 className="mt-2 text-2xl font-extrabold">Encontrá lo que necesitás</h3>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categorias.map((c) => (
            <button key={c.nombre} type="button" onClick={() => ir("ecolimpio-productos")} className="rounded-2xl border border-stone-200 bg-[#f6fbf8] p-4 text-left hover:border-[#0f9d6e]"><span className="grid place-items-center w-10 h-10 rounded-xl bg-[#d9f5e6] text-[#0f7a55]"><c.icon size={20} /></span><div className="mt-3 font-extrabold">{c.nombre}</div><p className="mt-1 text-[13px] leading-relaxed text-stone-600">{c.desc}</p></button>
          ))}
        </div>
      </section>

      <section id="ecolimpio-productos" className="px-5 py-10 sm:px-8">
        <p className="text-xs font-extrabold tracking-widest text-[#0f9d6e]">PRODUCTOS DESTACADOS</p>
        <h3 className="mt-2 text-2xl font-extrabold">Los más elegidos</h3>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {productos.map((p) => (
            <article key={p.nombre} className="rounded-2xl border border-stone-200 bg-white p-4">
              <div className="flex h-20 items-center justify-center rounded-xl bg-gradient-to-br from-[#d9f5e6] to-white text-3xl" aria-hidden="true">🧴</div>
              {p.badge && <span className="mt-3 inline-block rounded-full bg-[#0f9d6e] px-3 py-1 text-[11px] font-extrabold text-white">{p.badge}</span>}
              <h4 className="mt-2 font-extrabold">{p.nombre}</h4>
              <p className="mt-1 text-[13px] leading-relaxed text-stone-600">{p.desc}</p>
              <p className="mt-2 text-xs font-bold text-[#0f7a55]">{p.cat}</p>
              <button type="button" onClick={() => { agregar(p.nombre); ir("ecolimpio-pedido"); }} className="mt-3 w-full rounded-full bg-stone-900 px-4 py-2.5 text-[13px] font-bold text-white">Agregar al pedido</button>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-10 sm:px-8">
        <p className="text-xs font-extrabold tracking-widest text-[#0f9d6e]">OFERTAS Y COMBOS</p>
        <h3 className="mt-2 text-2xl font-extrabold">Combos para ahorrar</h3>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {[["Combo Hogar Esencial", "Lo básico para la casa, en un solo pedido."], ["Combo Negocio", "Stock para tu local u oficina, con cotización a medida."]].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-[#f6fbf8] p-4 ring-1 ring-[#0f9d6e]/20"><span className="rounded-full bg-[#0f9d6e]/10 px-3 py-1 text-[11px] font-extrabold text-[#0f7a55]">OFERTA</span><h4 className="mt-3 font-extrabold">{t}</h4><p className="mt-1 text-sm text-stone-600">{d}</p><button type="button" onClick={() => { agregar(t); ir("ecolimpio-pedido"); }} className="mt-3 rounded-full bg-[#0f9d6e] px-4 py-2 text-[13px] font-bold text-white">Consultar combo</button></div>
          ))}
        </div>
      </section>

      <section id="ecolimpio-pedido" className="bg-[#0f3d2a] px-5 py-10 text-center text-white sm:px-8">
        <h3 className="text-2xl font-extrabold">Hacé tu pedido o cotización</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/70">Contanos qué necesitás y te armamos tu pedido por WhatsApp.</p>
        {pedido.length > 0 && <p className="mx-auto mt-4 w-fit rounded-xl bg-white/10 px-4 py-2 text-sm font-bold">Tu pedido incluye: {pedido.join(" · ")}</p>}
        {enviado ? <p role="status" className="mx-auto mt-5 w-fit rounded-xl bg-emerald-400/15 px-4 py-3 text-sm font-bold text-emerald-300 ring-1 ring-emerald-400/30">¡Pedido recibido! Te escribimos por WhatsApp con precios y entrega.</p> : (
          <form className="mx-auto mt-5 grid max-w-lg gap-3 text-left" onSubmit={(e) => { e.preventDefault(); if (nombre.trim()) setEnviado(true); }}>
            <label className="block"><span className="text-sm font-bold">Tu nombre *</span><input required value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="¿Cómo te llamás?" className="mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50" /></label>
            <label className="block"><span className="text-sm font-bold">¿Qué necesitás?</span><select value={necesidad} onChange={(e) => setNecesidad(e.target.value)} className="mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white"><option>Hogar y multiusos</option><option>Cocina y superficies</option><option>Higiene y desinfección</option><option>Institucional</option><option>Todavía no lo sé</option></select></label>
            <button type="submit" className="rounded-full bg-[#22c55e] px-6 py-3.5 text-sm font-extrabold text-white">Pedir por WhatsApp</button>
          </form>
        )}
        <p className="mt-6 text-xs text-white/40">© Eco Limpio · Tienda de Limpieza — Demo creada con NEXUS</p>
      </section>
    </div>
  );
}

/* ---------- DEMO 3: D'GULA BURGUER ---------- */
type DgulaProduct = { nombre: string; cat: string; desc: string; emoji: string };
const DGULA_PRODUCTS: DgulaProduct[] = [
  { nombre: "Papas D'Gula", cat: "PAPAS", desc: "Papas crocantes, bien doradas y con el toque de la casa.", emoji: "🍟" },
  { nombre: "Lujuria", cat: "BURGERS", desc: "La burger más pedida: a la plancha, con todo.", emoji: "🍔" },
  { nombre: "Burger clásica", cat: "BURGERS", desc: "La de siempre, hecha como tiene que ser.", emoji: "🍔" },
  { nombre: "Sándwich D'Gula", cat: "SÁNDWICHES", desc: "Pan tostado, carne a la plancha y mucho sabor.", emoji: "🥪" },
  { nombre: "Burger vegetariana", cat: "VEGETARIANAS", desc: "Sin carne, con todo el sabor D'Gula.", emoji: "🥬" },
  { nombre: "Promo 2 Burgers", cat: "PROMOS", desc: "Dos burgers para compartir (o no).", emoji: "🔥" },
];
function DgulaDemo() {
  const [filtro, setFiltro] = useState("TODOS");
  const [carrito, setCarrito] = useState<Record<string, number>>({});
  const [pedidoEnviado, setPedidoEnviado] = useState(false);
  const irMenu = () => { document.getElementById("dgula-menu")?.scrollIntoView({ behavior: "smooth" }); };
  const irPedido = () => { document.getElementById("dgula-pedido")?.scrollIntoView({ behavior: "smooth" }); };
  const agregar = (n: string) => { setCarrito((c) => ({ ...c, [n]: (c[n] || 0) + 1 })); };
  const quitar = (n: string) => { setCarrito((c) => { const next = { ...c }; if (next[n] > 1) next[n] -= 1; else delete next[n]; return next; }); };
  const eliminar = (n: string) => { setCarrito((c) => { const next = { ...c }; delete next[n]; return next; }); };
  const visibles = filtro === "TODOS" ? DGULA_PRODUCTS : DGULA_PRODUCTS.filter((p) => p.cat === filtro);
  const totalItems = Object.values(carrito).reduce((a, b) => a + b, 0);
  const filtros = ["TODOS", "BURGERS", "PAPAS", "SÁNDWICHES", "VEGETARIANAS", "PROMOS"];
  return (
    <div className="bg-[#121212] text-white">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1a1a1a] px-5 py-4 shadow-sm sm:px-8">
        <span className="text-lg font-extrabold tracking-tight">D&apos;GULA <span className="text-[#facc15]">BURGUER</span> <span className="text-[#ef4444]">🍔</span></span>
        <span className="hidden gap-5 text-[13px] font-bold text-white/70 sm:flex"><span>Menú</span><span>Promos</span><span>Mi Pedido</span></span>
        <button type="button" onClick={irPedido} className="inline-flex items-center gap-2 rounded-full bg-[#ef4444] px-4 py-2 text-[13px] font-extrabold text-white"><ShoppingCart size={15} /> Mi Pedido {totalItems > 0 && <span className="rounded-full bg-[#facc15] px-2 py-0.5 text-[11px] font-extrabold text-black">{totalItems}</span>}</button>
      </div>

      <section className="px-5 py-10 text-center sm:px-8 sm:py-14">
        <span className="rounded-full bg-[#ef4444]/15 px-4 py-1.5 text-[12px] font-bold tracking-widest text-[#facc15]">PEHUAJÓ · HAMBURGUESAS A LA PLANCHA</span>
        <h2 className="mx-auto mt-5 max-w-xl text-[clamp(1.9rem,6vw,3.2rem)] font-extrabold leading-[1.05]">BUENA COMIDA <span className="text-[#facc15]">RÁPIDA</span> Y <span className="text-[#ef4444]">FRESCA</span></h2>
        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-white/70">Hamburguesas a la plancha y papas crocantes. Menú con carrito y pedido directo por WhatsApp.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={irMenu} className="inline-flex items-center gap-2 rounded-full bg-[#ef4444] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg">Ver menú</button>
          <button type="button" onClick={irPedido} className="inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-6 py-3.5 text-sm font-extrabold text-white">Pedir por WhatsApp</button>
        </div>
        <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-2 text-center sm:gap-3">
          {[["🚀 Envío rápido","A tu puerta, caliente"],["🔥 A la plancha","Como tiene que ser"],["✅ Pedido fácil","Elegís, sumás y pedís"]].map(([a, b]) => (
            <div key={a} className="rounded-2xl bg-white/[.06] p-3 ring-1 ring-white/10 sm:p-4"><div className="font-extrabold text-sm sm:text-base">{a}</div><div className="mt-1 text-[11px] leading-tight text-white/60 sm:text-xs">{b}</div></div>
          ))}
        </div>
      </section>

      <section id="dgula-menu" className="bg-white px-5 py-10 text-stone-900 sm:px-8">
        <p className="text-xs font-extrabold tracking-widest text-[#dc2626]">MENÚ</p>
        <h3 className="mt-2 text-2xl font-extrabold">Elegí lo que querés hoy</h3>
        <div className="mt-5 flex flex-wrap gap-2">
          {filtros.map((f) => (
            <button key={f} type="button" onClick={() => setFiltro(f)} className={`rounded-full px-4 py-2 text-[12px] font-extrabold transition ${filtro === f ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-700 hover:bg-stone-200"}`}>{f}</button>
          ))}
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((p) => (
            <article key={p.nombre} className="rounded-2xl border border-stone-200 p-4">
              <div className="flex h-20 items-center justify-center rounded-xl bg-gradient-to-br from-[#fef3c7] to-[#fee2e2] text-4xl" aria-hidden="true">{p.emoji}</div>
              <div className="mt-3 flex items-center justify-between gap-2"><h4 className="font-extrabold">{p.nombre}</h4><span className="rounded-full bg-[#ef4444]/10 px-2.5 py-1 text-[10px] font-extrabold text-[#dc2626]">{p.cat}</span></div>
              <p className="mt-1 text-[13px] leading-relaxed text-stone-600">{p.desc}</p>
              <div className="mt-3 flex items-center justify-between"><span className="font-extrabold">$ —</span><button type="button" onClick={() => agregar(p.nombre)} className="inline-flex items-center gap-1 rounded-full bg-[#ef4444] px-4 py-2 text-[12px] font-bold text-white"><Plus size={14} /> Agregar</button></div>
              {carrito[p.nombre] ? <p className="mt-2 text-xs font-bold text-[#dc2626]">En tu pedido: {carrito[p.nombre]}</p> : null}
            </article>
          ))}
        </div>
        {visibles.length === 0 && <p className="mt-6 text-center text-sm text-stone-500">Todavía no hay productos en esta categoría.</p>}
      </section>

      <section id="dgula-pedido" className="px-5 py-10 sm:px-8">
        <p className="text-xs font-extrabold tracking-widest text-[#facc15]">MI PEDIDO</p>
        <h3 className="mt-2 text-2xl font-extrabold">Tu carrito</h3>
        {totalItems === 0 ? (
          <p className="mt-4 rounded-2xl bg-white/[.06] p-5 text-sm text-white/70 ring-1 ring-white/10">Tu pedido está vacío. Sumá algo del menú para empezar.</p>
        ) : pedidoEnviado ? (
          <p role="status" className="mt-4 w-fit rounded-xl bg-emerald-400/15 px-4 py-3 text-sm font-bold text-emerald-300 ring-1 ring-emerald-400/30">¡Pedido enviado! Te confirmamos por WhatsApp.</p>
        ) : (
          <div className="mt-4 space-y-2">
            {Object.entries(carrito).map(([nombre, cant]) => (
              <div key={nombre} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/[.06] p-4 ring-1 ring-white/10">
                <span className="font-bold">{nombre}</span>
                <span className="flex items-center gap-2">
                  <button type="button" aria-label={`Quitar uno de ${nombre}`} onClick={() => quitar(nombre)} className="grid place-items-center w-8 h-8 rounded-full bg-white/10"><Minus size={14} /></button>
                  <span className="w-6 text-center font-extrabold">{cant}</span>
                  <button type="button" aria-label={`Agregar uno más de ${nombre}`} onClick={() => agregar(nombre)} className="grid place-items-center w-8 h-8 rounded-full bg-white/10"><Plus size={14} /></button>
                  <button type="button" aria-label={`Eliminar ${nombre}`} onClick={() => eliminar(nombre)} className="grid place-items-center w-8 h-8 rounded-full bg-[#ef4444]/20 text-red-300"><Trash2 size={14} /></button>
                </span>
              </div>
            ))}
            <button type="button" onClick={() => setPedidoEnviado(true)} className="mt-2 w-full rounded-full bg-[#22c55e] px-6 py-3.5 text-sm font-extrabold text-white">Pedir por WhatsApp · {totalItems} {totalItems === 1 ? "producto" : "productos"}</button>
          </div>
        )}
        <p className="mt-8 text-center text-xs text-white/40">© D&apos;Gula Burguer · Pehuajó — Demo creada con NEXUS</p>
      </section>
    </div>
  );
}

function CodeEditor() {
  const [tab, setTab] = useState<CodeTab>("html");
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const pausedRef = useRef(false);
  useEffect(() => {
    if (!demoOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDemoOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [demoOpen]);
  const full = CODE_SAMPLES[tab];
  const typed = full.slice(0, count);
  const progress = full.length ? count / full.length : 0;
  const lines = typed.split("\n");

  useEffect(() => {
    setCount(0); setDone(false);
  }, [tab]);

  useEffect(() => {
    const id = setInterval(() => {
      if (pausedRef.current) return;
      setCount((c) => (c >= full.length ? c : c + 1));
    }, 26);
    return () => clearInterval(id);
  }, [full]);

  useEffect(() => {
    if (count < full.length || done) return;
    setDone(true);
    const t = setTimeout(() => { setCount(0); setDone(false); }, 3400);
    return () => clearTimeout(t);
  }, [count, full.length, done]);

  const changeTab = (t: CodeTab) => { setTab(t); setCount(0); setDone(false); };
  const replay = () => { setCount(0); setDone(false); };

  const showTitle = tab === "html" ? typed.includes("Tu negocio") : progress > 0.18;
  const showText = tab === "html" ? typed.includes("convertir visitas") : progress > 0.45;
  const showButton = tab === "html" ? typed.includes("Quiero mi página") : progress > 0.72;
  const cssStyled = tab !== "css" || progress > 0.35;
  const jsDone = tab === "js" && progress > 0.6;
  const tabs: { id: CodeTab; label: string; dot: string }[] = [
    { id: "html", label: "index.html", dot: "bg-orange-400" },
    { id: "css", label: "style.css", dot: "bg-sky-400" },
    { id: "js", label: "script.js", dot: "bg-yellow-300" },
  ];

  return (
    <div>
      <div
        onMouseEnter={() => { pausedRef.current = true; setIsPaused(true); }}
        onMouseLeave={() => { pausedRef.current = false; setIsPaused(false); }}
        className="overflow-hidden rounded-[24px] border border-white/15 bg-[#0a0f1c] shadow-2xl"
      >
        <div className="flex flex-wrap items-center gap-3 border-b border-white/10 bg-[#0d1424] px-4 py-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </span>
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Archivos del proyecto">
            {tabs.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => changeTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-bold transition ${tab === t.id ? "bg-[#1a2740] text-white shadow-inner" : "text-white/55 hover:bg-white/5 hover:text-white"}`}>
                <span className={`h-2 w-2 rounded-full ${t.dot}`} />{t.label}
              </button>
            ))}
          </div>
          <span className="ml-auto hidden items-center gap-1.5 text-[11px] font-semibold text-white/40 sm:inline-flex"><Code2 size={13} /> tu-pagina / {tabs.find((t) => t.id === tab)?.label}</span>
        </div>
        <div className="overflow-x-auto bg-[#070b14]">
          <div className="flex min-w-max px-2 py-4 sm:px-3">
            <div aria-hidden="true" className="w-9 shrink-0 select-none pr-3 text-right font-mono text-[12.5px] leading-6 text-white/25">
              {lines.map((_, i) => (<div key={i}>{i + 1}</div>))}
            </div>
            <pre className="min-w-0 flex-1 whitespace-pre font-mono text-[12.5px] leading-6"><code>{tab === "html" ? highlightHtml(typed) : tab === "css" ? highlightCss(typed) : highlightJs(typed)}<span className="code-cursor" aria-hidden="true" /></code></pre>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
          <p className="inline-flex items-center gap-2 text-[12px] font-bold">
            <span className={`h-2 w-2 rounded-full ${isPaused ? "bg-amber-400" : "bg-emerald-400 animate-pulse"}`} />
            <span className={isPaused ? "text-amber-300" : "text-emerald-300"}>{isPaused ? "En pausa — mové el mouse para seguir" : done ? "Listo — se vuelve a escribir…" : "● Escribiendo en vivo..."}</span>
            <span className="hidden font-medium text-white/35 sm:inline">Pasá el mouse para pausar</span>
          </p>
          <button type="button" onClick={replay} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[.05] px-3.5 py-1.5 text-[12px] font-bold transition hover:bg-white/10"><RotateCcw size={13} /> Volver a escribir</button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-[24px] border border-white/12 bg-[#070b14] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-wide text-white/70"><Eye size={14} className="text-[#00A0FF]" /> VISTA PREVIA EN VIVO</p>
          <p className="text-[11px] font-semibold text-white/40">Se actualiza mientras escribo</p>
        </div>
        <div className={`mt-3 rounded-2xl px-4 py-6 text-center transition-all duration-700 sm:px-6 ${cssStyled ? "bg-gradient-to-r from-[#0080FF] to-[#7C3AED]" : "bg-white/[.05] border border-white/10"}`}>
          {showTitle ? <p className="text-[clamp(1.15rem,4vw,1.7rem)] font-extrabold leading-tight text-white">Tu negocio merece vender más</p> : <div className="mx-auto h-6 w-3/4 animate-pulse rounded-full bg-white/15" />}
          <div className="mt-3 min-h-[18px]">
            {showText ? <p className="text-[12px] leading-relaxed text-white/85 sm:text-[13px]">Una página rápida y clara para convertir visitas en clientes.</p> : <div className="mx-auto h-3 w-2/3 animate-pulse rounded-full bg-white/10" />}
          </div>
          <div className="mt-4 min-h-[36px]">
            {showButton ? <span className={`inline-flex items-center rounded-full px-5 py-2 text-[12px] font-extrabold transition-all duration-500 ${cssStyled ? "bg-white text-[#1e1b4b]" : "border border-white/30 text-white"} ${jsDone ? "scale-105" : ""}`}>{jsDone ? "¡Vamos! Te escribo ahora" : "Quiero mi página →"}</span> : <div className="mx-auto h-8 w-40 animate-pulse rounded-full bg-white/10" />}
          </div>
        </div>
        <p className="mt-3 text-center text-[11px] text-white/35">Mini ejemplo de cómo se va armando tu hero, línea por línea.</p>
      </div>

      <button type="button" onClick={() => setDemoOpen(true)} className="grad-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-[16px] font-extrabold tracking-wide">VER LA PÁGINA <ArrowRight size={20} /></button>
      <p className="mt-2 text-center text-xs text-white/45">Abrí la demo completa tal como quedaría publicada.</p>

      {demoOpen && (
        <DemoModal url="nexus.demo/elcorte" onClose={() => setDemoOpen(false)}>
          <ElCorteDemo prefix="elcorte-editor" />
        </DemoModal>
      )}
    </div>
  );
}

/* ---------- Tarjeta uniforme de trabajos ---------- */
type DemoKey = "elcorte" | "ecolimpio" | "abogado" | "kchick";
type WorkAction =
  | { kind: "demo"; demo: DemoKey; label?: string }
  | { kind: "link"; href: string; label?: string };
type WorkItem = {
  preview: React.ReactNode;
  icon: React.ReactNode;
  category: string;
  title: string;
  description: string;
  features: string[];
  action: WorkAction;
  requestName: string;
};

const DEMO_URLS: Record<DemoKey, string> = {
  elcorte: "nexus.demo/elcorte",
  ecolimpio: "nexus.demo/ecolimpio",
  abogado: "nexus.demo/estudio-juridico",
  kchick: "nexus.demo/kchick",
};
const KCHICK_PREVIEW_URL = `${import.meta.env.BASE_URL}kchick/index.html`;

function WorkCard({ item, onOpenDemo, onRequest }: { item: WorkItem; onOpenDemo: (d: DemoKey) => void; onRequest: (name: string) => void }) {
  const { preview, icon, category, title, description, features, action, requestName } = item;
  return (
    <Reveal><article className="card flex h-full min-h-[520px] flex-col overflow-hidden">
      <div className="h-[170px] shrink-0 overflow-hidden p-4 pb-0">{preview}</div>
      <div className="flex flex-1 flex-col p-6">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/[.06] px-3 py-1 text-[11px] font-bold text-[#00A0FF] ring-1 ring-white/10">{icon} {category}</span>
        <h3 className="mt-3 line-clamp-2 h-[45px] font-extrabold text-lg leading-tight">{title}</h3>
        <p className="mt-2 line-clamp-4 h-[91px] text-sm leading-relaxed text-[#aab8cc]">{description}</p>
        <ul className="mt-4 space-y-2">{features.map((f) => <li key={f} className="flex gap-2 text-sm text-white/85"><Check size={16} className="mt-0.5 shrink-0 text-emerald-400" /><span className="[overflow-wrap:anywhere]">{f}</span></li>)}</ul>
        <div className="mt-auto pt-5">
          {action.kind === "demo" ? (
            <button onClick={() => onOpenDemo(action.demo)} className="grad-btn inline-flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold">{action.label || "VER LA PÁGINA"} <ArrowRight size={16} /></button>
          ) : (
            <a href={action.href} target="_blank" rel="noopener" className="grad-btn inline-flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold">{action.label || "VER PÁGINA REAL"} <ArrowUpRight size={16} /></a>
          )}
          <button onClick={() => onRequest(requestName)} className="ghost-btn mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold">Quiero algo así <ArrowRight size={14} /></button>
        </div>
      </div>
    </article></Reveal>
  );
}

/* ---------- Mini vistas previas CSS ---------- */
function MiniElCorte() {
  return <div className="mock-browser"><div className="flex items-center gap-1.5 bg-[#111] px-3 py-2"><span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /><span className="w-2.5 h-2.5 rounded-full bg-green-400" /><span className="ml-2 text-[10px] text-white/60 bg-white/10 rounded-full px-2 py-0.5">nexus.demo/elcorte</span></div><div className="bg-[#0b0b0c] text-white p-4"><div className="flex justify-between items-center"><b className="text-sm tracking-widest">EL <span className="text-[#d4af37]">CORTE</span></b><span className="text-[9px] bg-[#d4af37] text-black px-2 py-1 rounded-full font-bold">Sacar turno</span></div><div className="mt-4 text-xl font-extrabold leading-tight">Cortes que hablan<br /><span className="text-[#d4af37]">por vos.</span></div><p className="text-[10px] text-white/60 mt-1">Turnos en menos de 1 minuto.</p><div className="mt-3 space-y-1.5">{[["Corte clásico", "$8.000"], ["Corte + Barba", "$12.000"]].map(([n, p]) => <div key={n} className="flex justify-between bg-white/[.07] rounded-lg px-3 py-2 text-[11px]"><b>{n}</b><span className="text-[#d4af37] font-bold">{p}</span></div>)}</div></div></div>;
}
function MiniEco() {
  return <div className="mock-browser"><div className="flex items-center gap-1.5 bg-white px-3 py-2"><span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /><span className="w-2.5 h-2.5 rounded-full bg-green-400" /><span className="ml-2 text-[10px] text-stone-500 bg-stone-100 rounded-full px-2 py-0.5">nexus.demo/ecolimpio</span></div><div className="bg-[#f6fbf8] text-stone-900 p-4"><div className="flex justify-between items-center"><b className="text-sm"><span className="text-[#0f9d6e]">ECO</span> LIMPIO</b><span className="text-[9px] bg-[#0f9d6e] text-white px-2 py-1 rounded-full font-bold">Pedir por WhatsApp</span></div><div className="mt-4 text-xl font-extrabold leading-tight">Todo limpio,<br /><span className="text-[#0f9d6e]">sin vueltas.</span></div><div className="grid grid-cols-3 gap-1.5 mt-3">{["Hogar", "Cocina", "Higiene"].map((x) => <div key={x} className="rounded-lg bg-white p-2 text-center shadow-sm"><div className="h-6 rounded-md bg-[#d9f5e6]" /><div className="text-[9px] mt-1 font-bold">{x}</div></div>)}</div></div></div>;
}
function MiniDgula() {
  return <div className="mock-browser"><div className="flex items-center gap-1.5 bg-[#1a1a1a] px-3 py-2"><span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /><span className="w-2.5 h-2.5 rounded-full bg-green-400" /><span className="ml-2 min-w-0 flex-1 truncate text-[10px] text-white/60 bg-white/10 rounded-full px-2 py-0.5">dgula-burguer.netlify.app</span></div><div className="bg-[#0a0a0a] p-4 text-white"><div className="flex items-center justify-between gap-2"><b className="text-sm leading-tight">D&apos;GULA <span className="text-[#facc15]">BURGUER</span></b><span className="rounded-full bg-[#ef4444] px-2 py-1 text-[9px] font-extrabold tracking-wider">PÁGINA REAL</span></div><div className="mt-3 inline-flex max-w-full flex-wrap items-center rounded-full bg-gradient-to-r from-[#ef4444] via-[#f97316] to-[#facc15] px-2.5 py-1 text-[9px] font-extrabold tracking-wider text-black">PAPAS D&apos;GULA ★ LUJURIA ★ PEHUAJÓ</div><div className="mt-3 text-[22px] font-extrabold leading-[1.05]">BUENA COMIDA<br /><span className="text-[#facc15]">RÁPIDA</span> Y <span className="text-[#ef4444]">FRESCA</span></div><p className="mt-1.5 text-[11px] font-bold text-white/70">D&apos;Gula Burguer Pehuajó</p><div className="mt-3 flex flex-wrap gap-1.5">{["ENVÍO RÁPIDO", "A LA PLANCHA", "PEDIDO FÁCIL"].map((chip, i) => <span key={chip} className={`rounded-full px-2.5 py-1 text-[9px] font-extrabold tracking-wide ${i === 0 ? "bg-[#ef4444] text-white" : i === 1 ? "bg-[#f97316] text-black" : "bg-[#facc15] text-black"}`}>{chip}</span>)}</div></div></div>;
}

function MiniAbogado() {
  return <div className="mock-browser"><div className="flex items-center gap-1.5 bg-[#071323] px-3 py-2"><span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /><span className="w-2.5 h-2.5 rounded-full bg-green-400" /><span className="ml-2 min-w-0 flex-1 truncate text-[10px] text-white/60 bg-white/10 rounded-full px-2 py-0.5">nexus.demo/estudio-juridico</span></div><div className="bg-[#071323] p-4 text-white"><div className="flex justify-between items-center"><b className="text-[11px] tracking-widest text-[#e4c87a]">ESTUDIO JURÍDICO</b><span className="text-[9px] bg-[#c39a3b] text-[#071323] px-2 py-1 rounded-sm font-bold">Consulta gratis</span></div><div className="mt-4 text-lg font-serif leading-tight">Defendemos tus derechos con <span className="text-[#e4c87a]">experiencia</span>.</div><p className="text-[10px] text-slate-300 mt-1">Divorcios, accidentes, reclamos y más.</p><div className="mt-3 grid grid-cols-3 gap-1.5">{["Civil", "Laboral", "Familia"].map((x) => <div key={x} className="rounded-md border border-white/15 bg-white/5 p-2 text-center text-[9px] font-bold text-[#e4c87a]">{x}</div>)}</div></div></div>;
}

function MiniKChick() {
  return <div className="mock-browser"><div className="flex items-center gap-1.5 bg-[#0a0a0a] px-3 py-2"><span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /><span className="w-2.5 h-2.5 rounded-full bg-green-400" /><span className="ml-2 min-w-0 flex-1 truncate text-[10px] text-white/60 bg-white/10 rounded-full px-2 py-0.5">nexus.demo/kchick</span></div><div className="bg-[#0a0a0a] p-4 text-white"><div className="flex justify-between items-center"><b className="text-sm tracking-widest">K-<span className="text-[#E31E24]">CHICK</span><span className="text-[#E31E24]">.</span></b><span className="text-[9px] bg-[#E31E24] text-white px-2 py-1 rounded-full font-bold">ORDER NOW</span></div><div className="mt-3 text-[22px] font-extrabold leading-[1.05]">CRISPY CHICKEN,<br /><span className="text-[#E31E24]">BOLD FLAVORS.</span></div><p className="text-[10px] text-white/60 mt-1">Korean Fast Food · Seúl en cada bocado</p><div className="mt-3 flex flex-wrap gap-1.5">{["K-CHICKEN", "K-BURGER", "TTEOKBOKKI"].map((x) => <span key={x} className="rounded-full bg-[#E31E24] px-2.5 py-1 text-[9px] font-extrabold tracking-wide text-white">{x}</span>)}</div></div></div>;
}

function MiniResidencia() {
  return <div className="mock-browser"><div className="flex items-center gap-1.5 bg-[#f7ecd2] px-3 py-2"><span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /><span className="w-2.5 h-2.5 rounded-full bg-green-400" /><span className="ml-2 min-w-0 flex-1 truncate text-[10px] text-[#6b5a33] bg-white rounded-full px-2 py-0.5">residencia-junin-ok.netlify.app</span></div><div className="bg-[#fff8e7] p-4 text-[#4a3b26]"><p className="text-[9px] font-extrabold tracking-[.22em] text-[#a07d1f]">DIGNIDAD • RESPETO • AFECTO</p><div className="mt-2 text-xl font-extrabold leading-tight">Residencia Junín</div><p className="mt-0.5 text-[11px] font-bold text-[#8a6d2b]">Un Hogar Familiar</p><div className="mt-3 flex flex-wrap gap-1.5">{["Enfermería 24hs", "4 comidas diarias", "Talleres y recreación"].map((chip) => <span key={chip} className="rounded-full bg-[#a07d1f]/10 px-2.5 py-1 text-[9px] font-extrabold tracking-wide text-[#7a5f18] ring-1 ring-[#a07d1f]/25">{chip}</span>)}</div></div></div>;
}
export default function App(){
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Lead>({ nombre:"", email:"", tipo:"", necesidad:"Landing Page que vende", mensaje:"" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sentResult, setSentResult] = useState<SendResult>("draft");
  const [error, setError] = useState<string|null>(null);
  const [count, setCount] = useState<number>(0);
  const [planElegido, setPlanElegido] = useState<string>("");
  const [demo, setDemo] = useState<DemoKey | null>(null);

  useEffect(()=>{
    try{ setCount(Number(localStorage.getItem("nexus_solicitudes_count") || 0)); }catch{ /* almacenamiento no disponible */ }
  },[]);

  const abrirFormulario = ()=>{ setSent(false); setError(null); };
  const alNavegar = (href:string)=>{ if(href === "#contacto") abrirFormulario(); };
  const irContacto = (texto?:string)=>{
    abrirFormulario();
    if(texto) setPlanElegido(texto);
    document.getElementById("contacto")?.scrollIntoView({behavior:"smooth"});
  };
  const elegirPlan = (p:string)=>{ setForm(f=>({...f, necesidad:p})); irContacto(p); };
  const pedirComoEjemplo = (ejemplo:string)=>{
    abrirFormulario();
    setForm(f=>({...f, mensaje:`Quiero una página como la de ${ejemplo}`}));
    setPlanElegido(`Página como la de ${ejemplo}`);
    document.getElementById("contacto")?.scrollIntoView({behavior:"smooth"});
  };

  const works: WorkItem[] = [
    {
      preview: <MiniElCorte />,
      icon: <Scissors size={13} />,
      category: "Landing + Turnos",
      title: "EL CORTE — Barbería & Peluquería",
      description: "Cortes que hablan por vos. Turnos en menos de 1 minuto con confirmación por WhatsApp.",
      features: ["Servicios y precios", "Formulario de turnos", "Reseñas 4.9"],
      action: { kind: "demo", demo: "elcorte" },
      requestName: "El Corte",
    },
    {
      preview: <MiniEco />,
      icon: <ShoppingBag size={13} />,
      category: "Tienda / Catálogo",
      title: "ECO LIMPIO — Tienda de Limpieza",
      description: "Catálogo moderno para hogar y negocios, con pedidos y cotizaciones por WhatsApp.",
      features: ["Categorías", "Productos destacados", "Ofertas y combos"],
      action: { kind: "demo", demo: "ecolimpio" },
      requestName: "Eco Limpio",
    },
    {
      preview: <MiniDgula />,
      icon: <UtensilsCrossed size={13} />,
      category: "Menú + Pedidos",
      title: "D'GULA BURGUER — Pehuajó",
      description: "Hamburguesas a la plancha y papas crocantes en Pehuajó. Menú con carrito y pedido por WhatsApp.",
      features: ["Menú con filtros", "Mi Pedido / Carrito", "Pedido por WhatsApp"],
      action: { kind: "link", href: "https://dgula-burguer.netlify.app/" },
      requestName: "D'Gula Burguer",
    },
    {
      preview: <MiniResidencia />,
      icon: <Home size={13} />,
      category: "Página Institucional / Residencia",
      title: "Residencia Junín | Un Hogar Familiar",
      description: "Residencia para adultos mayores en Junín. Proyecto familiar con más de 15 años: historia, actividades, rutina, instalaciones y opiniones de familias.",
      features: ["Nuestra historia y rutina diaria", "Actividades y atención médica", "Instalaciones y horarios de visita"],
      action: { kind: "link", href: "https://residencia-junin-ok.netlify.app/" },
      requestName: "Residencia Junín",
    },
    {
      preview: <MiniAbogado />,
      icon: <Scale size={13} />,
      category: "Página Institucional / Abogado",
      title: "Estudio Jurídico — Defendemos tus derechos",
      description: "Landing elegante y confidencial: áreas de práctica, por qué elegirnos, testimonios, preguntas frecuentes y consulta gratuita.",
      features: ["Civil, Laboral, Familia, Penal y ART", "Primera consulta sin cargo", "Testimonios y preguntas frecuentes"],
      action: { kind: "demo", demo: "abogado" },
      requestName: "Estudio Jurídico",
    },
    {
      preview: <MiniKChick />,
      icon: <Flame size={13} />,
      category: "Fast Food / Menú + Pedidos",
      title: "K-CHICK — Korean Fast Food",
      description: "Pollo coreano doble fritura, menú con búsqueda y carrito, historia de marca y pedidos por WhatsApp.",
      features: ["Catálogo con buscador", "Carrito y checkout", "Identidad visual propia"],
      action: { kind: "demo", demo: "kchick" },
      requestName: "K-CHICK",
    },
  ];

  async function onSubmit(e:React.FormEvent){
    e.preventDefault();
    if(!form.nombre.trim() || !form.email.trim() || !form.tipo.trim() || !form.mensaje.trim()){ setError("Completá nombre, email, tipo de negocio y mensaje para enviar tu solicitud."); return; }
    setSending(true); setError(null);
    try{
      const result = await sendLead(form, planElegido || form.necesidad);
      setSentResult(result); setSent(true);
      setCount(c=>{ const next = c + 1; try{ localStorage.setItem("nexus_solicitudes_count", String(next)); }catch{} return next; });
    }catch(err){ setError(err instanceof Error ? err.message : "No pudimos enviar tu solicitud. Intentá de nuevo en unos minutos."); }
    finally{ setSending(false); }
  }

  const nav = [["Inicio","#inicio"],["Servicios","#servicios"],["Trabajos","#trabajos"],["Proceso","#proceso"],["Opiniones","#opiniones"],["Contacto","#contacto"]];

  return (
    <div data-safe-area-inset-root style={{boxSizing:"border-box", paddingTop:"var(--safe-area-inset-top)"}} className="min-h-screen bg-[var(--bg)] text-white overflow-x-clip">
      {/* HEADER */}
      <header data-safe-area-sticky-top style={{top:"var(--safe-area-inset-top)"}} className="sticky z-50 border-b border-white/10 bg-[#05070d]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-[72px] flex items-center justify-between gap-3">
          <a href="#inicio" className="flex items-center gap-2 min-w-0">
            <img src={logoUrl} alt="NEXUS — Páginas que venden" className="h-11 w-auto max-w-[190px] object-contain" />
          </a>
          <nav className="hidden lg:flex items-center gap-7 text-[14px] font-semibold text-white/80">
            {nav.map(([label,href])=><a key={href} href={href} onClick={()=>alNavegar(href)} className="hover:text-white transition">{label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram de NEXUS" className="grid place-items-center h-10 w-10 rounded-full border border-white/15 text-white/80 transition hover:bg-white/10 hover:text-white"><Instagram size={18}/></a>
            <button onClick={()=>irContacto()} className="grad-btn hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold">Quiero mi página <ArrowRight size={16}/></button>
            <button onClick={()=>setOpen(!open)} aria-label={open?"Cerrar menú":"Abrir menú"} aria-expanded={open} aria-controls="menu-movil" className="lg:hidden p-2 rounded-lg border border-white/15">{open?<X size={20}/>:<Menu size={20}/>}</button>
          </div>
        </div>
        {open && <div id="menu-movil" className="lg:hidden border-t border-white/10 px-4 py-4 flex flex-col gap-1 bg-[#05070d]">
          {nav.map(([label,href])=><a key={href} href={href} onClick={()=>{setOpen(false); alNavegar(href);}} className="py-2.5 px-2 rounded-lg hover:bg-white/5 font-semibold">{label}</a>)}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="py-2.5 px-2 rounded-lg hover:bg-white/5 font-semibold flex items-center gap-2"><Instagram size={16}/> Instagram</a>
          <button onClick={()=>{setOpen(false); irContacto();}} className="grad-btn mt-2 rounded-full px-5 py-3 text-sm font-bold">Quiero mi página</button>
        </div>}
      </header>

      {/* HERO */}
      <section id="inicio" className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#0080FF]/30 blur-[110px]" />
        <div className="absolute top-40 right-0 w-[360px] h-[360px] rounded-full bg-[#7C3AED]/25 blur-[110px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-10 pb-12 sm:pt-16 sm:pb-20 grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00A0FF]/40 bg-[#0080FF]/10 px-4 py-1.5 text-[12px] sm:text-[13px] font-bold tracking-wide"><Sparkles size={15} className="text-[#00A0FF]"/> PÁGINAS QUE VENDEN</span>
            <a href="https://residencia-junin-ok.netlify.app/" target="_blank" rel="noopener" className="mt-3 inline-flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-full border border-[#e7d6ad] bg-[#fff8e7] px-4 py-1.5 text-[12px] font-bold text-[#7a5f18] [overflow-wrap:anywhere]">Trabajo real: Residencia Junín | Un Hogar Familiar — Ver página real <ArrowUpRight size={14} /></a>
            <h1 className="mt-5 text-[clamp(2.4rem,7vw,4.6rem)] leading-[.98] font-extrabold">Tu negocio merece<br/>una página <span className="grad-text">que venda.</span></h1>
            <p className="mt-5 max-w-xl text-[16px] sm:text-lg leading-relaxed text-[#aab8cc]">Diseño páginas web y landing pages rápidas, modernas y pensadas para convertir visitas en clientes.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#trabajos" className="grad-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold">Ver trabajos <ArrowDownIcon/></a>
              <button onClick={()=>irContacto()} className="ghost-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold">Pedir mi página <ArrowRight size={18}/></button>
            </div>
            <div className="mt-9 flex flex-wrap gap-2 sm:gap-3">
              {[{i:Zap,t:"Entregas rápidas"},{i:Smartphone,t:"100% Responsive"},{i:Palette,t:"Diseño a medida"}].map(({i:Icon,t})=><span key={t} className="inline-flex items-center gap-2 rounded-full bg-white/[.06] border border-white/10 px-3.5 py-2 text-[13px] font-bold"><Icon size={15} className="text-[#00A0FF]"/>{t}</span>)}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute inset-6 rounded-[36px] bg-gradient-to-br from-[#0080FF] to-[#7C3AED] opacity-30 blur-2xl" />
            <div className="relative rounded-[30px] border border-white/15 bg-[#0a0f1c]/90 p-5 sm:p-7 shadow-2xl float">
              <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-widest text-white/50">NEXUS</span><span className="rounded-full bg-emerald-400/15 text-emerald-300 px-3 py-1 text-[11px] font-bold">● Agenda abierta</span></div>
              <img src={logoUrl} alt="Logo NEXUS — Páginas que venden" className="glow mx-auto my-6 w-full max-w-[340px] object-contain" />
              <div className="grid grid-cols-3 gap-2 text-center">
                {[[ "Rápida","Carga veloz"],["Moderna","Diseño actual"],["Que vende","Pensada para convertir"]].map(([a,b])=><div key={a} className="rounded-2xl bg-white/[.05] border border-white/10 p-3"><div className="font-extrabold text-sm">{a}</div><div className="text-[11px] text-[#aab8cc] mt-1 leading-tight">{b}</div></div>)}
              </div>
              <button onClick={()=>pedirComoEjemplo("la demo de NEXUS")} className="grad-btn mt-4 w-full rounded-xl py-3 font-bold text-sm">Quiero una página así →</button>
            </div>
            <div className="absolute -left-2 sm:-left-5 -bottom-4 rounded-2xl border border-white/15 bg-[#0a0f1c] px-4 py-3 shadow-xl flex items-center gap-3"><span className="grid place-items-center w-9 h-9 rounded-full bg-[#0080FF]"><Heart size={17}/></span><div><div className="text-sm font-extrabold">Clientes felices</div><div className="text-xs text-[#aab8cc]">Páginas que se sienten propias</div></div></div>
          </div>
        </div>
        <div className="relative border-y border-white/10 bg-white/[.02] py-3 overflow-hidden"><div className="marquee flex whitespace-nowrap gap-8 text-[13px] font-bold tracking-[.18em] text-white/60 w-max">{Array.from({length:2}).map((_,i)=><span key={i} className="flex gap-8"><span>LANDING PAGES ✦</span><span>PÁGINAS WEB ✦</span><span>TIENDAS ONLINE ✦</span><span>PORTFOLIOS ✦</span><span>TURNOS Y RESERVAS ✦</span><span>REDISEÑO ✦</span></span>)}</div></div>
      </section>

      {/* POR QUÉ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
        <Reveal><div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-end">
          <div><p className="text-[#00A0FF] font-extrabold tracking-widest text-xs">¿POR QUÉ NEXUS?</p><h2 className="mt-3 text-[clamp(1.8rem,4vw,2.8rem)] leading-tight font-extrabold">No es solo una página linda.<br/><span className="grad-text">Es tu mejor vendedora.</span></h2></div>
          <p className="text-[#aab8cc] leading-relaxed text-[15px] sm:text-base">Tu página tiene que trabajar por vos todos los días: mostrar lo mejor de tu negocio, generar confianza y hacer que la gente te escriba. Por eso cada detalle — diseño, textos y botones — está pensado para vender, no solo para verse bien.</p>
        </div></Reveal>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[{i:MousePointerClick,t:"Diseño que vende",d:"Cada sección guía a tu visitante hacia una acción: escribirte, reservar o comprar."},{i:Zap,t:"Carga rápida",d:"Páginas livianas y veloces. Nadie se va por esperar."},{i:Smartphone,t:"Adaptable a celular",d:"Se ve perfecta en celular, que es donde te busca la mayoría."},{i:MessageCircle,t:"Lista para WhatsApp y redes",d:"Botón directo a WhatsApp y enlaces a tus redes, sin fricción."}].map(({i:Icon,t,d},idx)=><Reveal key={t}><div className="card h-full p-6"><span className="grid place-items-center w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0080FF] to-[#7C3AED]"><Icon size={20}/></span><div className="mt-4 font-extrabold text-lg">{t}</div><p className="mt-2 text-sm leading-relaxed text-[#aab8cc]">{d}</p><div className="mt-4 text-xs font-bold text-white/30">0{idx+1}</div></div></Reveal>)}
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="bg-[#070b14] border-y border-white/[.07] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-[#00A0FF] font-extrabold tracking-widest text-xs">SERVICIOS</p><h2 className="mt-3 text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold">Elegí la página que<br/>necesita tu negocio</h2></div><p className="max-w-md text-[#aab8cc] text-sm sm:text-base leading-relaxed">Sin vueltas ni tecnicismos. Contame qué hacés y te propongo la opción que más te conviene.</p></div></Reveal>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicios.map((s)=><Reveal key={s.title}><article className="card h-full p-6 flex flex-col">
              <div className="flex items-start justify-between"><span className="grid place-items-center w-12 h-12 rounded-2xl bg-white/[.07] border border-white/10"><s.icon size={22} className="text-[#00A0FF]"/></span><span className="rounded-full bg-[#0080FF]/15 text-[#7dd3fc] px-3 py-1 text-[11px] font-bold">{s.tag}</span></div>
              <h3 className="mt-5 text-xl font-extrabold leading-snug">{s.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#aab8cc]">{s.desc}</p>
              <ul className="mt-4 space-y-2">{s.items.map(it=><li key={it} className="flex gap-2 text-sm text-white/85"><Check size={16} className="text-emerald-400 shrink-0 mt-0.5"/>{it}</li>)}</ul>
              <div className="mt-auto pt-5 flex items-center justify-between gap-2 border-t border-white/10 mt-5"><span className="text-sm font-bold text-[#00A0FF]">{s.price}</span><button onClick={()=>elegirPlan(s.title)} className="inline-flex items-center gap-1 text-sm font-bold hover:gap-2 transition-all">Quiero esta <ArrowRight size={16}/></button></div>
            </article></Reveal>)}
          </div>
        </div>
      </section>

      {/* ASÍ CONSTRUYO TU PÁGINA */}
      <section id="construyo" className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
        <Reveal><div className="max-w-2xl"><p className="text-[#00A0FF] font-extrabold tracking-widest text-xs">ASÍ CONSTRUYO TU PÁGINA</p><h2 className="mt-3 text-[clamp(1.8rem,4vw,2.8rem)] leading-tight font-extrabold">Mirá cómo se escribe <span className="grad-text">tu página, línea por línea</span></h2></div></Reveal>
        <div className="mt-10 grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          <Reveal><div className="lg:sticky lg:top-24">
            <p className="text-[#aab8cc] leading-relaxed text-[15px] sm:text-base">Tu página no sale de un botón ni de una plantilla copiada. La escribo yo, a mano, pensando en tu negocio: en cómo se ve, en qué dice y en qué tiene que hacer quien la visita.</p>
            <p className="mt-4 text-[#aab8cc] leading-relaxed text-[15px] sm:text-base">En este editor podés ver, en vivo, cómo empieza todo: primero la estructura, después el diseño y por último la interacción. Así, sin misterio.</p>
            <ul className="mt-7 space-y-4">
              {[{t:"Código limpio y ordenado",d:"Cada parte en su lugar, fácil de mantener y de hacer crecer."},{t:"Sin plantillas genéricas",d:"Tu página se escribe para tu negocio, con tu estilo y tu forma de trabajar."},{t:"Pensado para vender y cargar rápido",d:"Textos claros, un botón que se ve y una página liviana que no hace esperar."}].map((b)=><li key={b.t} className="flex gap-3"><span className="grid place-items-center w-9 h-9 shrink-0 rounded-xl bg-emerald-400/15 text-emerald-400"><Check size={18}/></span><span><span className="block font-extrabold">{b.t}</span><span className="block mt-0.5 text-sm leading-relaxed text-[#aab8cc]">{b.d}</span></span></li>)}
            </ul>
            <button onClick={()=>irContacto()} className="grad-btn mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold">Quiero mi página <ArrowRight size={18}/></button>
            <p className="mt-4 text-xs text-white/40">Cambiá de pestaña, pausá la escritura con el mouse y volvé a verla cuantas veces quieras.</p>
          </div></Reveal>
          <Reveal><CodeEditor/></Reveal>
        </div>
      </section>

      {/* TRABAJOS REALES */}
      <section id="trabajos" className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
        <Reveal><div className="text-center max-w-2xl mx-auto"><p className="text-[#00A0FF] font-extrabold tracking-widest text-xs">TRABAJOS REALES</p><h2 className="mt-3 text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold">Trabajos reales</h2><p className="mt-3 text-[#aab8cc]">Páginas que ya venden por sus dueños</p></div></Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work) => <WorkCard key={work.title} item={work} onOpenDemo={setDemo} onRequest={pedirComoEjemplo} />)}
        </div>
      </section>

      {/* PROCESO */}
      <section id="proceso" className="bg-gradient-to-b from-[#0a1120] to-[#05070d] border-y border-white/[.07] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6"><Reveal><p className="text-[#00A0FF] font-extrabold tracking-widest text-xs">EL PROCESO</p><h2 className="mt-3 text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold max-w-2xl">Simple, claro y sin estrés. <span className="grad-text">En 4 pasos.</span></h2></Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[{n:"01",t:"Contame tu idea",d:"Me contás qué hacés, a quién querés llegar y qué te gustaría lograr con tu página."},{n:"02",t:"Te muestro el diseño",d:"Te presento una propuesta visual pensada para tu negocio, con tu estilo y tus colores."},{n:"03",t:"Ajustamos juntos",d:"Cambiamos textos, fotos y detalles hasta que digas: «esta página soy yo»."},{n:"04",t:"Publicamos tu página",d:"La dejamos online, lista para recibir visitas, consultas y ventas."}].map((s)=><Reveal key={s.n}><div className="card p-6 h-full"><div className="text-5xl font-extrabold grad-text">{s.n}</div><h3 className="mt-4 text-lg font-extrabold">{s.t}</h3><p className="mt-2 text-sm leading-relaxed text-[#aab8cc]">{s.d}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      {/* OPINIONES */}
      <section id="opiniones" className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
        <Reveal><p className="text-[#00A0FF] font-extrabold tracking-widest text-xs">OPINIONES</p><h2 className="mt-3 text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold">Clientes que ya tienen<br/>su página NEXUS</h2></Reveal>
        <div className="mt-10 grid md:grid-cols-3 gap-4">
          {[{q:"«Me llegó una página hermosa, rápida y con todo listo para que me escriban. En la primera semana ya noté más consultas.»",n:"Meli",r:"Peluquería"},{q:"«Entendió mi estilo al toque. Mi portfolio por fin se ve profesional y me llegan trabajos por la página.»",n:"Diego",r:"Fotógrafo"},{q:"«El catálogo quedó clarísimo y pedir es mucho más fácil. Mis clientes me dicen que les encanta cómo se ve.»",n:"Cami",r:"Tienda / Emprendimiento"}].map((t)=><Reveal key={t.n}><figure className="card h-full p-6 flex flex-col"><div className="flex gap-1 text-amber-400">{Array.from({length:5}).map((_,i)=><Star key={i} size={16} fill="currentColor"/>)}</div><blockquote className="mt-4 text-[15px] leading-relaxed text-white/90 flex-1 [overflow-wrap:anywhere]">{t.q}</blockquote><figcaption className="mt-5 flex items-center gap-3"><span className="grid place-items-center w-10 h-10 rounded-full bg-gradient-to-br from-[#0080FF] to-[#7C3AED] font-extrabold">{t.n[0]}</span><span><span className="block font-extrabold">{t.n}</span><span className="block text-sm text-[#aab8cc]">{t.r}</span></span></figcaption></figure></Reveal>)}
        </div>
      </section>

      {/* PLANES */}
      <section className="bg-[#070b14] border-y border-white/[.07] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal><div className="text-center max-w-2xl mx-auto"><p className="text-[#00A0FF] font-extrabold tracking-widest text-xs">PLANES / CÓMO EMPEZAR</p><h2 className="mt-3 text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold">Empezá hoy, <span className="grad-text">sin complicaciones</span></h2><p className="mt-3 text-[#aab8cc]">Elegí el plan que mejor va con tu momento. El precio final se define según tu proyecto.</p></div></Reveal>
          <div className="mt-10 grid md:grid-cols-3 gap-4 items-stretch">
            {planes.map(p=><Reveal key={p.name}><article className={`h-full rounded-[24px] p-6 flex flex-col relative ${p.featured ? "bg-gradient-to-b from-[#0080FF] to-[#7C3AED] shadow-2xl lg:scale-[1.03]" : "card"}`}><span className={`inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-bold ${p.featured ? "bg-white text-[#1e1b4b]" : "bg-[#0080FF]/15 text-[#7dd3fc]"}`}>{p.price}</span><h3 className="mt-4 text-2xl font-extrabold">{p.name}</h3><p className={`mt-2 text-sm leading-relaxed ${p.featured ? "text-white/90" : "text-[#aab8cc]"}`}>{p.desc}</p><ul className="mt-5 space-y-2.5 flex-1">{p.features.map(f=><li key={f} className="flex gap-2 text-sm"><Check size={17} className={p.featured ? "text-white" : "text-emerald-400"}/>{f}</li>)}</ul><button onClick={()=>elegirPlan(p.name)} className={`mt-6 w-full rounded-xl py-3.5 font-bold text-sm ${p.featured ? "bg-white text-[#1e1b4b]" : "grad-btn"}`}>{p.cta}</button></article></Reveal>)}
          </div>
          <Reveal><p className="mt-6 text-center text-sm text-[#aab8cc] flex flex-wrap justify-center gap-x-6 gap-y-2"><span className="inline-flex gap-1.5 items-center"><ShieldCheck size={16} className="text-emerald-400"/> Sin letra chica</span><span className="inline-flex gap-1.5 items-center"><Clock size={16} className="text-[#00A0FF]"/> Entrega ágil</span><span className="inline-flex gap-1.5 items-center"><Search size={16} className="text-violet-300"/> Pensada para Google y redes</span></p></Reveal>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0080FF]/10 via-transparent to-[#7C3AED]/10 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1fr_1.1fr] gap-10 items-start">
          <Reveal><div>
            <p className="text-[#00A0FF] font-extrabold tracking-widest text-xs">CONTACTO</p>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.05] font-extrabold">¿Tenés un proyecto en mente? <span className="grad-text">Hagamos que venda.</span></h2>
            <p className="mt-4 text-[#aab8cc] leading-relaxed">Contame sobre tu negocio y te respondo con una propuesta clara: qué página te conviene, cómo sería y cuándo podría estar lista.</p>
            <div className="mt-7 space-y-3">
              {[{i:PenLine,t:"Contame tu idea",d:"Sin compromiso. Solo charlamos de lo que necesitás."},{i:MessageCircle,t:"Respuesta pensada para vos",d:"Te propongo la mejor opción para tu negocio y tu presupuesto."},{i:Clock,t:"Proceso ágil",d:"Diseño, ajustes y publicación sin vueltas."}].map(({i:Icon,t,d})=><div key={t} className="flex gap-3"><span className="grid place-items-center w-10 h-10 shrink-0 rounded-xl bg-white/[.07] border border-white/10"><Icon size={18} className="text-[#00A0FF]"/></span><div><div className="font-bold">{t}</div><div className="text-sm text-[#aab8cc]">{d}</div></div></div>)}
            </div>
            {count>0 && <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 border border-emerald-400/20 px-4 py-2 text-sm font-bold text-emerald-300"><Check size={16}/> {count} {count===1?"solicitud iniciada":"solicitudes iniciadas"} desde este dispositivo</p>}
            <div className="mt-7 flex flex-wrap gap-3">
              {WHATSAPP_NUMBER && <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-4 py-2 text-sm font-bold transition hover:bg-white/10"><MessageCircle size={16}/> WhatsApp</a>}
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-4 py-2 text-sm font-bold transition hover:bg-white/10"><Instagram size={16}/> Instagram</a>
              {CONTACT_EMAIL && <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-4 py-2 text-sm font-bold transition hover:bg-white/10"><Mail size={16}/> Email</a>}
            </div>
          </div></Reveal>
          <Reveal><div className="rounded-[26px] border border-white/12 bg-[#0a0f1c] p-5 sm:p-7 shadow-2xl">
            {sent ? <div role="status" className="py-6 text-center">
              <span className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-emerald-400/15 text-emerald-400"><Check size={32}/></span>
              <h3 className="mt-5 text-2xl font-extrabold">¡Listo, {form.nombre.trim().split(/\s+/)[0]}!</h3>
              <p className="mt-2 text-[#aab8cc] leading-relaxed">
                {sentResult === "email"
                  ? "Tu solicitud fue enviada por email. También abrimos WhatsApp con el mensaje listo."
                  : "Abrimos WhatsApp y el borrador de tu correo. Confirmá el envío en tu app de mail."}
                {' '}Te voy a contactar para charlar sobre tu proyecto <strong className="text-white">{form.tipo}</strong> y tu idea de <strong className="text-white">{form.necesidad}</strong>.
              </p>
              <button onClick={()=>{setSent(false); setForm({nombre:"",email:"",tipo:"",necesidad:"Landing Page que vende",mensaje:""}); setPlanElegido("");}} className="ghost-btn mt-6 rounded-full px-6 py-3 text-sm font-bold">Enviar otra solicitud</button>
            </div> : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div><h3 className="text-xl font-extrabold">Contame sobre tu proyecto</h3><p className="text-sm text-[#aab8cc] mt-1">Completá el formulario y empecemos.</p></div>
              {planElegido && <div className="rounded-xl bg-[#0080FF]/12 border border-[#00A0FF]/30 px-4 py-3 text-sm"><span className="text-[#aab8cc]">Te interesa:</span> <strong>{planElegido}</strong></div>}
              <label className="block"><span className="text-sm font-bold">Nombre *</span><input required value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})} placeholder="¿Cómo te llamás?" className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[.04] px-4 py-3 text-[15px] placeholder:text-white/35"/></label>
              <label className="block"><span className="text-sm font-bold">Tu email *</span><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="para responderte con el presupuesto" className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[.04] px-4 py-3 text-[15px] placeholder:text-white/35"/></label>
              <label className="block"><span className="text-sm font-bold">Tipo de negocio *</span><input required value={form.tipo} onChange={e=>setForm({...form,tipo:e.target.value})} placeholder="Ej: peluquería, tienda, estudio, emprendimiento…" className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[.04] px-4 py-3 text-[15px] placeholder:text-white/35"/></label>
              <label className="block"><span className="text-sm font-bold">Qué necesitás</span><div className="relative"><select value={form.necesidad} onChange={e=>setForm({...form,necesidad:e.target.value})} className="mt-1.5 w-full appearance-none rounded-xl border border-white/15 bg-white/[.04] px-4 py-3 text-[15px]"><option>Landing Page que vende</option><option>Página Web para Negocios</option><option>Tienda Online / Catálogo</option><option>Portfolio / Marca Personal</option><option>Página para Turnos y Reservas</option><option>Rediseño de página existente</option><option>Web Completa</option><option>Web + Tienda</option><option>Todavía no lo sé, quiero que me asesores</option></select><ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50"/></div></label>
              <label className="block"><span className="text-sm font-bold">Mensaje *</span><textarea required rows={4} value={form.mensaje} onChange={e=>setForm({...form,mensaje:e.target.value})} placeholder="Contame qué hacés, qué querés lograr con tu página y si ya tenés logo o fotos…" className="mt-1.5 w-full resize-y rounded-xl border border-white/15 bg-white/[.04] px-4 py-3 text-[15px] placeholder:text-white/35 [overflow-wrap:anywhere]"/></label>
              {error && <p role="alert" className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-200">{error}</p>}
              <button disabled={sending} className="grad-btn w-full inline-flex items-center justify-center gap-2 rounded-xl py-4 font-extrabold disabled:opacity-60">{sending ? "Enviando…" : <>Quiero mi página <Send size={17}/></>}</button>
              <p className="text-center text-xs text-white/40">Al enviar, abrimos WhatsApp y tu solicitud llega por email (o queda lista en tu app de correo).</p>
            </form>)}
          </div></Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#03050a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 flex flex-col md:flex-row gap-8 md:items-center justify-between">
          <div>
            <img src={logoUrl} alt="NEXUS — Páginas que venden" className="h-12 w-auto object-contain"/>
            <p className="mt-3 text-sm text-[#aab8cc] max-w-xs leading-relaxed">Páginas que venden. Diseño, velocidad y estrategia para que tu negocio crezca en internet.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {WHATSAPP_NUMBER && <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener" aria-label="WhatsApp de NEXUS" className="grid place-items-center h-9 w-9 rounded-full border border-white/15 text-white/70 transition hover:bg-white/10 hover:text-white"><MessageCircle size={16}/></a>}
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram de NEXUS" className="grid place-items-center h-9 w-9 rounded-full border border-white/15 text-white/70 transition hover:bg-white/10 hover:text-white"><Instagram size={16}/></a>
              {CONTACT_EMAIL && <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email de NEXUS" className="grid place-items-center h-9 w-9 rounded-full border border-white/15 text-white/70 transition hover:bg-white/10 hover:text-white"><Mail size={16}/></a>}
            </div>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/70">{nav.map(([l,h])=><a key={h} href={h} onClick={()=>alNavegar(h)} className="hover:text-white">{l}</a>)}</nav>
          <button onClick={()=>irContacto()} className="grad-btn self-start md:self-auto inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold">Quiero mi página <ArrowUpRight size={16}/></button>
        </div>
        <div className="border-t border-white/[.07] py-4 text-center text-xs text-white/40 px-4">© {new Date().getFullYear()} NEXUS — Páginas que venden. Hecho con estrategia y diseño.</div>
      </footer>

      {demo && (
        <DemoModal url={DEMO_URLS[demo]} onClose={() => setDemo(null)}>
          {demo === "elcorte" ? <ElCorteDemo prefix="elcorte" />
            : demo === "abogado" ? <AbogadoDemo prefix="abogado" />
            : demo === "kchick" ? (
              <iframe
                src={KCHICK_PREVIEW_URL}
                title="Vista previa interactiva de K-CHICK"
                className="h-[min(78vh,900px)] min-h-[520px] w-full border-0 bg-[#0a0a0a]"
              />
            )
            : <EcoLimpioDemo />}
        </DemoModal>
      )}
    </div>
  );
}

function ArrowDownIcon(){ return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>; }
