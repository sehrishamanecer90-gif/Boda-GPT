import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Heart, Hotel, MapPin, Music, PartyPopper, Send, Sparkles, Utensils, X } from 'lucide-react';

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwOUJiXbEC7hqA483OiiQ-B_2tola_2B0SbomZMlpZfpSOkFKHHXUWi4vT9BH8v0TM1Nw/exec';
const weddingDate = new Date('2027-03-13T14:00:00+00:00');

const coupleImages = ['/imagen-1.jpeg', '/foto-2.jpeg', '/foto-3.jpeg', '/foto-4.jpeg', '/foto-5.jpeg', '/foto-6.jpeg'];
const hotelImages = [
  'https://www.hyattinclusivecollection.com/content/dam/hic/images/property/secrets/bahia-real/gallery/desktop/sebrc-exterior.jpg',
  'https://www.hyattinclusivecollection.com/content/dam/hic/images/property/secrets/bahia-real/gallery/desktop/sebrc-pool-ocean-view.jpg',
  'https://www.hyattinclusivecollection.com/content/dam/hic/images/property/secrets/bahia-real/gallery/desktop/sebrc-beach.jpg',
  'https://www.hyattinclusivecollection.com/content/dam/hic/images/property/secrets/bahia-real/gallery/desktop/sebrc-suite.jpg',
];
const fallbackHotelImages = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1800&q=85',
];

const slides = ['cover', 'hero', 'venue', 'details', 'rsvp', 'travel', 'gallery', 'farewell'];
const timeline = [
  { time: '14:00', title: 'Ceremonia', icon: Heart },
  { time: '15:00', title: 'Cóctel', icon: Sparkles },
  { time: '16:00', title: 'Comida', icon: Utensils },
  { time: '19:00', title: 'Fiesta', icon: PartyPopper },
  { time: '∞', title: 'After party', icon: Music, note: 'Hasta que el cuerpo aguante' },
];
const places = [
  { name: 'Secrets Bahía Real', top: '43%', left: '70%', url: 'https://www.google.com/maps/search/?api=1&query=Secrets+Bahia+Real+Corralejo' },
  { name: 'Dunas de Corralejo', top: '53%', left: '72%', url: 'https://www.google.com/maps/search/?api=1&query=Dunas+de+Corralejo' },
  { name: 'Isla de Lobos', top: '25%', left: '80%', url: 'https://www.google.com/maps/search/?api=1&query=Isla+de+Lobos+Fuerteventura' },
  { name: 'El Cotillo', top: '31%', left: '34%', url: 'https://www.google.com/maps/search/?api=1&query=El+Cotillo+Fuerteventura' },
  { name: 'Grandes Playas', top: '48%', left: '76%', url: 'https://www.google.com/maps/search/?api=1&query=Grandes+Playas+Corralejo' },
  { name: 'Restaurantes Corralejo', top: '36%', left: '68%', url: 'https://www.google.com/maps/search/?api=1&query=restaurantes+tipicos+Corralejo' },
  { name: 'Ajuy', top: '71%', left: '40%', url: 'https://www.google.com/maps/search/?api=1&query=Ajuy+Fuerteventura' },
  { name: 'Betancuria', top: '65%', left: '48%', url: 'https://www.google.com/maps/search/?api=1&query=Betancuria+Fuerteventura' },
];
const nearbyStays = [
  { name: 'Hotel Riu Palace Tres Islas', distance: '4–6 min en coche', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85' },
  { name: 'Barceló Corralejo Bay', distance: '5–8 min en coche', img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85' },
  { name: 'H10 Ocean Suites', distance: '6–9 min en coche', img: 'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&w=1000&q=85' },
  { name: 'Avanti Lifestyle Hotel', distance: '7–10 min en coche', img: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=85' },
];

function clamp(value, min, max) { return Math.min(Math.max(value, min), max); }

function Slide({ children, className = '' }) {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 1.02, filter: 'blur(14px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.98, filter: 'blur(14px)' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute inset-0 z-10 flex items-center justify-center px-4 sm:px-10 py-20 ${className}`}
    >
      {children}
    </motion.section>
  );
}

function Particles() {
  return (
    <div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden">
      {Array.from({ length: 18 }).map((_, i) => (
        <span key={i} className="gold-particle" style={{ left: `${5 + ((i * 13) % 90)}%`, bottom: `${(i * 7) % 45}%`, animationDelay: `${i * 0.42}s`, animationDuration: `${6 + (i % 5)}s` }} />
      ))}
    </div>
  );
}

function Shell({ children, active, setActive, canMoveNext = true, onExit }) {
  const audioRef = useRef(null);
  const [musicOn, setMusicOn] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const lastMove = useRef(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !musicOn) return;
    audio.volume = 0;
    audio.play().catch(() => {});
    let v = 0;
    const fade = setInterval(() => {
      v += 0.035;
      audio.volume = Math.min(v, 0.42);
      if (v >= 0.42) clearInterval(fade);
    }, 150);
    return () => clearInterval(fade);
  }, [musicOn]);

  const move = (direction) => {
    const now = Date.now();
    if (now - lastMove.current < 900) return;
    lastMove.current = now;
    if (direction > 0 && !canMoveNext) return;
    setActive((v) => clamp(v + direction, 0, slides.length - 1));
  };

  const handleWheel = (e) => { if (Math.abs(e.deltaY) > 35) move(e.deltaY > 0 ? 1 : -1); };
  const handleTouchEnd = (e) => {
    if (touchStart == null) return;
    const delta = touchStart - e.changedTouches[0].clientY;
    if (Math.abs(delta) > 55) move(delta > 0 ? 1 : -1);
    setTouchStart(null);
  };

  return (
    <div onWheel={handleWheel} onTouchStart={(e) => setTouchStart(e.touches[0].clientY)} onTouchEnd={handleTouchEnd} className="relative h-[100dvh] w-screen overflow-hidden bg-[#f7efe3] text-[#2f261f]">
      <audio ref={audioRef} loop preload="auto"><source src="/music.m4a" type="audio/mp4" /><source src="/music.m4a" type="audio/m4a" /></audio>
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,.85),transparent_35%),linear-gradient(135deg,#f8f0e4,#dfc7a8_55%,#c7a377)]" />
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.14] bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]" />
      <Particles />
      {children({ setMusicOn, musicOn, next: () => move(1), prev: () => move(-1) })}

      <div className="fixed top-4 left-4 right-4 z-50 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto rounded-full bg-white/25 border border-white/40 backdrop-blur-2xl shadow-2xl px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-[#534638]">S & A · 13.03.2027</div>
        <button onClick={() => { const a = audioRef.current; if (!a) return; if (a.paused) { setMusicOn(true); a.play().catch(() => {}); } else a.pause(); }} className="pointer-events-auto rounded-full bg-white/25 border border-white/40 backdrop-blur-2xl shadow-2xl px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-[#534638] flex items-center gap-2"><Music size={14} /> Música</button>
      </div>

      {active > 0 && <button onClick={() => move(-1)} className="hidden sm:flex fixed left-5 top-1/2 -translate-y-1/2 z-50 w-12 h-12 items-center justify-center rounded-full bg-white/25 border border-white/40 backdrop-blur-2xl shadow-xl"><ChevronLeft /></button>}
      {active < slides.length - 1 && <button onClick={() => move(1)} disabled={!canMoveNext} className={`hidden sm:flex fixed right-5 top-1/2 -translate-y-1/2 z-50 w-12 h-12 items-center justify-center rounded-full border border-white/40 backdrop-blur-2xl shadow-xl ${canMoveNext ? 'bg-white/25' : 'bg-white/10 opacity-40 cursor-not-allowed'}`}><ChevronRight /></button>}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex gap-2">{slides.map((s, i) => <button key={s} onClick={() => setActive(i)} className={`h-1.5 rounded-full transition-all ${active === i ? 'w-9 bg-[#b99356]' : 'w-2 bg-white/60'}`} />)}</div>
      {active === slides.length - 1 && <button onClick={onExit} className="fixed bottom-12 right-5 z-50 rounded-full bg-[#2f261f] text-white px-5 py-3 text-sm shadow-2xl">Salir</button>}
    </div>
  );
}

function EnvelopeSlide({ setMusicOn, goNext }) {
  const [opening, setOpening] = useState(false);
  const openEnvelope = () => {
    if (opening) return;
    setOpening(true);
    setMusicOn(true);
    setTimeout(goNext, 2300);
  };
  return (
    <Slide className="overflow-hidden bg-[#16110d]">
      <motion.div animate={opening ? { scale: 1.16, opacity: 0.22, filter: 'blur(8px)' } : { scale: 1, opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#f4e7d6_0%,#cfb089_42%,#6f563d_72%,#1c140d_100%)]" />
        <div className="absolute inset-0 opacity-25 bg-[url('https://www.transparenttextures.com/patterns/linen.png')]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,.42)_75%)]" />
      </motion.div>
      <AnimatePresence>{opening && <motion.div initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.25, delay: 0.65 }} className="absolute inset-0 z-0"><img src="/imagen-1.jpeg" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" /></motion.div>}</AnimatePresence>
      <motion.div animate={opening ? { scale: 1.22, y: -8, opacity: 0 } : { scale: 1, y: 0, opacity: 1 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }} className="relative z-20 w-full max-w-5xl px-4 text-center">
        <p className="mb-7 text-[10px] uppercase tracking-[0.52em] text-[#705c45] sm:text-xs">Invitación de boda</p>
        <motion.div animate={opening ? { scale: 1.9, y: -18 } : { scale: 1, y: 0 }} transition={{ duration: 2.05, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-[340px] sm:w-[620px]">
          <div className="relative overflow-hidden rounded-[1.4rem] shadow-[0_40px_120px_rgba(0,0,0,.42)]">
            <img src="/sobre-caja.png" alt="Sobre de invitación" className="block w-full h-auto object-contain" />
            <motion.div initial={false} animate={opening ? { y: '-68%', opacity: 1, scale: 1.02 } : { y: '12%', opacity: 0 }} transition={{ duration: 1.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="absolute left-[14%] right-[14%] bottom-[18%] h-[58%] rounded-[1rem] overflow-hidden shadow-[0_35px_80px_rgba(0,0,0,.38)] border border-white/50">
              <img src="/imagen-1.jpeg" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-white/10" />
              <div className="absolute bottom-4 left-4 right-4 text-left text-white"><p className="romantic-script text-3xl sm:text-5xl">Sehrish & Alejandro</p><p className="mt-1 text-[8px] sm:text-[10px] uppercase tracking-[0.34em] text-white/85">Donde el mar y el destino nos unieron</p></div>
            </motion.div>
            <motion.button onClick={openEnvelope} disabled={opening} whileTap={{ scale: 0.94 }} animate={opening ? { scale: 0.2, opacity: 0 } : { scale: [1, 1.04, 1] }} transition={opening ? { duration: 0.45 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} className="absolute left-1/2 top-[52%] z-30 h-14 w-14 sm:h-20 sm:w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-transparent" aria-label="Abrir invitación"><span className="sr-only">Abrir invitación</span></motion.button>
            <motion.div animate={opening ? { opacity: 0.9 } : { opacity: 0.25 }} transition={{ duration: 1 }} className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,.16),transparent_28%)]" />
          </div>
        </motion.div>
        <motion.div animate={opening ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }} className="mt-8 text-center"><div className="mx-auto mb-3 h-10 w-px bg-[#8d7458]/45" /><p className="text-[10px] uppercase tracking-[0.32em] text-[#6f5a43]">Toca el sello para abrir</p></motion.div>
      </motion.div>
      <AnimatePresence>{opening && <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.12, 0.8] }} transition={{ duration: 1.4, delay: 0.9 }} className="absolute inset-0 z-30 bg-[#0f0c09] pointer-events-none" />}</AnimatePresence>
    </Slide>
  );
}

function HeroSlide() {
  return <Slide className="overflow-hidden bg-[#0f0c09]"><motion.img src="/imagen-1.jpeg" initial={{ scale: 1.16 }} animate={{ scale: 1.04 }} transition={{ duration: 8, ease: 'easeOut' }} className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/18 to-black/15" /><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,transparent_0%,rgba(0,0,0,.42)_70%)]" /><motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.4 }} className="relative z-10 text-center text-white max-w-4xl mx-auto px-4"><p className="text-[10px] sm:text-xs uppercase tracking-[0.45em] mb-5 text-white/80">13 · 03 · 2027</p><h1 className="luxury-title text-6xl sm:text-8xl md:text-9xl leading-[0.88] drop-shadow-2xl">Sehrish<br />& Alejandro</h1><p className="romantic-script text-4xl sm:text-6xl text-[#f1dca9] mt-7 drop-shadow-xl">Donde el mar y el destino nos unieron</p><p className="mt-8 max-w-xl mx-auto text-sm sm:text-lg leading-relaxed text-white/85">Nos casamos y queremos invitaros a acompañarnos en un día que guardaremos para siempre.</p></motion.div></Slide>;
}

function VenueSlide() {
  const [idx, setIdx] = useState(0); const [fallback, setFallback] = useState(false); const images = fallback ? fallbackHotelImages : hotelImages;
  useEffect(() => { const t = setInterval(() => setIdx((v) => (v + 1) % images.length), 4200); return () => clearInterval(t); }, [images.length]);
  return <Slide className="overflow-hidden bg-[#1b1713]"><AnimatePresence mode="wait"><motion.img key={images[idx]} src={images[idx]} onError={() => setFallback(true)} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1.02 }} exit={{ opacity: 0, scale: 1 }} transition={{ duration: 1.4 }} className="absolute inset-0 h-full w-full object-cover" /></AnimatePresence><div className="absolute inset-0 bg-gradient-to-r from-black/78 via-black/34 to-transparent" /><div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" /><div className="relative z-10 w-full max-w-6xl grid md:grid-cols-[1.1fr_.9fr] gap-8 items-end"><motion.div initial={{ opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="text-white"><p className="uppercase tracking-[0.42em] text-xs text-[#f1dca9] mb-5">Corralejo · Fuerteventura</p><h2 className="luxury-title text-6xl sm:text-8xl leading-[0.9]">Secrets<br />Bahía Real</h2><p className="mt-7 text-base sm:text-xl leading-relaxed text-white/88 max-w-2xl">El evento tendrá lugar el <strong>13 de marzo de 2027 a las 14:00 h</strong>, en un entorno único del norte de la isla, donde el mar, la luz y la calma serán testigos de nuestro “sí, quiero”.</p></motion.div><motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .25 }} className="rounded-[2rem] border border-white/25 bg-white/12 backdrop-blur-2xl p-5 sm:p-7 text-white shadow-2xl"><MapPin className="text-[#f1dca9] mb-4" /><h3 className="editorial-serif text-3xl">Hotel de celebración</h3><p className="text-white/78 mt-3 leading-relaxed">Secrets Bahía Real Resort & Spa, Corralejo. Un enclave frente al Atlántico, con estética de resort luxury y vistas al mar.</p></motion.div></div></Slide>;
}

function DetailsSlide() {
  return <Slide className="bg-[radial-gradient(circle_at_50%_0%,#fffaf0,#e6d1b2_65%,#c49f70)] overflow-hidden"><div className="relative z-10 w-full max-w-6xl text-center"><p className="uppercase tracking-[0.42em] text-xs text-[#7b654c] mb-4">El gran día</p><h2 className="luxury-title text-5xl sm:text-7xl text-[#2f261f]">Ritmo de la celebración</h2><div className="mt-9 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">{timeline.map(({ time, title, icon: Icon, note }, i) => <motion.div key={title} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-[1.8rem] bg-white/25 border border-white/40 backdrop-blur-2xl p-4 sm:p-5 shadow-[0_20px_60px_rgba(0,0,0,0.08)]"><Icon className="mx-auto text-[#b99356] mb-3" size={24} /><div className="luxury-title text-3xl sm:text-4xl text-[#3c3026]">{time}</div><div className="mt-2 uppercase tracking-[0.18em] text-[10px] text-[#695846]">{title}</div>{note && <div className="mt-2 text-xs text-[#7b654c] italic">{note}</div>}</motion.div>)}</div><div className="mt-8 grid md:grid-cols-3 gap-4">{[{ icon: Sparkles, title: 'Dress code', text: 'Elegante. Brilla, pero sin eclipsar a los novios… demasiado.' }, { icon: PartyPopper, title: 'Actitud recomendada', text: 'Ganas de pasarlo bien, bailar, reír y crear recuerdos inolvidables.' }, { icon: Heart, title: 'Detalles adicionales', text: 'Mente abierta. Habrá sorpresas, momentos mágicos y alguna que otra risa inesperada.' }].map(({ icon: Icon, title, text }, i) => <motion.div key={title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35 + i * .12 }} className="rounded-[2rem] bg-white/30 border border-white/45 backdrop-blur-2xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] text-left"><Icon className="text-[#b99356] mb-4" /><h3 className="editorial-serif text-3xl text-[#2f261f]">{title}</h3><p className="mt-3 text-[#6b5845] leading-relaxed">{text}</p></motion.div>)}</div></div></Slide>;
}

function RSVPInput({ label, name, type = 'text', required = false }) { return <label className="block"><span className="text-[10px] uppercase tracking-[0.24em] text-[#7a6652]">{label}</span><input required={required} type={type} name={name} placeholder={label} className="input mt-2" /></label>; }
function RSVPSelect({ label, value, onChange, options, name, required = false }) { return <label className="block"><span className="text-[10px] uppercase tracking-[0.24em] text-[#7a6652]">{label}</span><select required={required} name={name} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className="input mt-2"><option value="">Seleccionar</option>{options.map((o) => <option key={o} value={o}>{o}</option>)}</select></label>; }
function WizardButtons({ onPrev, onNext, nextDisabled }) { return <div className="flex justify-between gap-3 pt-2">{onPrev ? <button type="button" onClick={onPrev} className="rounded-full bg-white/30 border border-white/40 px-5 py-3">Atrás</button> : <span />}{onNext && <button type="button" disabled={nextDisabled} onClick={onNext} className="rounded-full bg-[#2f261f] disabled:opacity-40 text-white px-6 py-3">Continuar</button>}</div>; }

function RSVPWizard({ onValidChange, onShowAccommodation }) {
  const [step, setStep] = useState(0), [attend, setAttend] = useState(''), [companions, setCompanions] = useState(0), [childrenCount, setChildrenCount] = useState(0), [hotelStay, setHotelStay] = useState(''), [status, setStatus] = useState('');
  useEffect(() => { onValidChange(status === 'enviado'); }, [status, onValidChange]);
  useEffect(() => { if (hotelStay === 'No') onShowAccommodation(true); }, [hotelStay, onShowAccommodation]);
  const submit = async (e) => { e.preventDefault(); setStatus('enviando'); const formData = new FormData(e.currentTarget); formData.append('fechaEnvio', new Date().toISOString()); try { await fetch(APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: formData }); setStatus('enviado'); } catch { setStatus('error'); } };
  const nextStep = () => { if (attend === 'No') setStep(4); else setStep((v) => clamp(v + 1, 0, 4)); };
  return <Slide className="bg-[radial-gradient(circle_at_50%_0%,#fffaf0,#e9d8bf_55%,#c8a474)] overflow-hidden"><div className="relative z-10 w-full max-w-4xl"><div className="mb-4 text-center"><p className="uppercase tracking-[0.42em] text-xs text-[#7b654c] mb-3">RSVP</p><h2 className="luxury-title text-5xl sm:text-7xl text-[#2f261f]">Confirmad vuestra asistencia</h2><p className="mt-3 text-[#6b5845]">Hasta enviar el formulario, la presentación no avanzará a la siguiente pantalla.</p></div><form onSubmit={submit} className="rounded-[2rem] border border-white/45 bg-white/25 backdrop-blur-2xl shadow-[0_30px_100px_rgba(0,0,0,0.14)] p-5 sm:p-8"><div className="flex justify-center gap-2 mb-6">{[0,1,2,3,4].map((i)=><span key={i} className={`h-1.5 rounded-full transition-all ${step===i?'w-10 bg-[#b99356]':'w-3 bg-white/70'}`} />)}</div><AnimatePresence mode="wait">
    {step === 0 && <motion.div key="s1" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} className="grid gap-4"><div className="grid sm:grid-cols-3 gap-4"><RSVPInput label="Nombre y apellidos" name="nombre" required /><RSVPInput label="Teléfono" name="telefono" /><RSVPInput label="Email" name="email" type="email" /></div><RSVPSelect label="¿Asistirás a nuestra boda?" name="asistencia" value={attend} onChange={setAttend} required options={['Sí', 'No']} /><WizardButtons onNext={nextStep} nextDisabled={!attend} /></motion.div>}
    {step === 1 && <motion.div key="s2" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} className="grid gap-4"><RSVPSelect label="Número de acompañantes" name="numeroAcompanantes" value={String(companions)} onChange={(v)=>setCompanions(Number(v))} options={['0','1','2','3','4','5']} />{Array.from({ length: companions }).map((_, i) => <RSVPInput key={i} label={`Nombre acompañante ${i + 1}`} name={`acompanante_${i + 1}`} />)}<WizardButtons onPrev={()=>setStep(0)} onNext={()=>setStep(2)} /></motion.div>}
    {step === 2 && <motion.div key="s3" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} className="grid gap-4"><RSVPSelect label="Número de niños" name="numeroNinos" value={String(childrenCount)} onChange={(v)=>setChildrenCount(Number(v))} options={['0','1','2','3','4','5']} />{Array.from({ length: childrenCount }).map((_, i) => <div key={i} className="grid sm:grid-cols-3 gap-3 rounded-2xl bg-white/20 border border-white/30 p-3"><RSVPInput label={`Nombre niño/a ${i + 1}`} name={`nino_nombre_${i + 1}`} /><RSVPInput label="Edad" name={`nino_edad_${i + 1}`} /><RSVPSelect label="¿Necesita trona?" name={`nino_trona_${i + 1}`} value="" onChange={()=>{}} options={['Sí', 'No']} /></div>)}<WizardButtons onPrev={()=>setStep(1)} onNext={()=>setStep(3)} /></motion.div>}
    {step === 3 && <motion.div key="s4" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} className="grid gap-4"><textarea name="banquete" placeholder="Intolerancias, alergias, menú vegetariano/vegano u observaciones alimentarias" className="input min-h-[105px]" /><div className="grid sm:grid-cols-2 gap-4"><RSVPSelect label="¿Necesitas transporte?" name="transporte" value="" onChange={()=>{}} options={['Sí', 'No', 'No lo sé aún']} /><RSVPSelect label="¿Te alojarás en el hotel?" name="alojamientoHotel" value={hotelStay} onChange={setHotelStay} options={['Sí', 'No', 'Pendiente']} /></div>{hotelStay === 'No' && <button type="button" onClick={()=>onShowAccommodation(true)} className="rounded-full bg-white/35 border border-white/45 px-5 py-3 text-[#3d3026]">Ver alojamientos cercanos fuera del hotel</button>}<WizardButtons onPrev={()=>setStep(2)} onNext={()=>setStep(4)} /></motion.div>}
    {step === 4 && <motion.div key="s5" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} className="text-center grid gap-4"><p className="text-[#6b5845] leading-relaxed">{attend === 'No' ? 'Gracias por avisarnos. Os tendremos presentes en este día tan especial.' : 'Gracias por ayudarnos a organizar este día. Solo queda enviar la confirmación.'}</p><button type="submit" className="mx-auto rounded-full bg-[#2f261f] text-white px-8 py-4 shadow-2xl flex items-center gap-2"><Send size={18} /> Enviar formulario</button>{status === 'enviando' && <p className="text-[#7b654c]">Enviando...</p>}{status === 'enviado' && <p className="text-[#5b7a52] flex justify-center items-center gap-2"><Check size={18}/> Respuesta recibida correctamente. Ya puedes continuar.</p>}{status === 'error' && <p className="text-red-700">No se ha podido enviar. Inténtalo de nuevo.</p>}<button type="button" onClick={()=>setStep(attend === 'No' ? 0 : 3)} className="underline text-[#6b5845]">Volver</button></motion.div>}
  </AnimatePresence></form></div></Slide>;
}

function TravelSlide({ showAccommodation, setShowAccommodation }) { const [openMap, setOpenMap] = useState(false); return <Slide className="bg-[radial-gradient(circle_at_50%_0%,#fffaf0,#e7d2b3_62%,#b99362)] overflow-hidden"><div className="relative z-10 w-full max-w-6xl grid md:grid-cols-[.9fr_1.1fr] gap-6 items-center"><div><p className="uppercase tracking-[0.42em] text-xs text-[#7b654c] mb-4">Fuerteventura</p><h2 className="luxury-title text-5xl sm:text-7xl text-[#2f261f]">Guía para invitados</h2><p className="mt-5 text-[#6b5845] leading-relaxed text-lg">Playas, excursiones, restaurantes y puntos clave para disfrutar de la isla.</p><button onClick={()=>setOpenMap(true)} className="mt-7 rounded-full bg-[#2f261f] text-white px-7 py-4 shadow-2xl inline-flex items-center gap-2"><MapPin size={18}/> Abrir mapa turístico</button></div><div className="relative h-[520px] rounded-[2.2rem] overflow-hidden border border-white/40 bg-white/25 backdrop-blur-2xl shadow-[0_35px_100px_rgba(0,0,0,.16)]"><div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/5/5f/Fuerteventura_map.png')] bg-contain bg-center bg-no-repeat opacity-35" /><div className="absolute inset-0 bg-gradient-to-br from-white/55 via-transparent to-[#b99362]/30" />{places.map((p, i) => <motion.a key={p.name} href={p.url} target="_blank" rel="noreferrer" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: .2 + i * .08 }} className="absolute -translate-x-1/2 -translate-y-1/2 group" style={{ top: p.top, left: p.left }}><span className="block w-5 h-5 rounded-full bg-[#b99356] border-2 border-white shadow-[0_0_25px_rgba(185,147,86,.9)]" /><span className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white/80 backdrop-blur px-3 py-1 text-[11px] text-[#3d3026] opacity-0 group-hover:opacity-100 transition">{p.name}</span></motion.a>)}</div></div><AnimatePresence>{openMap && <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"><motion.div initial={{scale:.94,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:.94,opacity:0}} className="relative w-full max-w-5xl h-[82dvh] rounded-[2rem] overflow-hidden bg-[#f7efe3] shadow-2xl"><button onClick={()=>setOpenMap(false)} className="absolute z-10 top-4 right-4 rounded-full bg-white/80 p-3 shadow-xl"><X /></button><iframe title="Mapa turístico Fuerteventura" src="https://www.google.com/maps?q=Secrets%20Bahia%20Real%20Corralejo%20Fuerteventura&output=embed" className="w-full h-full border-0" loading="lazy" /></motion.div></motion.div>}{showAccommodation && <AccommodationModal onClose={()=>setShowAccommodation(false)} />}</AnimatePresence></Slide>; }
function AccommodationModal({ onClose }) { return <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[85] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"><motion.div initial={{y:35,opacity:0}} animate={{y:0,opacity:1}} exit={{y:35,opacity:0}} className="relative w-full max-w-6xl max-h-[88dvh] overflow-y-auto rounded-[2.2rem] bg-[#f8efe2] p-5 sm:p-8 shadow-2xl"><button onClick={onClose} className="absolute top-4 right-4 rounded-full bg-white/80 p-3 shadow-xl"><X /></button><p className="uppercase tracking-[0.42em] text-xs text-[#7b654c] text-center mb-3">Corralejo</p><h3 className="luxury-title text-5xl sm:text-7xl text-center text-[#2f261f]">Alojamientos cercanos</h3><div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{nearbyStays.map((s)=> <div key={s.name} className="rounded-[1.8rem] overflow-hidden bg-white/45 border border-white/50 shadow-xl"><img src={s.img} className="h-44 w-full object-cover" /><div className="p-5"><Hotel className="text-[#b99356] mb-3" /><h4 className="editorial-serif text-2xl text-[#2f261f]">{s.name}</h4><p className="mt-2 text-sm text-[#6b5845]">{s.distance}</p></div></div>)}</div></motion.div></motion.div>; }
function GallerySlide() { const [main, setMain] = useState(0); useEffect(() => { const t = setInterval(()=>setMain((v)=>(v+1)%coupleImages.length), 3800); return ()=>clearInterval(t); }, []); return <Slide className="bg-[#120f0c] overflow-hidden"><AnimatePresence mode="wait"><motion.img key={coupleImages[main]} src={coupleImages[main]} initial={{ opacity: 0, scale: 1.12, filter: 'blur(8px)' }} animate={{ opacity: 1, scale: 1.04, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 1.0, filter: 'blur(8px)' }} transition={{ duration: 1.2 }} className="absolute inset-0 h-full w-full object-cover" /></AnimatePresence><div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/22 to-black/30" /><div className="relative z-10 w-full max-w-6xl"><div className="text-white max-w-2xl"><p className="uppercase tracking-[0.42em] text-xs text-[#f1dca9] mb-4">Galería</p><h2 className="luxury-title text-5xl sm:text-7xl">Pequeños instantes, grandes recuerdos</h2><p className="mt-5 text-white/78 leading-relaxed">Una galería cinematográfica con vuestras fotos, luz cálida y movimiento lento.</p></div><div className="mt-8 grid grid-cols-6 gap-2 sm:gap-3">{coupleImages.map((src, i)=><button key={src} onClick={()=>setMain(i)} className={`h-20 sm:h-28 rounded-2xl overflow-hidden border ${i===main?'border-[#f1dca9]':'border-white/25'} opacity-90`}><img src={src} className="h-full w-full object-cover" /></button>)}</div></div></Slide>; }
function FarewellSlide({ onExit }) { return <Slide className="bg-[radial-gradient(circle_at_50%_20%,#fffaf0,#dec29a_58%,#987348)] overflow-hidden"><motion.div animate={{ scale: [1, 1.12, 1], opacity: [.25,.55,.25] }} transition={{ duration: 5, repeat: Infinity }} className="absolute w-[680px] h-[680px] rounded-full bg-white/45 blur-3xl" /><div className="relative z-10 text-center max-w-3xl"><Sparkles className="mx-auto text-[#b99356] mb-6" size={44}/><h2 className="luxury-title text-5xl sm:text-8xl leading-[0.95] text-[#2f261f]">Gracias por formar parte de nuestra historia.</h2><p className="romantic-script text-4xl sm:text-6xl text-[#b99356] mt-7">Nos vemos muy pronto</p><p className="mt-5 text-[#6b5845] text-lg">En un día que recordaremos para siempre.</p><button onClick={onExit} className="mt-9 rounded-full bg-[#2f261f] text-white px-8 py-4 shadow-2xl">Salir de la presentación</button></div></Slide>; }

export default function App() {
  const [active, setActive] = useState(0); const [rsvpDone, setRsvpDone] = useState(false); const [showAccommodation, setShowAccommodation] = useState(false); const current = useMemo(() => slides[active], [active]); const canMoveNext = active !== 4 || rsvpDone;
  return <><style>{`@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@400;500;700&family=Cormorant+Garamond:wght@300;400;600;700&family=Parisienne&display=swap');*{box-sizing:border-box}html,body,#root{margin:0;width:100%;height:100%;background:#f7efe3;overflow:hidden;-webkit-font-smoothing:antialiased}body{font-family:Inter,system-ui,sans-serif}.luxury-title{font-family:'Bodoni Moda',serif;letter-spacing:-.045em}.editorial-serif{font-family:'Cormorant Garamond',serif}.romantic-script{font-family:'Parisienne',cursive}.input{width:100%;border-radius:1.15rem;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.28);backdrop-filter:blur(18px);padding:1rem;color:#3d3026;outline:none;box-shadow:0 14px 35px rgba(0,0,0,.05)}.input::placeholder{color:rgba(61,48,38,.48)}.input:focus{border-color:#b99356;box-shadow:0 0 0 4px rgba(185,147,86,.16)}.gold-particle{position:absolute;width:5px;height:5px;border-radius:999px;background:rgba(255,224,166,.85);box-shadow:0 0 24px rgba(255,224,166,.9);animation:floatParticle 7s infinite ease-in-out}@keyframes floatParticle{0%{transform:translateY(40px) scale(.5);opacity:0}25%{opacity:1}70%{opacity:.9}100%{transform:translateY(-210px) scale(1.4);opacity:0}}@media(max-width:640px){.luxury-title{letter-spacing:-.055em}.input{padding:.92rem}}`}</style><Shell active={active} setActive={setActive} canMoveNext={canMoveNext} onExit={() => { window.location.href = 'about:blank'; }}>{({ setMusicOn, next }) => <AnimatePresence mode="wait">{current === 'cover' && <EnvelopeSlide key="cover" setMusicOn={setMusicOn} goNext={next} />}{current === 'hero' && <HeroSlide key="hero" />}{current === 'venue' && <VenueSlide key="venue" />}{current === 'details' && <DetailsSlide key="details" />}{current === 'rsvp' && <RSVPWizard key="rsvp" onValidChange={setRsvpDone} onShowAccommodation={setShowAccommodation} />}{current === 'travel' && <TravelSlide key="travel" showAccommodation={showAccommodation} setShowAccommodation={setShowAccommodation} />}{current === 'gallery' && <GallerySlide key="gallery" />}{current === 'farewell' && <FarewellSlide key="farewell" onExit={() => { window.location.href = 'about:blank'; }} />}</AnimatePresence>}</Shell></>;
}
