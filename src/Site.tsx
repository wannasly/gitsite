import { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowUpRight, ArrowRight, ArrowDown, Menu, X, Check, Copy, Mail,
  Compass, Layers, Terminal, Cpu,
} from 'lucide-react';
import {
  motion, useReducedMotion, useMotionValue, useSpring,
  useScroll, useTransform, type Variants,
} from 'framer-motion';
import { CONTENT, languageUses, toolGroups } from './content';
import type { VariantProps } from './variants/types';

/* ------------------------------------------------------------------ *
 * Editorial layout · instrument controls · dark palette
 *   page #0E1116 · alt #141922 · card #171C26
 *   ink  #ECEFF5 · muted #9BA6BC · accent #4C6FE7 / #8DA6FF
 * ------------------------------------------------------------------ */

// framer's BezierDefinition is a readonly 4-tuple — annotate, don't `as const`
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const lineReveal: Variants = {
  hidden: { y: '110%' },
  visible: (i: number) => ({
    y: '0%',
    transition: { duration: 0.9, delay: 0.12 + i * 0.09, ease: EASE },
  }),
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.07, ease: EASE },
  }),
};

const onScroll = {
  initial: 'hidden' as const,
  whileInView: 'visible' as const,
  viewport: { once: true, margin: '-60px' },
  variants: fadeUp,
};

const SECTION_IDS = ['top', 'about', 'stack', 'projects', 'contact'];
const NAV_ICONS = [Compass, Layers, Terminal, Cpu, Mail];

/* ------------------------------------------------------------------ *
 * Small pieces
 * ------------------------------------------------------------------ */

function Label({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] ${className}`}>
      <span className="opacity-50">[</span> {children} <span className="opacity-50">]</span>
    </span>
  );
}

function Ticks({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <span className="absolute left-0 top-1/2 h-px w-2.5 -translate-y-1/2 bg-current opacity-40" />
      <span className="absolute left-1/2 top-0 h-2.5 w-px -translate-x-1/2 bg-current opacity-40" />
    </span>
  );
}

function Magnetic({
  children, className = '', href, ariaLabel,
}: { children: React.ReactNode; className?: string; href: string; ariaLabel?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 20);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 20);
  };

  return (
    <motion.a
      ref={ref} href={href} aria-label={ariaLabel}
      onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ x: sx, y: sy }} className={className}
    >
      {children}
    </motion.a>
  );
}

/* ------------------------------------------------------------------ *
 * Page
 * ------------------------------------------------------------------ */

export default function Site({ lang, setLang }: VariantProps) {
  const t = CONTENT[lang];
  const reduce = useReducedMotion();

  const [active, setActive] = useState('top');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => { for (const e of entries) if (e.isIntersecting) setActive(e.target.id); },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const copyToClipboard = useCallback(async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      window.clearTimeout(copyTimer.current);
      setCopiedId(id);
      copyTimer.current = window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  }, []);

  const heroRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 110, damping: 20 });
  const py = useSpring(my, { stiffness: 110, damping: 20 });
  const onHeroMove = (e: React.MouseEvent) => {
    if (reduce || !heroRef.current) return;
    const r = heroRef.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 8);
  };

  const tiltCard = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== 'mouse') return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.setProperty('--tilt-x', `${-y * 10}deg`);
    card.style.setProperty('--tilt-y', `${x * 12}deg`);
  };

  const { scrollYProgress } = useScroll();
  const railProgress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const langBtn = (code: 'ru' | 'en') => (
    <button
      key={code}
      onClick={() => setLang(code)}
      aria-pressed={lang === code}
      className={`min-h-11 cursor-pointer px-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
        lang === code ? 'font-bold text-[#ECEFF5]' : 'text-[#9BA6BC] hover:text-[#ECEFF5]'
      }`}
    >
      {code}
    </button>
  );

  return (
    <div className="grain min-h-screen bg-[#0E1116] font-manrope text-[#ECEFF5] antialiased">
      {/* one soft accent pool so the dark never reads as flat black */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-[-18rem] z-0 h-[640px] w-[900px] -translate-x-1/2 rounded-full bg-[#4C6FE7]/12 blur-[140px] animate-pulse-glow"
      />

      {/* ============================ TOP META BAR ============================ */}
      <div className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0E1116]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
          <a href="#top" className="flex h-14 shrink-0 items-center gap-2">
            <span className="font-inter text-[15px] font-black tracking-[-0.03em]">{t.brand}</span>
          </a>

          <div className="flex shrink-0 items-center gap-1">
            <div className="flex items-center rounded-full border border-white/12 bg-white/[0.04]">
              {langBtn('ru')}
              <span className="h-3 w-px bg-white/15" />
              {langBtn('en')}
            </div>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label={t.a11y.menu}
              className="ml-1 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/12 transition-colors hover:bg-[#ECEFF5] hover:text-[#0E1116] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
        <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="h-px w-full origin-left bg-[#4C6FE7]" />
      </div>

      {/* ============================ INSTRUMENT RAIL ============================ */}
      <nav aria-label={t.nav[0].label} className="fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 lg:block">
        <div className="relative flex flex-col gap-1 rounded-[22px] border border-white/12 bg-[#171C26]/80 p-2 shadow-[0_18px_50px_rgba(0,0,0,0.5)] backdrop-blur-md">
          {t.nav.map((link, i) => {
            const Icon = NAV_ICONS[i] ?? Compass;
            const on = active === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={on ? 'true' : undefined}
                className="group relative flex h-11 items-center gap-3 rounded-2xl px-3 transition-colors"
              >
                {on && (
                  <motion.span
                    layoutId="rail-pill"
                    className="absolute inset-0 rounded-2xl bg-[#ECEFF5]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon
                  className={`relative h-4 w-4 shrink-0 transition-colors ${
                    on ? 'text-[#0E1116]' : 'text-[#9BA6BC] group-hover:text-[#ECEFF5]'
                  }`}
                />
                <span
                  className={`relative max-w-0 overflow-hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 group-hover:max-w-[120px] ${
                    on ? 'max-w-[120px] text-[#0E1116]' : 'text-[#ECEFF5]'
                  }`}
                >
                  {link.label}
                </span>
              </a>
            );
          })}
          <div className="mt-1 flex items-center gap-2 px-3 pb-1 pt-2">
            <div className="h-px flex-1 bg-white/15">
              <motion.div style={{ width: railProgress }} className="h-px bg-[#4C6FE7]" />
            </div>
          </div>
        </div>
      </nav>

      {/* ============================ MOBILE DRAWER ============================ */}
      <div className={`fixed inset-0 z-50 lg:hidden ${menuOpen ? '' : 'pointer-events-none'}`} aria-hidden={!menuOpen}>
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          role="dialog" aria-modal="true" aria-label={t.nav[0].label}
          className={`absolute inset-y-0 right-0 flex w-[82%] max-w-sm flex-col bg-[#141922] p-6 shadow-2xl transition-transform duration-300 ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="font-inter text-lg font-black tracking-[-0.03em]">{t.brand}</span>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label={t.a11y.close}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/12"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col">
            {t.nav.map((link, i) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-white/10 py-4 font-inter text-2xl font-black tracking-[-0.03em]"
              >
                {link.label}
                <span className="font-mono text-[10px] font-normal tracking-widest text-[#9BA6BC]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* ============================ HERO ============================ */}
      <section
        id="top" ref={heroRef}
        onMouseMove={onHeroMove}
        onMouseLeave={() => { mx.set(0); my.set(0); }}
        className="relative z-10 scroll-mt-24 px-4 pb-16 pt-24 sm:px-8 sm:pt-28 lg:px-12 lg:pl-48"
      >
        <div className="mx-auto max-w-[1500px]">
          <div className="hero-layout relative">
            <h1 className="hero-title font-inter font-black uppercase tracking-[-0.045em]">
              {t.hero.titleLines.map((line, i) => (
                <span key={i} className="reveal-mask block">
                  <motion.span
                    className="block break-words"
                    style={{ fontSize: lang === 'ru' ? '8.45cqw' : '10.3cqw' }}
                    variants={lineReveal} custom={i} initial="hidden" animate="visible"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div aria-hidden="true" className="signal-deck" style={{ x: px, y: py }}>
              <div onPointerMove={tiltCard} className="signal-card route-card">
                <span>{lang === 'ru' ? 'Маршрутизация' : 'Routing'}</span>
                <svg viewBox="0 0 180 80" fill="none">
                  {[12, 40, 68].map(y => (
                    <g key={y}>
                      <path d={`M12 40 H55 C90 40 85 ${y} 120 ${y} H167`} stroke="currentColor" opacity=".38" strokeWidth="2" />
                      <path className="packet" d={`M12 40 H55 C90 40 85 ${y} 120 ${y} H167`} stroke="white" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="167" cy={y} r="5" fill="currentColor" />
                    </g>
                  ))}
                  <circle cx="12" cy="40" r="7" fill="white" />
                </svg>
              </div>
              <div onPointerMove={tiltCard} className="signal-card chain-card">
                <span>Web3</span>
                <svg viewBox="0 0 130 60" style={{ clipPath: "inset(0 3.1%)" }} fill="none" strokeLinejoin="round">
                  <defs>
                    <linearGradient id="block-wash">
                      <stop stopColor="#a5daff" stopOpacity="0" />
                      <stop offset=".5" stopColor="#a5daff" stopOpacity=".57" />
                    </linearGradient>
                    <clipPath id="block-outline">
                      <path d="M-16 -10 0 -20 16 -10V10L0 20 -16 10Z" />
                    </clipPath>
                  </defs>
                  <g className="blockchain">
                    {[21, 65, 109, 153].map((x, i) => (
                      <g key={x} transform={`translate(${x} 30)`}>
                        {i > 0 && <path d="M-29 0H-15" stroke="#90b1ff" strokeWidth="3" />}
                        <g className={i === 3 ? 'new-block' : undefined}>
                          <path d="M-16 -10 0 0V20L-16 10Z" fill="#5078d6" />
                          <path d="M16 -10 0 0V20L16 10Z" fill="#385cb3" />
                          <path d="M-16 -10 0 -20 16 -10 0 0Z" fill="#729af1" />
                          {i === 3 && (
                            <g clipPath="url(#block-outline)">
                              <rect className="block-wash" x="-52" y="-20" width="72" height="40" fill="url(#block-wash)" />
                            </g>
                          )}
                          <path d="M-16 -10 0 -20 16 -10V10L0 20 -16 10Z M-16 -10 0 0 16 -10 M0 0V20" stroke="#c3d6ff" strokeWidth="1.3" />
                        </g>
                      </g>
                    ))}
                  </g>
                </svg>
              </div>
              <div onPointerMove={tiltCard} className="signal-card task-card">
                <span>{lang === 'ru' ? 'Автоматизация' : 'Automation'}</span>
                <svg viewBox="0 0 180 42" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M17 21H164" opacity=".45" />
                  {[17, 90, 163].map(x => (
                    <g key={x} transform={`translate(${x} 21)`}>
                      <circle r="14" fill="#4262d4" />
                      <path pathLength="1" className="task-check" d="M-6 0 -2 4 6 -5" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  ))}
                </svg>
              </div>
            </motion.div>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <motion.p {...onScroll} custom={1} className="max-w-xl text-[15px] leading-relaxed text-[#C7CFDE] lg:col-span-6">
              {t.hero.lead}
            </motion.p>

            <motion.div {...onScroll} custom={2} className="flex flex-wrap items-center gap-4 lg:col-span-6 lg:justify-end">
              <Magnetic
                href="#projects" ariaLabel={t.hero.ctaPrimary}
                className="group inline-flex min-h-[56px] cursor-pointer items-center gap-3 rounded-full bg-[#ECEFF5] px-7 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0E1116] transition-colors hover:bg-[#4C6FE7] hover:text-white"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Magnetic>
              <a
                href="#contact"
                className="inline-flex min-h-[56px] cursor-pointer items-center gap-2 rounded-full border border-white/20 px-7 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors hover:border-[#ECEFF5] hover:bg-[#ECEFF5] hover:text-[#0E1116]"
              >
                {t.hero.ctaSecondary}
              </a>
            </motion.div>
          </div>

        </div>

        <motion.a
          href="#about" {...onScroll} custom={4}
          className="mt-12 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9BA6BC] transition-colors hover:text-[#ECEFF5] lg:inline-flex"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          {t.hero.scroll}
        </motion.a>
      </section>

      <ul className="topics relative z-10 mx-auto max-w-[1500px] px-4 sm:px-8 lg:pl-44 lg:pr-12">
        {t.marquee.map((topic, i) => (
          <motion.li
            key={topic}
            animate={reduce ? { y: 0 } : { y: [0, i % 2 ? 10 : -10, 0] }}
            transition={{ duration: 4.5, delay: i * 0.08, ease: 'easeInOut' }}
          >
            {topic}
          </motion.li>
        ))}
      </ul>

      {/* ============================ ABOUT ============================ */}
      <section id="about" className="relative z-10 scroll-mt-24 px-4 py-24 sm:px-8 lg:px-12 lg:pl-48">
        <div className="mx-auto max-w-[1500px]">
          <motion.div {...onScroll} className="mb-10 flex items-end justify-between gap-6">
            <div className="min-w-0">
              <h2 className="mt-3 break-words font-inter text-[clamp(2rem,5.4vw,4.2rem)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
                {t.about.sectionTitle}
              </h2>
            </div>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-12">
            <motion.div {...onScroll} className="relative rounded-[28px] border border-white/12 bg-[#171C26] p-7 sm:p-9 lg:col-span-7">
              <Ticks className="left-4 top-4 h-3 w-3 text-[#8DA6FF]" />
              <Label className="text-[#8DA6FF]">{t.about.bioLabel}</Label>
              <p className="mt-5 text-[16px] leading-relaxed text-[#C7CFDE] sm:text-[17px]">{t.about.bio}</p>
            </motion.div>

            <motion.div
              {...onScroll} custom={1}
              className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#4C6FE7] to-[#3B5BD9] p-7 text-white sm:p-9 lg:col-span-5"
            >
              <Label className="text-white/90">{t.about.focusLabel}</Label>
              <p className="mt-5 text-[15px] leading-relaxed text-white sm:text-[16px]">{t.about.focus}</p>
              <svg aria-hidden="true" viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-16 -right-10 h-48 w-48 opacity-25">
                <circle cx="100" cy="100" r="86" fill="none" stroke="#fff" strokeWidth="1" />
                <circle cx="100" cy="100" r="58" fill="none" stroke="#fff" strokeWidth="1" />
                <circle cx="100" cy="100" r="30" fill="none" stroke="#fff" strokeWidth="1" />
              </svg>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================ STACK ============================ */}
      <section id="stack" className="relative z-10 scroll-mt-24 bg-[#141922] px-4 py-24 sm:px-8 lg:px-12 lg:pl-48">
        <div className="mx-auto max-w-[1500px]">
          <motion.div {...onScroll} className="mb-10 flex items-end justify-between gap-6">
            <div className="min-w-0">
              <h2 className="mt-3 break-words font-inter text-[clamp(2rem,5.4vw,4.2rem)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
                {t.stack.sectionTitle}
              </h2>
            </div>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-12">
            <motion.div {...onScroll} className="rounded-[28px] border border-white/12 bg-[#0E1116] p-7 sm:p-9 lg:col-span-7">
              <Label className="text-[#8DA6FF]">{t.stack.languagesLabel}</Label>
              <dl className="mt-5 divide-y divide-white/10">
                {languageUses.map((language) => (
                  <div key={language.name} className="grid items-baseline gap-1 py-4 sm:grid-cols-[40%_1fr]">
                    <dt className="font-inter text-xl font-bold tracking-tight">{language.name}</dt>
                    <dd className="text-sm leading-relaxed text-[#C7CFDE]">{language[lang]}
                      {language.name === 'C/C++' && (lang === 'ru' ? ' · Оптимизация кода' : ' · Code optimization')}</dd>
                  </div>
                ))}
                <div className="grid items-baseline gap-1 py-4 sm:grid-cols-[40%_1fr]">
                  <dt className="font-inter text-xl font-bold tracking-tight">{lang === 'ru' ? 'Английский язык' : 'English'}</dt>
                  <dd className="text-sm text-[#C7CFDE]">{lang === 'ru' ? 'Продвинутый уровень' : 'Advanced'}</dd>
                </div>
              </dl>
            </motion.div>

            <motion.div {...onScroll} custom={1} className="rounded-[28px] border border-white/12 bg-[#0E1116] p-7 sm:p-9 lg:col-span-5">
              <Label className="text-[#8DA6FF]">{t.stack.toolsLabel}</Label>
              <dl className="mt-5 divide-y divide-white/10">
                {toolGroups.map((group) => (
                  <div key={group.en} className="py-4">
                    <dt className="mb-1 font-bold">{group[lang]}</dt>
                    <dd className="text-sm leading-6 text-[#C7CFDE]">{group.tools.join(' · ')}
                      {group.en === 'Networking' && (lang === 'ru' ? ' · Локальные сети' : ' · Local networks')}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================ PROJECTS ============================ */}
      <section id="projects" className="relative z-10 scroll-mt-24 px-4 py-24 sm:px-8 lg:px-12 lg:pl-48">
        <div className="mx-auto max-w-[1500px]">
          <motion.div {...onScroll} className="mb-10 flex items-end justify-between gap-6">
            <div className="min-w-0">
              <Label className="text-[#8DA6FF]">{t.projects.sectionLabel}</Label>
              <h2 className="mt-3 break-words font-inter text-[clamp(2rem,5.4vw,4.2rem)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
                {t.projects.sectionTitle}
              </h2>
            </div>
          </motion.div>

          <div className="border-t border-white/15">
            {t.projects.items.map((p, i) => (
              <motion.article
                key={p.id} {...onScroll} custom={i}
                className="group relative overflow-hidden border-b border-white/15"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-[#4C6FE7] transition-transform duration-500 group-hover:scale-x-100"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
                />
                <div className="relative grid gap-5 px-1 py-9 transition-colors duration-300 sm:py-11 lg:grid-cols-12 lg:gap-8 lg:px-6">
                  <div className="flex items-start gap-4 lg:col-span-5">
                    <span className="font-mono text-[11px] tracking-widest text-[#9BA6BC] transition-colors group-hover:text-white/80">
                      {p.index}
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9BA6BC] transition-colors group-hover:text-white/80">
                        {p.category}
                      </div>
                      <h3 className="mt-2 break-words font-inter text-[clamp(1.35rem,3.1vw,2.4rem)] font-black leading-[0.98] tracking-[-0.035em]">
                        {p.title}
                      </h3>
                      {p.href && (
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#8DA6FF] underline underline-offset-4 group-hover:text-white"
                        >
                          GitHub <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-[14px] leading-relaxed text-[#C7CFDE] transition-colors group-hover:text-white/90 lg:col-span-7">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-2 lg:col-span-12">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9BA6BC] transition-colors group-hover:border-white/50 group-hover:text-white/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ CONTACT ============================ */}
      <section id="contact" className="relative z-10 scroll-mt-24 bg-[#141922] px-4 py-24 sm:px-8 lg:px-12 lg:pl-48">
        <div className="mx-auto max-w-[1500px]">
          <motion.div {...onScroll} className="mb-10 flex items-end justify-between gap-6">
            <div className="min-w-0">
              <Label className="text-[#8DA6FF]">{t.contact.sectionLabel}</Label>
              <h2 className="mt-3 break-words font-inter text-[clamp(2rem,5.4vw,4.2rem)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
                {t.contact.sectionTitle}
              </h2>
            </div>
          </motion.div>

          <motion.p {...onScroll} className="mb-10 max-w-2xl text-[15px] leading-relaxed text-[#C7CFDE] sm:text-[16px]">
            {t.contact.lead}
          </motion.p>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {t.contact.items.map((c, i) => {
              const copied = copiedId === c.id;
              const inner = (
                <>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/15 text-[#8DA6FF] transition-colors group-hover:border-white/50 group-hover:text-white">
                      {c.id === 'linkedin' ? (
                        <span aria-hidden="true" className="font-inter text-lg font-black leading-none tracking-tight">in</span>
                      ) : c.id === 'mail' ? (
                        <Mail className="h-4 w-4" />
                      ) : c.id === 'tg' ? (
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                          <path d="M21.9 4.3 2.9 11.6c-1.1.4-1 1.1-.2 1.3l4.8 1.5 1.8 5.6c.2.6.4.8.8.8.4 0 .6-.2.8-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.2-.5-1.8-1.8-1.3Z" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 20 19" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                          <path d="M16.224 3.768a14.5 14.5 0 0 0-3.67-1.153c-.158.286-.343.67-.47.976a13.5 13.5 0 0 0-4.067 0c-.128-.306-.317-.69-.476-.976A14.4 14.4 0 0 0 3.868 3.77C1.546 7.28.916 10.703 1.231 14.077a14.7 14.7 0 0 0 4.5 2.306q.545-.748.965-1.587a9.5 9.5 0 0 1-1.518-.74q.191-.14.372-.293c2.927 1.369 6.107 1.369 8.999 0q.183.152.372.294-.723.437-1.52.74.418.838.963 1.588a14.6 14.6 0 0 0 4.504-2.308c.37-3.911-.63-7.302-2.644-10.309m-9.13 8.234c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.894 0 1.614.82 1.599 1.82.001 1-.705 1.82-1.6 1.82m5.91 0c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.893 0 1.614.82 1.599 1.82 0 1-.706 1.82-1.6 1.82" />
                        </svg>
                      )}
                    </span>
                    {c.href && (
                      <ArrowUpRight className="h-4 w-4 text-[#9BA6BC] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    )}
                  </div>
                  <span className="mt-7 font-inter text-[17px] font-black tracking-[-0.02em]">
                    {c.label}
                  </span>
                </>
              );

              const cls =
                'group flex min-h-[168px] cursor-pointer flex-col justify-between rounded-[24px] border border-white/12 bg-[#171C26] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#4C6FE7] hover:bg-[#4C6FE7] hover:text-white';

              return (
                <motion.div key={c.id} {...onScroll} custom={i} className="relative">
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className={cls + ' h-full'}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls + ' h-full'}>{inner}</div>
                  )}
                  <button
                    type="button"
                    className={c.copyValue ? 'group absolute inset-0 cursor-pointer rounded-[24px]' : 'group absolute bottom-3.5 right-3.5 cursor-pointer rounded-xl'}
                    aria-label={copied ? t.contact.copied : (lang === 'ru' ? 'Скопировать ' : 'Copy ') + c.label}
                    onClick={() => copyToClipboard(c.id, c.copyValue ?? c.value)}
                  >
                    <span className={`grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-[#171C26] text-[#C7CFDE] transition-colors group-hover:border-[#8DA6FF] group-hover:text-white ${c.copyValue ? 'absolute bottom-3.5 right-3.5' : ''}`}>
                      {copied ? <Check className="h-4 w-4 text-[#8DA6FF]" /> : <Copy className="h-4 w-4" />}
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ============================ FOOTER ============================ */}
      <footer className="relative z-10 border-t border-white/10 px-4 py-5 sm:px-8 lg:px-12 lg:pl-48">
        <div className="mx-auto max-w-[1500px] text-right font-mono text-[11px] leading-5 text-[#9BA6BC]">
          {t.footer.built}
        </div>
      </footer>
    </div>
  );
}
