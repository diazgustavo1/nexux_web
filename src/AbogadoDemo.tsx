import React, { useState } from "react";
import {
  Scale, Clock, MapPin, Phone, Mail, ArrowRight, CheckCircle2,
  ShieldCheck, FileText, Users, MessageCircle, ChevronDown, Star,
  Briefcase, HeartHandshake, Gavel, CarFront, ScrollText, Building2, Menu, X, Award, Sparkles
} from "lucide-react";
import heroUrl from "./assets/abogado-hero.webp";
import estatuaUrl from "./assets/abogado-justicia.webp";

type Consulta = { nombre: string; telefono: string; tipo: string; mensaje: string; creado: string };

const areas = [
  { icon: ScrollText, title: "Derecho Civil", desc: "Cuando un acuerdo, un daño o un conflicto cotidiano necesita una solución justa y en regla.", items: ["Daños y perjuicios", "Contratos y reclamos", "Mediaciones y acuerdos"] },
  { icon: Briefcase, title: "Derecho Laboral", desc: "Defendemos tu trabajo y tus derechos, con la claridad que necesitás para tomar decisiones.", items: ["Despidos e indemnizaciones", "Trabajo no registrado", "Accidentes laborales"] },
  { icon: HeartHandshake, title: "Derecho de Familia", desc: "Acompañamiento cercano y respetuoso en los momentos más sensibles de tu vida.", items: ["Divorcios y acuerdos", "Cuota alimentaria", "Cuidado personal y visitas"] },
  { icon: Gavel, title: "Derecho Penal", desc: "Una defensa seria, estratégica y comprometida con tus garantías en cada instancia.", items: ["Defensa penal", "Denuncias y querellas", "Excarcelaciones"] },
  { icon: CarFront, title: "Accidentes y ART", desc: "Que un accidente no se convierta en otro problema: gestionamos tu reclamo de principio a fin.", items: ["Accidentes de tránsito", "Reclamos ante ART", "Indemnizaciones"] },
  { icon: Building2, title: "Sucesiones y Contratos", desc: "Ordenamos lo importante para tu familia y tu patrimonio, sin vueltas ni letra chica.", items: ["Sucesiones", "Testamentos", "Contratos y locaciones"] },
];

const beneficios = [
  { icon: MessageCircle, title: "Primera consulta sin cargo", text: "Contanos tu caso sin compromiso. Escuchamos, evaluamos y te decimos con honestidad qué camino conviene." },
  { icon: FileText, title: "Honorarios claros, sin sorpresas", text: "Antes de avanzar sabés cuánto va a costar, cómo se paga y qué incluye cada etapa. Todo por escrito." },
  { icon: Users, title: "Acompañamiento en todo el proceso", text: "No te dejamos solo con papeles y plazos. Te explicamos cada paso en un lenguaje que se entiende." },
  { icon: ShieldCheck, title: "Atención personalizada", text: "Tu caso lo sigue una persona, no un sistema. Conocemos tu historia y respondemos cuando nos necesitás." },
];

const pasos = [
  { n: "01", title: "Contanos tu caso", text: "Escribinos por el formulario o por WhatsApp. Contanos qué pasó, sin tecnicismos y a tu ritmo." },
  { n: "02", title: "Analizamos y te proponemos una estrategia", text: "Revisamos la documentación, evaluamos las opciones y te presentamos un plan claro y realista." },
  { n: "03", title: "Te acompañamos hasta resolverlo", text: "Gestionamos, negociamos o litigamos según lo que tu caso necesite, y te mantenemos al tanto." },
];

const testimonios = [
  { nombre: "Mariana G.", caso: "Reclamo laboral", texto: "Me explicaron todo con una paciencia enorme. Sabía en qué etapa estaba mi caso y nunca me sentí sola en el proceso.", estrellas: 5 },
  { nombre: "Carlos y Lucía R.", caso: "Sucesión familiar", texto: "Un tema delicado, resuelto con mucho respeto y orden. Nos dieron tranquilidad en un momento muy difícil para la familia.", estrellas: 5 },
  { nombre: "Diego M.", caso: "Accidente de tránsito", texto: "Se ocuparon de todo: la ART, los papeles, los plazos. Yo solo tuve que enfocarme en recuperarme.", estrellas: 5 },
];

const faqs = [
  { q: "¿Cuánto cuesta una consulta?", a: "La primera consulta es sin cargo. Después, te enviamos una propuesta clara con honorarios, formas de pago y alcance del trabajo, para que decidas con toda la información." },
  { q: "¿Cuánto tarda un caso?", a: "Depende del tipo de caso y de la vía que convenga: un acuerdo puede resolverse en semanas, mientras que un juicio lleva más tiempo. En la primera entrevista te damos un panorama realista y honesto." },
  { q: "¿Qué documentos necesito para empezar?", a: "Con tu DNI y todo lo que tengas relacionado con el caso alcanza para empezar: contratos, mensajes, fotos, informes médicos o notificaciones. Si falta algo, te decimos exactamente qué conseguir." },
  { q: "¿Atienden online?", a: "Sí. Atendemos de forma presencial y online, por videollamada o WhatsApp. Si estás en otra ciudad o tenés horarios complicados, nos adaptamos." },
];

const shellStyle = { boxSizing: "border-box" as const, paddingTop: "var(--safe-area-inset-top)" };

export default function AbogadoDemo({ prefix = "abogado" }: { prefix?: string }) {
  const id = (name: string) => `${prefix}-${name}`;
  const [menu, setMenu] = useState(false);
  const [faqAbierta, setFaqAbierta] = useState<number | null>(0);
  const [form, setForm] = useState<Consulta>({ nombre: "", telefono: "", tipo: "Derecho Civil", mensaje: "", creado: "" });
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<{ ok: boolean; texto: string } | null>(null);

  const cambiar = (campo: keyof Consulta, valor: string) => setForm({ ...form, [campo]: valor });

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!form.nombre.trim() || !form.telefono.trim() || !form.mensaje.trim()) {
      setResultado({ ok: false, texto: "Completá nombre, teléfono y un breve mensaje para que podamos ayudarte." });
      return;
    }
    setEnviando(true);
    setResultado(null);
    // Demo de portfolio: la consulta se valida y se muestra, pero no sale del navegador.
    await new Promise((resolve) => window.setTimeout(resolve, 600));
    setResultado({ ok: true, texto: `¡Listo, ${form.nombre.trim()}! Esta es una demo: la consulta se validó pero no se envió a ningún servicio real.` });
    setForm({ nombre: "", telefono: "", tipo: "Derecho Civil", mensaje: "", creado: "" });
    setEnviando(false);
  }

  return (
    <div data-safe-area-inset-root style={shellStyle} className="abogado-demo min-h-screen w-full overflow-x-clip bg-[var(--surface)] text-[var(--ink)]">
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-40 border-b border-white/10 bg-[#071323]/95 text-white shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href={`#${id("inicio")}`} className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center border border-[#c39a3b] bg-[#0a1c33] text-[#e4c87a]"><Scale size={24} /></span>
            <span className="leading-none"><span className="font-serif-display block text-lg font-bold tracking-wide sm:text-xl">ESTUDIO JURÍDICO</span><span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#e4c87a]">Confianza · Claridad · Compromiso</span></span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold lg:flex">
            <a href={`#${id("areas")}`} className="hover:text-[#e4c87a]">Áreas de práctica</a><a href={`#${id("por-que")}`} className="hover:text-[#e4c87a]">Por qué elegirnos</a><a href={`#${id("como-trabajamos")}`} className="hover:text-[#e4c87a]">Cómo trabajamos</a><a href={`#${id("preguntas")}`} className="hover:text-[#e4c87a]">Preguntas frecuentes</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href={`#${id("contacto")}`} className="hidden rounded-sm bg-[#c39a3b] px-4 py-2.5 text-sm font-bold text-[#071323] hover:bg-[#e4c87a] sm:inline-flex">Consulta gratuita</a>
            <button onClick={() => setMenu(!menu)} aria-label={menu ? "Cerrar menú" : "Abrir menú"} className="grid h-10 w-10 place-items-center border border-white/25 lg:hidden">{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && <nav className="border-t border-white/10 px-4 pb-5 pt-3 lg:hidden"><div className="grid gap-1 text-sm font-semibold"><a onClick={() => setMenu(false)} href={`#${id("areas")}`} className="py-2">Áreas de práctica</a><a onClick={() => setMenu(false)} href={`#${id("por-que")}`} className="py-2">Por qué elegirnos</a><a onClick={() => setMenu(false)} href={`#${id("como-trabajamos")}`} className="py-2">Cómo trabajamos</a><a onClick={() => setMenu(false)} href={`#${id("preguntas")}`} className="py-2">Preguntas frecuentes</a><a onClick={() => setMenu(false)} href={`#${id("contacto")}`} className="mt-2 inline-flex w-fit bg-[#c39a3b] px-4 py-3 text-[#071323]">Consulta gratuita</a></div></nav>}
      </header>

      <main>
        {/* HERO */}
        <section id={id("inicio")} className="bg-[#071323] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
            <div>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#e4c87a]"><span className="h-px w-10 bg-[#c39a3b]" /> Estudio jurídico en Argentina</div>
              <h1 className="font-serif-display mt-5 text-[clamp(2.35rem,7vw,4.3rem)] font-semibold leading-[1.02]">Defendemos tus derechos con <em className="text-[#e4c87a] not-italic underline decoration-[#c39a3b] decoration-2 underline-offset-8">experiencia</em> y compromiso</h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">Cuando un problema legal aparece, lo último que necesitás es sentirte solo o confundido. Te escuchamos, te explicamos cada paso en palabras simples y trabajamos para lograr el mejor resultado posible para tu caso.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={`#${id("contacto")}`} className="inline-flex items-center justify-center gap-2 bg-[#c39a3b] px-6 py-3.5 font-bold text-[#071323] hover:bg-[#e4c87a]">Agendar consulta gratuita <ArrowRight size={18} /></a>
                <a href={`#${id("areas")}`} className="inline-flex items-center justify-center border border-white/35 px-6 py-3.5 font-bold hover:border-[#e4c87a] hover:text-[#e4c87a]">Ver áreas de práctica</a>
              </div>
              <div className="mt-9 grid grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-5">
                <div className="pr-3"><p className="font-serif-display text-2xl font-bold text-[#e4c87a] sm:text-4xl">+15</p><p className="mt-1 text-[11px] leading-4 text-slate-300 sm:text-sm">años de experiencia</p></div>
                <div className="px-3"><p className="font-serif-display text-2xl font-bold text-[#e4c87a] sm:text-4xl">+500</p><p className="mt-1 text-[11px] leading-4 text-slate-300 sm:text-sm">casos resueltos</p></div>
                <div className="pl-3"><p className="font-serif-display text-2xl font-bold text-[#e4c87a] sm:text-4xl">24 hs</p><p className="mt-1 text-[11px] leading-4 text-slate-300 sm:text-sm">tiempo de respuesta</p></div>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="absolute -left-3 -top-3 hidden h-24 w-24 border-l-2 border-t-2 border-[#c39a3b] sm:block" />
              <img src={heroUrl} alt="Abogado en su estudio jurídico" className="hero-frame aspect-[4/5] w-full object-cover sm:aspect-[5/5]" />
              <div className="absolute -bottom-4 left-4 right-4 flex items-center gap-3 bg-white p-4 text-[#071323] shadow-xl sm:left-6 sm:right-auto sm:max-w-[360px]">
                <span className="grid h-11 w-11 shrink-0 place-items-center bg-[#f2e7c9] text-[#8a6a18]"><Award size={24} /></span>
                <div><p className="text-sm font-extrabold">Atención humana, primero</p><p className="text-xs leading-5 text-slate-600">Tu caso importa. Y tu tranquilidad también.</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* QUÉ OFRECEMOS */}
        <section id={id("que-ofrecemos")} className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="gold-rule mx-auto" />
              <h2 className="font-serif-display mt-4 text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight text-[#0a1c33]">QUÉ OFRECEMOS</h2>
              <p className="mt-4 text-base leading-7 text-[var(--muted)]">Acompañamiento claro y cercano para resolver lo importante, sin vueltas ni letra chica.</p>
            </div>

            <div className="mt-12 grid items-center gap-6 lg:grid-cols-[1fr_1.05fr_1fr] lg:gap-8">
              <div className="order-2 flex flex-col gap-6 lg:order-1">
                <article className="card-hover border border-[var(--line)] bg-[var(--surface-2)] p-6 sm:p-7">
                  <span className="grid h-12 w-12 place-items-center bg-[#0a1c33] text-[#e4c87a]"><HeartHandshake size={24} /></span>
                  <h3 className="font-serif-display mt-5 text-2xl font-semibold text-[#0a1c33]">Divorcio</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Acompañamiento respetuoso y ordenado para cerrar una etapa y empezar otra con tranquilidad.</p>
                  <ul className="mt-5 border-t border-[var(--line)] pt-4">
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Divorcios y acuerdos</span></li>
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Cuota alimentaria</span></li>
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Cuidado personal y visitas</span></li>
                  </ul>
                </article>
                <article className="card-hover border border-[var(--line)] bg-[var(--surface-2)] p-6 sm:p-7">
                  <span className="grid h-12 w-12 place-items-center bg-[#0a1c33] text-[#e4c87a]"><CarFront size={24} /></span>
                  <h3 className="font-serif-display mt-5 text-2xl font-semibold text-[#0a1c33]">Accidentes</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Que un accidente no se convierta en otro problema: gestionamos tu reclamo de principio a fin.</p>
                  <ul className="mt-5 border-t border-[var(--line)] pt-4">
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Accidentes de tránsito</span></li>
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Reclamos ante ART</span></li>
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Indemnizaciones</span></li>
                  </ul>
                </article>
              </div>

              <figure className="order-1 m-0 flex items-center justify-center lg:order-2">
                <img src={estatuaUrl} alt="Estatua dorada de la Justicia con balanza y espada" className="mx-auto block h-auto w-full max-w-[300px] object-contain sm:max-w-[380px] lg:max-w-[440px]" />
              </figure>

              <div className="order-3 flex flex-col gap-6">
                <article className="card-hover border border-[var(--line)] bg-[var(--surface-2)] p-6 sm:p-7">
                  <span className="grid h-12 w-12 place-items-center bg-[#0a1c33] text-[#e4c87a]"><Briefcase size={24} /></span>
                  <h3 className="font-serif-display mt-5 text-2xl font-semibold text-[#0a1c33]">Reclamos de Dinero</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Cuando te deben dinero o un acuerdo no se cumple, trabajamos para que recuperes lo que te corresponde.</p>
                  <ul className="mt-5 border-t border-[var(--line)] pt-4">
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Daños y perjuicios</span></li>
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Contratos y reclamos</span></li>
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Mediaciones y acuerdos</span></li>
                  </ul>
                </article>
                <article className="card-hover border border-[var(--line)] bg-[var(--surface-2)] p-6 sm:p-7">
                  <span className="grid h-12 w-12 place-items-center bg-[#0a1c33] text-[#e4c87a]"><Building2 size={24} /></span>
                  <h3 className="font-serif-display mt-5 text-2xl font-semibold text-[#0a1c33]">Tierras y Propiedades</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Ordenamos lo importante para tu familia y tu patrimonio, sin vueltas ni letra chica.</p>
                  <ul className="mt-5 border-t border-[var(--line)] pt-4">
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Sucesiones</span></li>
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Testamentos</span></li>
                    <li className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">Contratos y locaciones</span></li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ÁREAS */}
        <section id={id("areas")} className="bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-2xl"><div className="gold-rule" /><p className="mt-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[#9a7a23]">Áreas de práctica</p><h2 className="font-serif-display mt-3 text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight text-[#0a1c33]">Un equipo para cada momento importante</h2><p className="mt-4 text-base leading-7 text-[var(--muted)]">Sea cual sea tu situación, hay un camino legal. Estas son las áreas en las que te podemos acompañar.</p></div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {areas.map(a => <article key={a.title} className="card-hover flex flex-col border border-[var(--line)] bg-[var(--surface-2)] p-6 sm:p-7"><span className="grid h-12 w-12 place-items-center bg-[#0a1c33] text-[#e4c87a]"><a.icon size={24} /></span><h3 className="font-serif-display mt-5 text-2xl font-semibold text-[#0a1c33]">{a.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-[var(--muted)]">{a.desc}</p><ul className="mt-5 border-t border-[var(--line)] pt-4">{a.items.map(i => <li key={i} className="flex items-start gap-2 py-1 text-sm font-semibold"><CheckCircle2 className="mt-0.5 shrink-0 text-[#b48e2f]" size={17} /><span className="[overflow-wrap:anywhere]">{i}</span></li>)}</ul></article>)}
            </div>
          </div>
        </section>

        {/* POR QUÉ */}
        <section id={id("por-que")} className="bg-[#0a1c33] text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div><div className="gold-rule" /><p className="mt-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[#e4c87a]">¿Por qué elegirnos?</p><h2 className="font-serif-display mt-3 text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight">La tranquilidad de estar bien representado</h2><p className="mt-5 leading-7 text-slate-300">Sabemos que buscar un abogado puede dar nervios. Por eso trabajamos con una regla simple: que siempre sepas dónde estás parado, qué viene después y cuánto cuesta.</p><div className="mt-8 flex items-center gap-3 border border-white/15 bg-white/5 p-5"><Sparkles className="shrink-0 text-[#e4c87a]" /><p className="text-sm leading-6"><strong>Promesa del estudio:</strong> ninguna pregunta es tonta y ninguna decisión se toma sin vos.</p></div></div>
            <div className="grid gap-4 sm:grid-cols-2">{beneficios.map((b, i) => <article key={b.title} className="border border-white/15 bg-[#102a4b] p-6"><span className="font-serif-display text-sm text-[#e4c87a]">0{i + 1}</span><span className="mt-4 grid h-11 w-11 place-items-center bg-[#c39a3b] text-[#071323]"><b.icon size={22} /></span><h3 className="mt-4 text-lg font-bold leading-6">{b.title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{b.text}</p></article>)}</div>
          </div>
        </section>

        {/* CÓMO TRABAJAMOS */}
        <section id={id("como-trabajamos")} className="bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="mx-auto max-w-2xl text-center"><div className="gold-rule mx-auto" /><p className="mt-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[#9a7a23]">Cómo trabajamos</p><h2 className="font-serif-display mt-3 text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight text-[#0a1c33]">Tres pasos, sin vueltas</h2></div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">{pasos.map(p => <article key={p.n} className="relative border border-[var(--line)] bg-[var(--surface-2)] p-7 pt-10"><span className="font-serif-display absolute -top-6 left-6 bg-[#c39a3b] px-3 py-1 text-lg font-bold text-[#071323]">{p.n}</span><h3 className="font-serif-display mt-2 text-2xl font-semibold text-[#0a1c33]">{p.title}</h3><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{p.text}</p></article>)}</div>
          </div>
        </section>

        {/* TESTIMONIOS */}
        <section className="bg-[#f2e7c9]/60">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><div className="gold-rule" /><p className="mt-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[#9a7a23]">Testimonios</p><h2 className="font-serif-display mt-3 text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight text-[#0a1c33]">Lo que dicen nuestros clientes</h2></div><p className="max-w-xs text-sm leading-6 text-[var(--muted)]">Historias reales de personas que llegaron con dudas y se fueron con una solución.</p></div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">{testimonios.map(t => <figure key={t.nombre} className="flex flex-col border border-[#d9c992] bg-white p-6 shadow-sm"><div className="flex gap-1 text-[#c39a3b]">{Array.from({ length: t.estrellas }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div><blockquote className="mt-4 flex-1 text-[15px] leading-7 text-slate-700">“{t.texto}”</blockquote><figcaption className="mt-6 border-t pt-4"><p className="font-bold text-[#0a1c33]">{t.nombre}</p><p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#9a7a23]">{t.caso}</p></figcaption></figure>)}</div>
          </div>
        </section>

        {/* FAQ */}
        <section id={id("preguntas")} className="bg-[var(--surface)]">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <div><div className="gold-rule" /><p className="mt-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[#9a7a23]">Preguntas frecuentes</p><h2 className="font-serif-display mt-3 text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight text-[#0a1c33]">Dudas comunes, respuestas claras</h2><p className="mt-4 leading-7 text-[var(--muted)]">Si tu pregunta no está acá, escribinos. Te respondemos en menos de 24 horas hábiles.</p><a href={`#${id("contacto")}`} className="mt-6 inline-flex items-center gap-2 font-bold text-[#0a1c33] underline decoration-[#c39a3b] decoration-2 underline-offset-8">Hacer una consulta <ArrowRight size={18} /></a></div>
            <div className="space-y-3">{faqs.map((f, i) => { const abierto = faqAbierta === i; return <div key={f.q} className="border border-[var(--line)] bg-[var(--surface-2)]"><button onClick={() => setFaqAbierta(abierto ? null : i)} aria-expanded={abierto} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold sm:px-6"><span className="[overflow-wrap:anywhere]">{f.q}</span><ChevronDown className={`shrink-0 text-[#b48e2f] transition-transform ${abierto ? "rotate-180" : ""}`} /></button>{abierto && <p className="border-t border-[var(--line)] px-5 py-5 text-sm leading-7 text-[var(--muted)] sm:px-6">{f.a}</p>}</div>; })}</div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id={id("contacto")} className="bg-[#071323] text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_0.85fr] lg:px-8">
            <div>
              <div className="gold-rule" /><p className="mt-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[#e4c87a]">Consulta gratuita</p><h2 className="font-serif-display mt-3 text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight">Contanos tu caso.<br />Te respondemos en 24 hs.</h2><p className="mt-4 max-w-xl leading-7 text-slate-300">Completá el formulario y contanos qué está pasando. Sin compromiso, sin letra chica y con la confidencialidad que tu caso merece.</p>
              <div className="mt-8 space-y-4">
                <div className="flex gap-3"><Phone className="mt-1 shrink-0 text-[#e4c87a]" /><div><p className="font-bold">Teléfono / WhatsApp</p><a className="text-slate-300 hover:text-white" href="tel:+541145678900">+54 11 4567-8900</a></div></div>
                <div className="flex gap-3"><Mail className="mt-1 shrink-0 text-[#e4c87a]" /><div><p className="font-bold">Correo</p><a className="break-all text-slate-300 hover:text-white" href="mailto:consultas@estudiojuridico.com.ar">consultas@estudiojuridico.com.ar</a></div></div>
                <div className="flex gap-3"><MapPin className="mt-1 shrink-0 text-[#e4c87a]" /><div><p className="font-bold">Estudio</p><p className="text-slate-300">Av. Corrientes 1234, 5° piso · Buenos Aires</p></div></div>
                <div className="flex gap-3"><Clock className="mt-1 shrink-0 text-[#e4c87a]" /><div><p className="font-bold">Horario de atención</p><p className="text-slate-300">Lunes a viernes, de 9 a 18 hs · Consultas online en todo el país</p></div></div>
              </div>
              <p className="mt-8 border-l-2 border-[#c39a3b] bg-white/5 p-4 text-sm leading-6 text-slate-300">Toda la información que compartas es confidencial. La primera consulta es sin cargo y sin obligación de contratar.</p>
            </div>
            <form onSubmit={enviar} className="bg-white p-6 text-[#14202f] shadow-2xl sm:p-8" aria-label="Formulario de consulta gratuita">
              <h3 className="font-serif-display text-2xl font-semibold text-[#0a1c33]">Quiero mi consulta gratuita</h3><p className="mt-2 text-sm text-slate-600">Completá tus datos y te contactamos.</p>
              <label className="mt-6 block text-sm font-bold" htmlFor={id("nombre")}>Nombre completo</label><input id={id("nombre")} required value={form.nombre} onChange={e => cambiar("nombre", e.target.value)} placeholder="Ej.: María Fernández" className="mt-2 w-full border border-slate-300 bg-white px-3 py-3" />
              <label className="mt-4 block text-sm font-bold" htmlFor={id("telefono")}>Teléfono / WhatsApp</label><input id={id("telefono")} required type="tel" value={form.telefono} onChange={e => cambiar("telefono", e.target.value)} placeholder="Ej.: 11 1234-5678" className="mt-2 w-full border border-slate-300 bg-white px-3 py-3" />
              <label className="mt-4 block text-sm font-bold" htmlFor={id("tipo")}>Tipo de caso</label><select id={id("tipo")} value={form.tipo} onChange={e => cambiar("tipo", e.target.value)} className="mt-2 w-full border border-slate-300 bg-white px-3 py-3"><option>Derecho Civil</option><option>Derecho Laboral</option><option>Derecho de Familia</option><option>Derecho Penal</option><option>Accidentes y ART</option><option>Sucesiones y Contratos</option><option>Otro / No estoy seguro</option></select>
              <label className="mt-4 block text-sm font-bold" htmlFor={id("mensaje")}>Contanos brevemente qué pasó</label><textarea id={id("mensaje")} required rows={5} value={form.mensaje} onChange={e => cambiar("mensaje", e.target.value)} placeholder="Contanos lo más importante de tu caso…" className="mt-2 w-full resize-y border border-slate-300 bg-white px-3 py-3" />
              <button type="submit" disabled={enviando} className="mt-5 flex w-full items-center justify-center gap-2 bg-[#c39a3b] px-5 py-3.5 font-bold text-[#071323] hover:bg-[#d5af4f] disabled:opacity-60">{enviando ? "Enviando tu consulta…" : "Quiero mi consulta gratuita"} <ArrowRight size={18} /></button>
              {resultado && <p role={resultado.ok ? "status" : "alert"} className={`mt-4 border p-3 text-sm leading-6 ${resultado.ok ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-amber-300 bg-amber-50 text-amber-900"}`}>{resultado.texto}</p>}
              <p className="mt-4 text-center text-xs text-slate-500">Demo interactiva: el formulario no envía consultas reales.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[#040c18] text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"><a href={`#${id("inicio")}`} className="flex items-center gap-3 text-white"><span className="grid h-10 w-10 place-items-center border border-[#c39a3b] text-[#e4c87a]"><Scale size={22} /></span><span className="font-serif-display text-lg font-bold">ESTUDIO JURÍDICO</span></a><p className="max-w-md text-sm leading-6">Atención presencial y online en todo el país. Primera consulta sin cargo.</p><p className="text-xs text-slate-500">© {new Date().getFullYear()} Estudio Jurídico. Todos los derechos reservados.</p></div>
      </footer>

      <a href="https://wa.me/5491145678900?text=Hola%2C%20quiero%20mi%20consulta%20gratuita" target="_blank" rel="noopener" aria-label="Abrir WhatsApp para una consulta gratuita" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition hover:scale-105"><MessageCircle size={28} fill="currentColor" /><span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#c39a3b]" /></a>
    </div>
  );
}
