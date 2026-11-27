"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";

const memories = [
  { src: "/images/IMG_20261108_201921767_HDR_PORTRAIT.jpg", alt: "A portrait of Lokkhi and her partner together.", caption: "A little moment I keep returning to." },
  { src: "/images/IMG_20261108_193420951_HDR_PORTRAIT.jpg", alt: "A softly lit portrait of Lokkhi.", caption: "Some memories feel warm even on difficult days." },
  { src: "/images/IMG_20261106_213523562.jpg", alt: "A personal photograph from our shared memories.", caption: "I wish I could pause this moment a little longer." },
  { src: "/images/IMG_20261106_212717243_HDR_PORTRAIT.jpg", alt: "A personal portrait from a day we shared.", caption: "There are so many little things about you I cherish." },
  { src: "/images/IMG_20261106_212646587_HDR_PORTRAIT.jpg", alt: "A warm portrait of Lokkhi.", caption: "A memory that still makes me smile." },
  { src: "/images/IMG_20261106_211152294_HDR_PORTRAIT.jpg", alt: "A photo from our favorite little world together.", caption: "One of my favorite pieces of us." },
];

const appreciations = [
  "Your way of making ordinary moments feel special.",
  "The little things that make you uniquely you.",
  "The warmth you bring into my life.",
  "Your beautiful heart, even when the world feels difficult.",
  "The moments when we laugh without any reason.",
  "The way being around you can make a day feel different.",
];

function FullPageRosemary({ progress, height, width }: { progress: number; height: number; width: number }) {
  const pointAt = (t: number) => ({ x: width * (.5 + .3 * Math.sin(t * Math.PI * 4 - Math.PI / 2)), y: height * t });
  const stem = `M ${width * .2} 0 C ${width * .2} ${height * .06}, ${width * .8} ${height * .07}, ${width * .8} ${height * .125} S ${width * .2} ${height * .2}, ${width * .2} ${height * .25} S ${width * .8} ${height * .325}, ${width * .8} ${height * .375} S ${width * .2} ${height * .45}, ${width * .2} ${height * .5} S ${width * .8} ${height * .575}, ${width * .8} ${height * .625} S ${width * .2} ${height * .7}, ${width * .2} ${height * .75} S ${width * .8} ${height * .825}, ${width * .8} ${height * .875} S ${width * .2} ${height * .95}, ${width * .2} ${height}`;
  const leaves = Array.from({ length: 48 }, (_, i) => {
    const t = .015 + i * .02;
    const { x, y } = pointAt(t);
    const growth = Math.max(0, Math.min(1, (progress - t) / .06));
    return [-1, 1].map((side) => ({ i, x, y, side, growth }));
  }).flat();
  const flowers = Array.from({ length: 9 }, (_, i) => {
    const t = .08 + i * .1;
    const { x, y } = pointAt(t);
    return { i, x, y, bloom: Math.max(0, Math.min(1, (progress - t) / .12)) };
  });
  return <div className="page-rosemary" aria-hidden="true" style={{ height }}>
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <defs><linearGradient id="page-stem" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#718064"/><stop offset="1" stopColor="#ad929d"/></linearGradient></defs>
      <path className="page-stem-path" pathLength="1" d={stem} stroke="url(#page-stem)" fill="none" strokeWidth="4" strokeLinecap="round" style={{ "--grow": progress } as CSSProperties}/>
      {leaves.map(({ i, x, y, side, growth }) => <g key={`${i}-${side}`} className="page-leaf" transform={`translate(${x} ${y}) rotate(${side * (52 + i % 4 * 5)}) scale(${.08 + growth * .92})`} style={{ opacity: .12 + growth * .8 }}>
        <path d="M0 0 C-3 -10 -3 -26 1 -41 C7 -29 8 -13 0 0Z" fill="#72836a"/><path d="M0 -3 Q4 -21 2 -36" stroke="#d2cbb8" strokeWidth="1" fill="none" opacity=".7"/>
      </g>)}
      {flowers.map(({ i, x, y, bloom }) => <g key={i} className="page-flower" transform={`translate(${x} ${y}) rotate(${i % 2 ? 25 : -25}) scale(${.2 + bloom * .8})`} style={{ opacity: .12 + bloom * .88 }}>
        <path d="M0 0 C-8 -18 -5 -34 1 -38 C12 -37 12 -24 6 -15 C23 -28 36 -18 28 -7 C23 1 12 3 5 1 C18 13 10 23 2 17 C-3 14 -3 6 0 0Z" fill="#aa91aa"/><circle cx="3" cy="0" r="3" fill="#eee0b9"/>
      </g>)}
    </svg>
  </div>;
}

function RosemarySprig({ progress }: { progress: number }) {
  const leaves = Array.from({ length: 17 }, (_, i) => ({ x: 180 + Math.sin(i * .45) * 7, y: 420 - i * 19, reveal: Math.max(0, Math.min(1, (progress - i / 22) * 4)) }));
  return <svg className="rosemary-sprig" viewBox="0 0 360 470" role="img" aria-label="A rosemary sprig with small violet flowers, opening gently as you scroll">
    <defs>
      <linearGradient id="sprig-stem" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#596b4c"/><stop offset=".6" stopColor="#829475"/><stop offset="1" stopColor="#a2a88a"/></linearGradient>
      <linearGradient id="sprig-leaf" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#405c47"/><stop offset=".6" stopColor="#71866a"/><stop offset="1" stopColor="#a5aa84"/></linearGradient>
      <linearGradient id="sprig-petal" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#887492"/><stop offset=".55" stopColor="#b59bb3"/><stop offset="1" stopColor="#ddc4d1"/></linearGradient>
    </defs>
    <path d="M180 435 C168 375 197 333 180 282 C166 235 195 197 179 153 C165 110 193 78 181 36" fill="none" stroke="url(#sprig-stem)" strokeWidth="4" strokeLinecap="round"/>
    <path d="M180 348 C151 313 143 286 139 260 M184 307 C214 273 224 250 229 224 M178 260 C151 230 143 207 139 181 M182 214 C210 183 220 159 224 135 M178 162 C153 135 146 115 144 94 M183 117 C202 96 209 77 208 58" fill="none" stroke="url(#sprig-stem)" strokeWidth="2" strokeLinecap="round"/>
    {leaves.map(({ x, y, reveal }, i) => [-1,1].map((side) => <g key={`${i}-${side}`} className="sprig-needle" transform={`translate(${x} ${y}) rotate(${side * (53 + i % 3 * 6)}) scale(${.15 + reveal * .85})`} style={{ opacity: .2 + reveal * .8 }}><path d="M0 0 C-3 -11 -2 -26 1 -43 C7 -31 9 -14 0 0Z" fill="url(#sprig-leaf)"/><path d="M0 -3 Q3 -21 2 -38" fill="none" stroke="#d3d1ae" strokeWidth=".8" opacity=".65"/></g>))}
    {[{x:139,y:260,r:-28},{x:229,y:224,r:28},{x:139,y:181,r:-28},{x:224,y:135,r:27},{x:144,y:94,r:-25},{x:208,y:58,r:24},{x:181,y:36,r:0}].map((b,i) => {
      const bloom = Math.max(0, Math.min(1, (progress - .42 - i * .035) * 3));
      return <g key={i} className="sprig-flower" transform={`translate(${b.x} ${b.y}) rotate(${b.r}) scale(${.18 + bloom * .82})`} style={{ opacity: .12 + bloom * .88 }}><path d="M0 5 C-3 -5 -6 -13 -4 -24 C-2 -34 6 -36 9 -29 C12 -23 7 -17 4 -12 C16 -20 25 -14 20 -7 C17 -2 10 0 4 1 C13 5 13 12 7 14 C2 15 -1 11 0 5Z" fill="url(#sprig-petal)"/><path d="M3 3 C2 -8 4 -19 6 -29" fill="none" stroke="#ead9de" strokeWidth="1" opacity=".8"/><circle cx="3" cy="4" r="2" fill="#e8d5a6"/></g>;
    })}
  </svg>;
}

function BotanicalMark() {
  return <span className="botanical-mark" aria-hidden="true">✳</span>;
}

export default function Home() {
  const letterRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [pageSize, setPageSize] = useState({ width: 390, height: 3000 });
  const [noteOpen, setNoteOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const height = document.documentElement.scrollHeight;
        const max = height - window.innerHeight;
        const width = window.innerWidth;
        setPageSize((old) => old.width === width && old.height === height ? old : { width, height });
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("reveal-ready");
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      }), { threshold: .12 });
      elements.forEach((element) => observer.observe(element));
      return () => { cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect(); document.documentElement.classList.remove("reveal-ready"); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
    }
    elements.forEach((element) => element.classList.add("is-visible"));
    return () => { cancelAnimationFrame(frame); resize.disconnect(); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const scrollToLetter = () => letterRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return <main className="site-shell">
    <FullPageRosemary progress={progress} height={pageSize.height} width={pageSize.width}/>
    <header className="site-header mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
      <a className="wordmark" href="#top" aria-label="A small letter for Lokkhi"><BotanicalMark/><span>a small letter</span></a>
      <a className="header-note" href="#memories">for Lokkhi, with love</a>
    </header>

    <section className="hero-section relative flex min-h-[calc(100svh-68px)] items-center px-6 py-12 md:px-12" id="top">
      <div className="hero-glow" aria-hidden="true"/>
      <div className="hero-layout mx-auto grid w-full max-w-7xl items-center gap-8 md:grid-cols-[1.02fr_.98fr] md:gap-10">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span/> A NOTE, MADE JUST FOR YOU</p>
          <p className="handwritten hero-aside">for my Lokkhi</p>
          <h1>Hey, my<br/><em>Lokkhi…</em></h1>
          <p className="hero-subtitle">I made a little something for you.</p>
          <p className="hero-detail">A few memories, a few honest words, and all the love I sometimes forget to say out loud.</p>
          <button className="primary-button" onClick={scrollToLetter}>Open something from my heart <span aria-hidden="true">↓</span></button>
          <span className="hero-small-note">take your time, there’s no hurry</span>
        </div>
        <div className="hero-art reveal" aria-hidden="true">
          <div className="hero-photo-frame"><Image src={memories[0].src} alt="" width={1200} height={900} priority className="hero-photo"/><span className="photo-sheen"/></div>
          <div className="hero-art-caption handwritten">a little piece of my favorite world <b>♡</b></div>
          <RosemarySprig progress={progress}/>
          <span className="art-index">01 / A LETTER FOR YOU</span>
        </div>
      </div>
      <a className="scroll-whisper" href="#letter"><span/> scroll when you’re ready</a>
    </section>

    <section className="letter-section section-pad" id="letter" ref={letterRef}>
      <div className="letter-paper reveal">
        <span className="paper-flower" aria-hidden="true">❋</span>
        <p className="eyebrow"><span/> A LETTER FOR LOKKHI</p>
        <h2>Before anything else…</h2>
        <div className="letter-copy">
          <p>I know things haven’t felt right, and I know I’ve disappointed you.</p>
          <p>I don’t want to hide behind excuses or make you feel that your hurt doesn’t matter. If my words or actions made you feel hurt, unheard, unappreciated, or disappointed, I am truly sorry.</p>
          <p>You deserve patience, understanding, honesty, and care. I know saying sorry doesn’t automatically fix anything, and I don’t expect a few words to erase what happened.</p>
          <p>I just wanted to take a moment to tell you that I recognize your feelings, and they matter to me.</p>
        </div>
        <p className="letter-sign handwritten">— With love, always.</p>
      </div>
    </section>

    <section className="memories-section section-pad" id="memories">
      <div className="section-heading reveal"><p className="eyebrow"><span/> LITTLE PIECES OF US</p><h2>Little pieces of<br/><em>my favorite world</em></h2><p>If I could collect the moments that make me smile, a lot of them would have you in them.</p></div>
      <div className="memory-grid mx-auto grid max-w-6xl grid-cols-1 gap-x-7 gap-y-12 px-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-9">
        {memories.map((memory, i) => <figure className={`memory-card reveal memory-${i+1}`} key={memory.src}>
          <div className="memory-image-wrap"><Image src={memory.src} alt={memory.alt} width={1200} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw" className="memory-image" loading="lazy"/></div>
          <figcaption><span className="memory-number">0{i+1}</span><span className="handwritten">{memory.caption}</span></figcaption>
        </figure>)}
      </div>
    </section>

    <section className="cherish-section section-pad">
      <div className="section-heading reveal"><p className="eyebrow"><span/> THINGS I CHERISH</p><h2>There are things about you<br/><em>I never want to take for granted.</em></h2></div>
      <div className="cherish-grid mx-auto grid max-w-6xl grid-cols-1 gap-3 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {appreciations.map((item, i) => <article className="cherish-card reveal" key={item}><span className="cherish-flower" aria-hidden="true">{i % 2 ? "✳" : "❋"}</span><span className="cherish-index">0{i+1}</span><p>{item}</p></article>)}
      </div>
      <p className="cherish-foot handwritten reveal">the list is longer than one page, Lokkhi</p>
    </section>

    <section className="rosemary-section section-pad" id="rosemary">
      <div className="rosemary-layout mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[.85fr_1.15fr] md:gap-16">
        <div className="rosemary-art reveal"><div className="rosemary-wash"/><RosemarySprig progress={progress}/><span className="botanical-label">Rosmarinus officinalis</span><span className="handwritten rosemary-note">slowly, softly, in its own time</span></div>
        <div className="rosemary-copy reveal"><p className="eyebrow"><span/> A LITTLE THOUGHT I KEPT</p><h2>Something I wanted<br/>to leave <em>growing here</em></h2>
          <p>I remembered how much you love rosemary, so I wanted to let it become a little part of this place I made for you.</p>
          <p>Maybe that’s what I hope for us too—not something perfect overnight, but something cared for patiently, something that grows because it is given attention, honesty, kindness, and time.</p>
          <p>I know love is not just something we say. It’s something we take care of.</p>
        </div>
      </div>
    </section>

    <section className="apology-section section-pad" id="apology">
      <div className="apology-inner reveal"><BotanicalMark/><p className="eyebrow"><span/> THE PART I MOST WANT YOU TO HEAR</p><h2>I am sorry,<br/><em>Lokkhi.</em></h2>
        <div className="apology-copy">
          <p>I’m sorry for disappointing you.</p>
          <p>I’m sorry for the things I could have handled better, for the moments when I didn’t understand how you were feeling, and for any hurt I caused.</p>
          <p>I don’t want to just say the right words today. I want to learn from this, listen better, and show you through my actions that your feelings and our relationship matter to me.</p>
          <p>You don’t have to respond to this immediately. You don’t have to pretend everything is okay.</p>
          <p>I just wanted you to know that I love you, that I am sorry, and that when you’re ready, I would really like to listen to you.</p>
        </div>
        <span className="apology-divider" aria-hidden="true"><i/>❋<i/></span>
      </div>
    </section>

    <section className="envelope-section section-pad" id="last-note">
      <div className={`envelope-wrap reveal ${noteOpen ? "is-open" : ""}`}>
        <p className="eyebrow"><span/> WHENEVER YOU’RE READY</p><h2>There is one more<br/><em>little note for you.</em></h2>
        <div className="envelope" aria-hidden="true"><div className="envelope-back"/><div className="envelope-letter"><span className="handwritten">My Lokkhi,</span><span className="letter-preview">If I could do one thing right now…</span><span className="envelope-seal">♡</span></div><div className="envelope-front"/><div className="envelope-flap"/></div>
        <button className="outline-button" aria-expanded={noteOpen} aria-controls="revealed-note" onClick={() => setNoteOpen(!noteOpen)}>{noteOpen ? "Fold the note away" : "Read the last note"}<span aria-hidden="true">{noteOpen ? "−" : "+"}</span></button>
        <div className={`revealed-note ${noteOpen ? "shown" : ""}`} id="revealed-note" aria-live="polite" aria-hidden={!noteOpen}>
          <p>If I could do one thing right now, it would be to sit beside you, listen without interrupting, and make sure you know that your feelings are important to me.</p>
          <p>I miss the warmth between us.</p>
          <p>Whenever you’re ready, I would love to find our way back to a conversation filled with kindness.</p>
          <span className="handwritten">with care, always</span>
        </div>
      </div>
    </section>

    <section className="ending-section section-pad">
      <div className="ending-branch" aria-hidden="true"><RosemarySprig progress={progress}/></div>
      <div className="ending-content reveal"><p className="eyebrow"><span/> AND FINALLY, LOKKHI</p><h2>Whatever today feels like,<br/>I hope you remember this:</h2>
        <p className="ending-triad"><span>You are loved.</span><span>You matter.</span><span>And I am genuinely sorry for hurting or disappointing you.</span></p>
        <p className="ending-sign handwritten">With all my love,<br/>your person.</p>
        <button className="close-letter" onClick={scrollToTop}>Close this little letter <span aria-hidden="true">↑</span></button>
      </div>
      <footer className="site-footer"><span>MADE WITH LOVE, FOR LOKKHI</span><BotanicalMark/><span>TAKE ALL THE TIME YOU NEED</span></footer>
    </section>
  </main>;
}
