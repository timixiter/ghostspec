'use client';

import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, CirclePlay, ExternalLink, Image as ImageIcon, LogOut, Menu, Play, ShieldCheck, Video, X } from 'lucide-react';

const images = [
  { src: 'https://i.ibb.co/DfShwRcF/image.jpg', title: 'Archive frame 01', tag: 'IMAGE' },
  { src: 'https://i.ibb.co/LXJtGFcx/image.jpg', title: 'Archive frame 02', tag: 'IMAGE' },
  { src: 'https://i.ibb.co/MkhnctW1/image.jpg', title: 'Archive frame 03', tag: 'IMAGE' },
  { src: 'https://i.ibb.co/CpqLtrw8/image.jpg', title: 'Archive frame 04', tag: 'IMAGE' },
  { src: 'https://i.ibb.co/nq02XYzw/image.jpg', title: 'Archive frame 05', tag: 'IMAGE' },
  { src: 'https://i.ibb.co/23gXZz1P/image.jpg', title: 'Archive frame 06', tag: 'IMAGE' },
  { src: 'https://ibb.co.com/JjjS5nj8', title: 'Archive frame 07', tag: 'LINK NEEDS CHECK', broken: true },
];
const videos = [
  'https://files.catbox.moe/3988yo.mp4', 'https://files.catbox.moe/8gjm36.mp4',
  'https://files.catbox.moe/3xs6ea.mp4', 'https://files.catbox.moe/23skz0.mp4',
  'https://files.catbox.moe/2uurl5.mp4', 'https://files.catbox.moe/o3e9p9.mp4',
];

export default function HomePage() {
  const [tab, setTab] = useState('all');
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const items = useMemo(() => [
    ...images.map((item, index) => ({ ...item, type: 'image', index })),
    ...videos.map((src, index) => ({ src, title: `Motion archive ${String(index + 1).padStart(2, '0')}`, tag: 'VIDEO', type: 'video', index })),
  ], []);
  const visibleItems = items.filter((item) => tab === 'all' || item.type === tab);

  async function logout() {
    setLoggingOut(true);
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login';
  }
  function move(direction) {
    if (selected === null) return;
    const next = (selected + direction + items.length) % items.length;
    setSelected(next);
  }

  return <main className="site-shell">
    <header className="site-header"><a href="#home" className="brand-lockup"><span className="brand-mark">G<span>×</span>M</span><span>GHOSTSPEC <i>×</i> MIWATEAM</span></a><nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'}><a href="#collection" onClick={() => setMenuOpen(false)}>COLLECTION</a><a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a><a href="#footer" onClick={() => setMenuOpen(false)}>CREDITS</a></nav><div className="header-right"><span className="access-pill"><span className="status-dot"/> PRIVATE ARCHIVE</span><button className="logout-button" onClick={logout} disabled={loggingOut}><LogOut size={15}/><span>{loggingOut ? 'EXITING' : 'LOG OUT'}</span></button><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div></header>

    <section className="hero" id="home"><div className="hero-grid"/><div className="hero-content"><div className="hero-kicker"><span className="kicker-dot"/> INDEPENDENT DIGITAL ARCHIVE <span className="kicker-line"/> VOL. 001 — 2026</div><h1>TELEGRAM<br/><span className="and-word">&amp;</span> WHATSAPP<br/><em>BANNED GAP.</em></h1><div className="hero-bottom"><p>A private collection of visual records.<br/>Curated by <strong>GhostSpec × MIWATEAM.</strong></p><a href="#collection" className="scroll-link"><span>EXPLORE COLLECTION</span><span className="scroll-icon"><ArrowDown size={17}/></span></a></div></div><div className="hero-vertical">T&amp;W / DIGITAL RECORDS / 001</div><div className="hero-index">01<span> / </span>03</div></section>

    <section className="ticker" aria-label="Archive statement"><div className="ticker-track">{Array.from({length: 4}).map((_, i) => <span key={i}>DOCUMENTATION <b>✳</b> VISUAL ARCHIVE <b>✳</b> GHOSTSPEC × MIWATEAM <b>✳</b> PRIVATE COLLECTION <b>✳</b></span>)}</div></section>

    <section className="collection-section" id="collection"><div className="section-heading"><div><div className="section-kicker">01 / THE COLLECTION</div><h2>VISUAL <em>RECORDS.</em></h2></div><p>Explore the images and motion records<br/>inside this private archive.</p></div>
      <div className="collection-toolbar"><div className="collection-count"><span className="count-number">{String(visibleItems.length).padStart(2, '0')}</span><span>ASSETS FOUND</span></div><div className="filter-tabs"><button className={tab === 'all' ? 'active' : ''} onClick={() => setTab('all')}>ALL <span>13</span></button><button className={tab === 'image' ? 'active' : ''} onClick={() => setTab('image')}>IMAGES <span>07</span></button><button className={tab === 'video' ? 'active' : ''} onClick={() => setTab('video')}>VIDEOS <span>06</span></button></div></div>
      <div className="asset-grid">{visibleItems.map((item) => <article className={`asset-card ${item.type === 'video' ? 'video-card' : ''}`} key={`${item.type}-${item.index}`} onClick={() => !item.broken && setSelected(items.findIndex((entry) => entry.type === item.type && entry.index === item.index))} role={item.broken ? undefined : 'button'} tabIndex={item.broken ? undefined : 0} onKeyDown={(e) => { if (!item.broken && (e.key === 'Enter' || e.key === ' ')) setSelected(items.findIndex((entry) => entry.type === item.type && entry.index === item.index)); }}>
        <div className="asset-media">{item.type === 'image' ? (item.broken ? <div className="broken-media"><ImageIcon size={25}/><span>IMAGE LINK UNAVAILABLE</span><a href={item.src} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>OPEN ORIGINAL LINK <ExternalLink size={12}/></a></div> : <img src={item.src} alt={item.title} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement.classList.add('media-failed'); }}/>) : <><video src={item.src} preload="metadata" muted playsInline/><div className="video-overlay"><span className="play-button"><Play size={18} fill="currentColor"/></span></div></>}</div>
        <div className="asset-meta"><div><span className="asset-tag">{item.tag}</span><h3>{item.title}</h3></div><span className="asset-open"><ArrowUpRight size={17}/></span></div>
      </article>)}</div>
      <div className="collection-end"><span>— END OF CURRENT INDEX —</span><span>MORE RECORDS MAY BE ADDED</span></div>
    </section>

    <section className="about-section" id="about"><div className="about-number">02</div><div className="about-main"><div className="section-kicker">02 / ABOUT THE PROJECT</div><h2>NOT JUST<br/>A <em>COLLECTION.</em></h2><p className="about-description">An independent archive built to organize visual references in one focused space. Every frame is part of a growing collection, presented with clarity and intention.</p><div className="team-signature"><div className="signature-mark">G<span>×</span>M</div><div><strong>GHOSTSPEC × MIWATEAM</strong><span>CURATION / DIGITAL ARCHIVE</span></div></div></div><div className="about-side"><div className="side-line"/><p>BUILT FOR<br/>THE RECORD.</p><span>INDONESIA · 2026</span></div></section>

    <footer className="site-footer" id="footer"><div className="footer-top"><span>TELEGRAM AND WHATSAPP BANNED GAP</span><span>PRIVATE ARCHIVE / VOL. 001</span></div><div className="footer-brand">G<span>×</span>M</div><div className="footer-bottom"><span>© 2026 GHOSTSPEC × MIWATEAM</span><span>DESIGNED TO DOCUMENT.</span><a href="#home">BACK TO TOP ↑</a></div></footer>

    {selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Asset viewer" onClick={() => setSelected(null)}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close viewer"><X/></button><button className="lightbox-arrow prev" onClick={(e) => { e.stopPropagation(); move(-1); }} aria-label="Previous"><ChevronLeft/></button><div className="lightbox-content" onClick={(e) => e.stopPropagation()}>{items[selected].type === 'image' ? <img src={items[selected].src} alt={items[selected].title}/> : <video src={items[selected].src} controls autoPlay playsInline/>}<div className="lightbox-caption"><span>{items[selected].tag} / {String(items[selected].index + 1).padStart(2, '0')}</span><strong>{items[selected].title}</strong></div></div><button className="lightbox-arrow next" onClick={(e) => { e.stopPropagation(); move(1); }} aria-label="Next"><ChevronRight/></button></div>}
  </main>;
}
