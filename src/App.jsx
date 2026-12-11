import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Droplets,
  Globe,
  Layers,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Waves,
  X,
} from 'lucide-react';
import BubbleCanvas from './components/BubbleCanvas';
import { SITE_CONTENT } from './data/siteContent';

const App = () => {
  const [lang, setLang] = useState('zh');
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeProduct, setActiveProduct] = useState('water');
  const [productImageIndex, setProductImageIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState('');
  const [copiedField, setCopiedField] = useState('');

  const contactDialog = useRef(null);
  const t = SITE_CONTENT[lang];
  const currentProduct = t.products.items[activeProduct];
  const productImage = currentProduct.images[productImageIndex];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  useEffect(() => {
    if (modalOpen) contactDialog.current.showModal();
  }, [modalOpen]);

  const openContact = (trackLabel = '') => {
    setSelectedTrack(trackLabel || t.modal.tracks[0]);
    setModalOpen(true);
  };

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const mailtoHref = `mailto:yiqingquan@likeh2.com?subject=${encodeURIComponent(
    `[likeh2.com ${lang === 'zh' ? '咨询' : 'Inquiry'}] ${selectedTrack || t.modal.tracks[0]}`
  )}&body=${encodeURIComponent(
    lang === 'zh'
      ? `您好，我希望咨询【${selectedTrack || t.modal.tracks[0]}】相关现行产品参数与合作方案。\n\n称呼：\n联系电话/微信：\n需求简述：`
      : `Hello Yearn Spring team,\n\nI would like to inquire about [${selectedTrack || t.modal.tracks[0]}].\n\nName:\nCompany / Region:\nDetails:`
  )}`;

  return (
    <div className="min-h-screen bg-[#FAFCFD] text-slate-900 selection:bg-sky-500/20 selection:text-sky-900">
      {/* Floating Architectural Navigation */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          isScrolled ? 'pt-3 px-4 sm:px-6' : 'pt-5 px-4 sm:px-8'
        }`}
      >
        <nav
          className={`mx-auto transition-all duration-500 flex items-center justify-between ${
            isScrolled
              ? 'max-w-6xl glass-light rounded-full px-5 sm:px-7 py-2.5 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.12)]'
              : 'max-w-7xl px-2 py-2 bg-transparent'
          }`}
        >
          {/* Brand Lockup */}
          <a href="#" className="flex items-center gap-3 group">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center p-1 transition-colors ${
                isScrolled ? 'bg-slate-50 border border-slate-200/80' : 'bg-white/95 shadow-sm'
              }`}
            >
              <img
                src="./companylogo.webp"
                alt="怡氢泉 Yearn Spring"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`text-[16px] font-bold tracking-tight leading-none transition-colors ${
                  isScrolled ? 'text-slate-900' : 'text-white'
                }`}
              >
                {t.brand.name}
              </span>
              <span
                className={`text-[10px] font-mono-spec tracking-[0.22em] mt-1 transition-colors ${
                  isScrolled ? 'text-sky-600' : 'text-sky-300/90'
                }`}
              >
                {t.brand.enName}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-7">
            {t.nav.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`text-[13.5px] font-medium tracking-wide whitespace-nowrap transition-colors inline-flex items-center gap-1 ${
                  isScrolled
                    ? 'text-slate-600 hover:text-slate-950'
                    : 'text-slate-200/90 hover:text-white'
                }`}
              >
                <span>{item.name}</span>
                {item.external && <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
              aria-label={lang === 'zh' ? 'EN — Switch to English' : '中文 — 切换到中文'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono-spec font-medium transition-all border ${
                isScrolled
                  ? 'border-slate-200 text-slate-700 hover:border-slate-400 bg-white/80'
                  : 'border-white/20 text-white/90 hover:bg-white/10'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'zh' ? 'EN' : '中文'}</span>
            </button>

            <button
              type="button"
              onClick={() => openContact()}
              className={`hidden sm:inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[13px] font-semibold transition-all ${
                isScrolled
                  ? 'bg-slate-900 text-white hover:bg-sky-700 shadow-sm'
                  : 'bg-white text-slate-950 hover:bg-sky-50 shadow-lg shadow-black/20'
              }`}
            >
              <span>{t.navCta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuOpen ? 'mobile-navigation' : undefined}
              className={`lg:hidden p-2 rounded-full transition-colors ${
                isScrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-navigation" className="lg:hidden mt-3 mx-auto max-w-6xl glass-light rounded-3xl p-6 shadow-2xl border border-slate-200/80 animate-modal-in">
            <div className="flex flex-col space-y-3">
              {t.nav.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2.5 text-slate-800 font-semibold border-b border-slate-100 last:border-0"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </a>
              ))}
              <button
                type="button"
                onClick={() => openContact()}
                className="mt-2 w-full bg-slate-900 text-white py-3.5 rounded-2xl font-semibold text-sm"
              >
                {t.navCta}
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
      {/* SECTION 1: Full-Bleed Editorial Hero */}
      <section className="relative min-h-[96vh] flex flex-col justify-between bg-[#040D17] text-white overflow-hidden">
        {/* Studio Macro Caustic Photography + Deep Atmospheric Gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src="./editorial/hero-h2.webp"
            alt="Micro-nano hydrogen bubbles underwater sunlight caustics"
            className="w-full h-full object-cover object-center scale-[1.02] opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040D17]/95 via-[#061828]/72 to-[#040D17]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040D17] via-transparent to-[#040D17]/55" />
        </div>

        {/* Subtle Interactive 60fps Bubble Canvas */}
        <BubbleCanvas />

        {/* Main Hero Content */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-8 pt-36 pb-16 lg:pt-44 lg:pb-20 flex-1 flex flex-col justify-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-dark text-[11px] sm:text-xs font-mono-spec tracking-[0.18em] text-sky-200 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-tight leading-[1.12] text-white mb-7">
              <span className="block">{t.hero.titleLine1}</span>
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-cyan-300 to-emerald-300">
                {t.hero.titleLine2}
              </span>
            </h1>

            <p className="text-slate-300/95 text-base sm:text-lg lg:text-[19px] leading-[1.8] max-w-2xl font-normal mb-10">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-slate-950 font-semibold text-sm sm:text-[15px] hover:bg-sky-50 transition-all shadow-xl shadow-black/30 group"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={lang === 'en' ? './knowledge/index-en.html' : './knowledge/index.html'}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full glass-dark text-white font-medium text-sm sm:text-[15px] hover:bg-white/15 transition-all"
              >
                <BookOpen className="w-4 h-4 text-sky-300" />
                <span>{t.hero.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4 opacity-75" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Precision SSOT Metrics Strip */}
        <div className="relative z-10 border-t border-white/10 bg-[#040D17]/70 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {t.hero.metrics.map((m, i) => (
              <div key={i} className="border-l border-white/15 pl-4">
                <div className="font-mono-spec text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  {m.value}
                </div>
                <div className="text-xs text-slate-400 mt-1 leading-snug">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Four-Layer Scientific Clarity */}
      <section id="science" className="py-24 lg:py-32 px-6 sm:px-8 bg-[#FAFCFD] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="reveal grid lg:grid-cols-12 gap-12 lg:gap-16 items-end mb-16">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono-spec tracking-[0.2em] text-sky-700 font-semibold uppercase mb-4">
                {t.science.eyebrow}
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-slate-950 leading-[1.22] tracking-tight">
                {t.science.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-slate-600 text-[15.5px] leading-[1.85]">{t.science.lead}</p>
            </div>
          </div>

          {/* 4-Layer Evidence Architecture Grid */}
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {t.science.layers.map((layer) => (
              <div
                key={layer.step}
                className="group bg-white rounded-3xl p-7 border border-slate-200/80 hover:border-sky-300/90 hover:shadow-[0_20px_50px_-20px_rgba(14,165,233,0.18)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono-spec text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-100 px-3 py-1 rounded-full">
                      LAYER {layer.step}
                    </span>
                    <Layers className="w-4 h-4 text-slate-300 group-hover:text-sky-500 transition-colors" />
                  </div>
                  <div className="text-xs font-medium text-slate-400 mb-2">{layer.tag}</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{layer.title}</h3>
                  <p className="text-slate-600 text-sm leading-[1.75]">{layer.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500 leading-relaxed">
                  {layer.boundary}
                </div>
              </div>
            ))}
          </div>

          {/* Featured Science Documentary Series: Episode 1 */}
          <div
            id="hydrogen-series"
            className="reveal mb-12 rounded-[2.25rem] bg-gradient-to-br from-[#061423] via-[#092035] to-[#0B2D42] text-white p-7 sm:p-10 lg:p-12 border border-sky-400/15 shadow-[0_32px_80px_-28px_rgba(6,20,35,0.45)] scroll-mt-24"
          >
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Vertical 9:16 Cinema Frame */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-[300px] sm:max-w-[320px] rounded-[1.85rem] p-2.5 bg-white/[0.06] border border-white/15 shadow-2xl">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster="./videos/rethinking-hydrogen-ep01-poster.webp"
                    aria-label={t.science.videoSeries.title}
                    className="w-full aspect-[9/16] rounded-[1.35rem] bg-[#040D17] object-cover block"
                  >
                    <source src="./videos/rethinking-hydrogen-ep01.mp4" type="video/mp4" />
                    <track
                      kind="captions"
                      src="./videos/rethinking-hydrogen-ep01.vtt"
                      srcLang="zh-CN"
                      label="中文字幕"
                    />
                  </video>
                </div>
              </div>

              {/* Editorial Documentary Context */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono-spec tracking-[0.16em] text-sky-300 uppercase mb-3">
                  <PlayCircle className="w-4 h-4 text-cyan-300" />
                  <span>{t.science.videoSeries.eyebrow}</span>
                </div>

                <div className="inline-block text-[11px] font-mono-spec text-cyan-200/90 bg-white/[0.07] border border-white/10 px-3 py-1 rounded-full mb-4">
                  {t.science.videoSeries.badge}
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold text-white leading-tight mb-2">
                  {t.science.videoSeries.title}
                </h3>
                <p className="text-sky-200/90 text-sm sm:text-[15px] font-medium mb-4">
                  {t.science.videoSeries.hook}
                </p>
                <p className="text-slate-300 text-sm sm:text-[15px] leading-[1.85] mb-6">
                  {t.science.videoSeries.desc}
                </p>

                <div className="grid sm:grid-cols-2 gap-3 mb-7">
                  {t.science.videoSeries.highlights.map((h) => (
                    <div
                      key={h.tag}
                      className="rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-3"
                    >
                      <div className="font-mono-spec text-[11px] font-semibold text-cyan-300 mb-1">
                        {h.tag}
                      </div>
                      <div className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                        {h.text}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <a
                    href={t.science.videoSeries.ctaHref}
                    className="shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-950 font-semibold text-sm hover:bg-sky-50 transition-all group"
                  >
                    <span>{t.science.videoSeries.ctaText}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                  <span className="text-xs text-slate-400 leading-relaxed">
                    {t.science.videoSeries.note}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Physical Escape Spotlight Strip */}
          <div className="reveal rounded-[2rem] bg-gradient-to-br from-slate-900 via-[#0A1E33] to-[#0B2A3C] text-white p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl shadow-slate-900/10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono-spec text-cyan-300 tracking-wider uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PHYSICS FIRST · H₂ DIFFUSION</span>
              </div>
              <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-semibold mb-3">
                {t.science.pillTitle}
              </h3>
              <p className="text-slate-300 text-sm sm:text-[15px] leading-[1.85]">
                {t.science.pillBody}
              </p>
            </div>
            <a
              href="./knowledge/hydrogen-water-foil-pouch.html"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-950 font-semibold text-sm hover:bg-sky-50 transition-all group"
            >
              <span>{t.science.pillLinkText}</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 3: Dark Molecular Engineering Bento */}
      <section
        id="engineering"
        className="relative py-24 lg:py-32 px-6 sm:px-8 bg-[#050F1A] text-white overflow-hidden scroll-mt-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 w-[640px] h-[640px] rounded-full bg-sky-500/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-0 w-[520px] h-[520px] rounded-full bg-emerald-500/10 blur-[120px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="reveal max-w-3xl mb-16">
            <div className="text-xs font-mono-spec tracking-[0.2em] text-sky-400 font-semibold uppercase mb-4">
              {t.engineering.eyebrow}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.22] mb-5">
              {t.engineering.title}
            </h2>
            <p className="text-slate-400 text-base sm:text-[17px] leading-[1.8]">
              {t.engineering.subtitle}
            </p>
          </div>

          <div className="reveal grid lg:grid-cols-3 gap-6">
            {t.engineering.cards.map((card, idx) => (
              <div
                key={card.code}
                className="glass-dark rounded-[2rem] p-8 sm:p-9 flex flex-col justify-between hover:border-sky-400/40 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono-spec text-[11px] tracking-[0.16em] text-slate-400">
                      {card.code}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-sky-300 group-hover:scale-105 transition-transform">
                      {idx === 0 && <Droplets className="w-5 h-5" />}
                      {idx === 1 && <Waves className="w-5 h-5" />}
                      {idx === 2 && <Leaf className="w-5 h-5 text-emerald-300" />}
                    </div>
                  </div>

                  <div className="font-mono-spec text-3xl sm:text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-cyan-300 mb-4">
                    {card.metric}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                  <p className="text-slate-300/85 text-sm leading-[1.8] mb-8">{card.desc}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-5 border-t border-white/10">
                  {card.specs.map((sp) => (
                    <span
                      key={sp}
                      className="text-xs font-mono-spec px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-slate-200"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Flagship Product Showcase (Gallery Grade) */}
      <section id="products" className="py-24 lg:py-32 px-6 sm:px-8 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl">
              <div className="text-xs font-mono-spec tracking-[0.2em] text-sky-700 font-semibold uppercase mb-4">
                {t.products.eyebrow}
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-slate-950 leading-[1.22]">
                {t.products.title}
              </h2>
            </div>

            {/* Architectural Segmented Tab Control */}
            <div className="inline-flex flex-wrap sm:flex-nowrap bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/80 gap-1">
              {t.products.tabs.map((tab) => {
                const active = activeProduct === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveProduct(tab.id);
                      setProductImageIndex(0);
                    }}
                    className={`px-4 sm:px-5 py-3 rounded-xl text-left transition-all ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm ring-1 ring-slate-200/80'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono-spec text-[11px] font-semibold ${
                          active ? 'text-sky-600' : 'text-slate-400'
                        }`}
                      >
                        {tab.code}
                      </span>
                      <span className="text-sm font-bold whitespace-nowrap">{tab.label}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 pl-6 hidden sm:block">
                      {tab.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Stage */}
          <div className="reveal grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Editorial Square Photography Frame */}
            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-[2.25rem] border border-slate-200/80 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.16)]">
                <div className={`aspect-square overflow-hidden ${
                  activeProduct === 'water'
                    ? 'bg-gradient-to-br from-slate-50 via-sky-100 to-sky-200'
                    : activeProduct === 'bath'
                      ? 'bg-gradient-to-br from-slate-50 via-cyan-50 to-slate-200'
                      : 'bg-[#fafaf8]'
                }`}>
                  <img
                    key={productImage.name}
                    src={`./products/${productImage.name}.webp`}
                    srcSet={`./products/${productImage.name}-640.webp 640w, ./products/${productImage.name}.webp ${productImage.width}w`}
                    sizes="(min-width: 1280px) 580px, (min-width: 1024px) 45vw, 92vw"
                    alt={productImage.alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full ${activeProduct === 'bath' ? 'scale-[1.18] object-cover' : 'object-contain'}`}
                  />
                </div>
                <figcaption className="bg-[#061423] px-5 py-3 text-xs font-medium text-slate-100 sm:text-[13px]">
                  {productImage.alt}
                </figcaption>
              </figure>
              {currentProduct.images.length > 1 && (
                <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={lang === 'zh' ? '切换产品图片' : 'Select a product image'}>
                  {currentProduct.images.map((image, index) => (
                    <button
                      key={image.name}
                      type="button"
                      aria-pressed={index === productImageIndex}
                      onClick={() => setProductImageIndex(index)}
                      className={`min-h-11 rounded-full border px-4 text-xs font-semibold transition-colors ${
                        index === productImageIndex
                          ? 'border-slate-950 bg-slate-950 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-slate-950'
                      }`}
                    >
                      {image.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Verified Spec & Narrative Panel */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono-spec font-semibold tracking-[0.16em] text-sky-700 bg-sky-50 border border-sky-100 px-3.5 py-1.5 rounded-full self-start mb-5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{currentProduct.badge}</span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-slate-950 mb-2">
                {currentProduct.name}
              </h3>
              <div className="text-xs font-mono-spec text-slate-400 tracking-wide mb-6">
                {currentProduct.enSub}
              </div>

              <p className="text-slate-600 text-[15.5px] leading-[1.85] mb-8">
                {currentProduct.desc}
              </p>

              {/* 2x2 Verified Spec Grid */}
              <div className="grid sm:grid-cols-2 gap-3.5 mb-6">
                {currentProduct.specs.map((sp) => (
                  <div
                    key={sp.k}
                    className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 px-4 py-3.5"
                  >
                    <div className="text-[11px] font-medium text-slate-400 mb-1">{sp.k}</div>
                    <div className="font-mono-spec text-[13.5px] font-semibold text-slate-900">
                      {sp.v}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200/70 rounded-xl px-4 py-3 leading-relaxed mb-8">
                {currentProduct.note}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openContact(currentProduct.name)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-slate-950 text-white font-semibold text-sm hover:bg-sky-700 transition-all shadow-lg shadow-slate-900/15"
                >
                  <span>{currentProduct.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={currentProduct.secondaryLink.href}
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 rounded-full border border-slate-300 text-slate-700 font-semibold text-sm hover:border-slate-900 hover:text-slate-950 transition-all"
                >
                  <span>{currentProduct.secondaryLink.text}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Purchase, Rental & Partnerships */}
      <section
        id="partnership"
        className="py-24 lg:py-32 px-6 sm:px-8 bg-[#F4F7FA] border-y border-slate-200/70 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="reveal max-w-3xl mx-auto text-center mb-16">
            <div className="text-xs font-mono-spec tracking-[0.2em] text-sky-700 font-semibold uppercase mb-4">
              {t.partnership.eyebrow}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-slate-950 leading-[1.22] mb-4">
              {t.partnership.title}
            </h2>
            <p className="text-slate-600 text-[15.5px] leading-[1.8]">{t.partnership.subtitle}</p>
          </div>

          <div className="reveal grid lg:grid-cols-3 gap-6 items-stretch">
            {t.partnership.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-[2rem] p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                  tier.highlight
                    ? 'bg-[#061423] text-white shadow-[0_30px_70px_-25px_rgba(6,20,35,0.45)] ring-1 ring-sky-400/30'
                    : 'bg-white text-slate-900 border border-slate-200/80 hover:border-slate-300 shadow-sm'
                }`}
              >
                <div>
                  <div
                    className={`inline-block text-[11px] font-mono-spec font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-5 ${
                      tier.highlight
                        ? 'bg-sky-400/15 text-sky-300 border border-sky-400/25'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {tier.tag}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{tier.name}</h3>
                  <div className="flex items-baseline gap-1.5 mb-4">
                    <span className="font-mono-spec text-4xl font-bold tracking-tight">
                      {tier.price}
                    </span>
                    <span
                      className={`text-xs ${
                        tier.highlight ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {tier.unit}
                    </span>
                  </div>
                  <p
                    className={`text-sm leading-relaxed mb-7 ${
                      tier.highlight ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {tier.summary}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {tier.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <CheckCircle2
                          className={`w-4 h-4 mt-1 shrink-0 ${
                            tier.highlight ? 'text-sky-400' : 'text-emerald-600'
                          }`}
                        />
                        <span className={tier.highlight ? 'text-slate-200' : 'text-slate-700'}>
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openContact(tier.inquiryType)}
                  className={`w-full py-3.5 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all ${
                    tier.highlight
                      ? 'bg-white text-slate-950 hover:bg-sky-50'
                      : 'bg-slate-900 text-white hover:bg-sky-700'
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {tier.detailLabel && (
                  <a href={lang === 'en' ? './hydrogen-bath/studio-en.html' : './hydrogen-bath/studio.html'} className="mt-3 block text-center text-sm font-semibold text-sky-800 underline underline-offset-4">
                    {tier.detailLabel}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Open Knowledge & GEO Index Hub */}
      <section className="py-24 lg:py-28 px-6 sm:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="reveal max-w-3xl mb-14">
            <div className="text-xs font-mono-spec tracking-[0.2em] text-sky-700 font-semibold uppercase mb-4">
              {t.knowledgeHub.eyebrow}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-slate-950 leading-[1.25] mb-4">
              {t.knowledgeHub.title}
            </h2>
            <p className="text-slate-600 text-[15.5px] leading-[1.8]">{t.knowledgeHub.subtitle}</p>
          </div>

          <div className="reveal grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.knowledgeHub.cards.map((card) => (
              <a
                key={card.href}
                href={card.href}
                className="group rounded-3xl border border-slate-200/90 bg-[#FAFCFD] p-7 hover:bg-white hover:border-sky-400/70 hover:shadow-[0_20px_50px_-24px_rgba(14,165,233,0.22)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block font-mono-spec text-[11px] font-semibold text-sky-700 bg-sky-50 px-3 py-1 rounded-full mb-5">
                    {card.tag}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-800 transition-colors mb-3 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-[1.75] mb-6">{card.desc}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 group-hover:text-sky-700">
                  <span>{card.action}</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      </main>

      {/* SECTION 7: Architectural Footer */}
      <footer id="footer" className="bg-[#050F1A] text-slate-300 pt-20 pb-12 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-white p-1.5">
                  <img
                    src="./companylogo.webp"
                    alt="怡氢泉"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="text-lg font-bold text-white leading-none">{t.brand.name}</div>
                  <div className="text-[10px] font-mono-spec tracking-[0.22em] text-sky-400 mt-1">
                    {t.brand.enName}
                  </div>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-[1.85] max-w-md mb-5">
                {t.footer.desc}
              </p>
              <div className="inline-block text-xs font-medium text-sky-200/90 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5">
                {t.brand.slogan}
              </div>
            </div>

            {/* Links Column */}
            <div className="lg:col-span-3">
              <h4 className="text-xs font-mono-spec font-semibold uppercase tracking-[0.18em] text-slate-400 mb-5">
                {t.footer.col1Title}
              </h4>
              <ul className="space-y-3 text-sm">
                {t.footer.col1Links.map((lnk) => (
                  <li key={lnk.label}>
                    <a
                      href={lnk.href}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {lnk.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="lg:col-span-3">
              <h4 className="text-xs font-mono-spec font-semibold uppercase tracking-[0.18em] text-slate-400 mb-5">
                {t.footer.col2Title}
              </h4>
              <ul className="space-y-3.5 text-sm">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <a href="tel:+8618116421859" className="hover:text-white font-mono-spec">
                    {t.footer.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <a href="mailto:yiqingquan@likeh2.com" className="hover:text-white font-mono-spec">
                    {t.footer.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                  <span className="leading-relaxed text-slate-400">{t.footer.address}</span>
                </li>
              </ul>
            </div>

            {/* Official WeChat QR Column */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-center">
                <div className="text-xs font-semibold text-white mb-3">{t.footer.qrTitle}</div>
                <div className="w-32 max-w-full aspect-square mx-auto rounded-xl overflow-hidden bg-white p-1.5">
                  <img
                    src="./wechat-qr.webp"
                    alt="怡氢泉官方微信二维码"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-2.5 leading-snug">
                  {t.footer.qrCaption}
                </p>
              </div>
            </div>
          </div>

          {/* Compliance Boundary & Copyright */}
          <div className="pt-8 space-y-4">
            <p className="text-xs text-slate-400 leading-relaxed">{t.brand.disclaimer}</p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
              <span>{t.brand.copyright}</span>
              <div className="flex items-center gap-5 font-mono-spec">
                <a href={lang === 'en' ? './knowledge/index-en.html' : './knowledge/index.html'} className="hover:text-slate-300">
                  Knowledge Hub
                </a>
                <a href="./llms.txt" className="hover:text-slate-300">
                  llms.txt
                </a>
                <a href="./sitemap.xml" className="hover:text-slate-300">
                  sitemap.xml
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Smart Conversion & Contact Modal */}
      {modalOpen && (
        <dialog
          ref={contactDialog}
          aria-labelledby="contact-title"
          onClose={() => setModalOpen(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-[2rem] border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-950/70"
        >
          <div className="relative p-5 sm:p-9">
            <button
              type="button"
              onClick={() => contactDialog.current.close()}
              aria-label={lang === 'zh' ? '关闭咨询窗口' : 'Close inquiry'}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-xs font-mono-spec font-semibold text-sky-700 uppercase tracking-widest mb-2">
              YEARN SPRING DESK
            </div>
            <h3 id="contact-title" className="font-editorial text-2xl font-semibold text-slate-950 mb-2 pr-10">
              {t.modal.title}
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">{t.modal.subtitle}</p>

            {/* Inquiry Track Selector */}
            <div className="flex flex-wrap gap-2 mb-6">
              {t.modal.tracks.map((tr) => {
                const active = selectedTrack === tr;
                return (
                  <button
                    key={tr}
                    type="button"
                    onClick={() => setSelectedTrack(tr)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                      active
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {tr}
                  </button>
                );
              })}
            </div>

            <div className="grid sm:grid-cols-12 gap-5 items-center bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-5 mb-6">
              <div className="sm:col-span-4 text-center">
                <div className="w-36 h-36 mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-sm">
                  <img
                    src="./wechat-qr.webp"
                    alt="怡氢泉官方微信二维码"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="text-[11px] text-slate-500 mt-2">{t.modal.qrHint}</div>
              </div>

              <div className="sm:col-span-8 space-y-3">
                <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] text-slate-600">电话 / Phone</div>
                    <div className="font-mono-spec text-sm font-semibold text-slate-900">
                      181-1642-1859
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('181-1642-1859', 'phone')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{t.modal.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.modal.copyPhone}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-600">邮箱 / Email</div>
                    <div className="font-mono-spec text-sm font-semibold text-slate-900 truncate">
                      yiqingquan@likeh2.com
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('yiqingquan@likeh2.com', 'email')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{t.modal.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.modal.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={mailtoHref}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-950 text-white text-sm font-semibold hover:bg-sky-700 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t.modal.mailCta}</span>
                </a>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default App;
