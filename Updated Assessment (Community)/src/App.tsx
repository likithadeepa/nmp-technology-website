import { useEffect, useRef, useState } from 'react';

function LoadingLogo() {
  return <div data-loader-logo className="w-52 max-w-[60vw]">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 212 44" role="img" aria-label="NMP Technology" className="h-auto w-full shrink-0">
      <g transform="translate(0 2)">
        <rect x="2" y="2" width="36" height="36" rx="9.5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1.5" />
        <path d="M9.75 27.5V12.5L19.75 27.5V12.5" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24.5 14.5L30.25 20L24.5 25.5" fill="none" stroke="var(--accent)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text x="50" y="25" fill="currentColor" fontFamily="Manrope, Arial, sans-serif" fontSize="22" fontWeight="800" letterSpacing="-0.6">NMP</text>
      <text x="51" y="38" fill="var(--accent)" fontFamily="Manrope, Arial, sans-serif" fontSize="10.5" fontWeight="600" letterSpacing="2.8">TECHNOLOGY</text>
    </svg>
  </div>;
}

const pages = [
  { title: 'Home', category: 'Overview', path: '/', detail: 'Building Technology Solutions for a Smarter Future — Why NMP, Responsibilities, Priorities', section: '' },
  { title: 'Building What’s Next.', category: 'Home', path: '/', detail: 'About Us — Designing and engineering reliable digital systems that help organizations grow with confidence', section: 'about' },
  { title: 'Why NMP', category: 'Home', path: '/', detail: 'Understanding first. Technology second.', section: 'why-nmp' },
  { title: 'Our Responsibilities', category: 'Home', path: '/', detail: 'Dependable solutions, tailored workflows & ongoing commitment', section: 'responsibilities' },
  { title: 'Choose your priority', category: 'Home', path: '/', detail: 'Modernize, Apply AI, Scale, Build trust', section: 'priorities' },
  { title: 'AI & Agentic Engineering', category: 'Services', path: '/services', detail: 'LLM integration, RAG, multi-agent workflows & private AI', section: 'what-we-do' },
  { title: 'Digital Product Engineering', category: 'Services', path: '/services', detail: 'Web and mobile products in React, .NET, Java, Python, Flutter', section: 'what-we-do' },
  { title: 'Cloud Engineering & Transformation', category: 'Services', path: '/services', detail: 'AWS, Azure, Kubernetes, IaC and DevSecOps', section: 'what-we-do' },
  { title: 'Data Intelligence & Analytics', category: 'Services', path: '/services', detail: 'Data pipelines, modern warehouses, lakes and governance', section: 'what-we-do' },
  { title: 'Cybersecurity & Digital Trust', category: 'Services', path: '/services', detail: 'Secure architecture, identity, compliance and observability', section: 'what-we-do' },
  { title: 'Enterprise Integration Engineering', category: 'Services', path: '/services', detail: 'Connect ERP, CRM and line-of-business APIs & events', section: 'what-we-do' },
  { title: 'Why Choose NMP', category: 'Services', path: '/services', detail: 'Business impact, engineering excellence, execution & partnership', section: 'why-choose-nmp' },
  { title: 'Professional Services & Approach', category: 'Services', path: '/services', detail: 'Discover & Strategize, Architect & Design, Engineer & Deliver, Optimize & Evolve', section: 'approach' },
  { title: 'Business & Strategic Advisory', category: 'Consulting', path: '/consulting', detail: 'Priorities, positioning and roadmaps for sustainable growth', section: 'advisory' },
  { title: 'Digital & Technology Strategy', category: 'Consulting', path: '/consulting', detail: 'Align technology, data and innovation with business goals', section: 'advisory' },
  { title: 'Business Transformation', category: 'Consulting', path: '/consulting', detail: 'Reimagine operating models, processes and capabilities', section: 'advisory' },
  { title: 'AI Strategy & Advisory', category: 'Consulting', path: '/consulting', detail: 'High-value AI opportunities and responsible adoption paths', section: 'advisory' },
  { title: 'Industries: Hospitality, EdTech & IoT', category: 'Consulting', path: '/consulting', detail: 'Booking/POS, scalable LMS, connected devices and edge insight', section: 'industries' },
  { title: 'Industries: Retail, Healthcare & Manufacturing', category: 'Consulting', path: '/consulting', detail: 'Omnichannel commerce, interoperable records, smart plants', section: 'industries' },
  { title: 'Industries: Big Data & Data Migration', category: 'Consulting', path: '/consulting', detail: 'Lakes, real-time streaming, validation and zero-downtime migration', section: 'industries' },
  { title: 'Enterprise Architecture', category: 'Technology', path: '/technology', detail: 'Experience, Application, Integration, Data & Cloud layers', section: 'architecture' },
  { title: 'What do you want AI to do?', category: 'Technology', path: '/technology', detail: 'Knowledge assistants, Agentic workflows, Predictive & Private AI', section: 'expertise' },
  { title: 'Connected Technology Stack', category: 'Technology', path: '/technology', detail: 'Build (.NET, Java, Python, React), Think (AI), Run (Cloud), Connect (Data)', section: 'stack' },
  { title: 'Contact Us', category: 'Contact', path: '/contact', detail: 'Bangalore HQ, Singapore, WhatsApp, +91 80 4093 9462, connect@nmp.technology & Guided Answers', section: '' },
  { title: 'Frequently Asked Questions', category: 'Contact', path: '/contact', detail: 'Response within 1 business day, engagement process & location', section: 'faq' },
  { title: 'Privacy Policy', category: 'Legal', path: '/privacy-policy', detail: 'Last updated 28 November 2026 — DPDPA 2023 & confidentiality', section: '' },
];

type Engine = { timeline: (options?: object) => any; fromTo: (...args: any[]) => any };

/** Seamless page-wide scroll-reactive architectural wireframe canvas. */
function startStructure(host: HTMLElement) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:100%;display:block';
  host.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => canvas.remove();
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, maxScroll = 1, frame = 0, time = 0, last = 0;
  let pointer = { x: 0, y: 0 }, smooth = { x: 0, y: 0 }, scrollSmooth = 0;
  let visible = true;
  let accentColor = '#425d31', lineColor = '#6f8564';
  let paused = media.matches;
  let frozenKey = '';
  const updateMaxScroll = () => { maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); };
  const resize = new ResizeObserver(() => {
    width = host.clientWidth; height = host.clientHeight;
    updateMaxScroll();
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = width * ratio; canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    frozenKey = '';
    draw(0);
  });
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  const move = (event: PointerEvent) => {
    pointer = { x: event.clientX / innerWidth - .5, y: event.clientY / innerHeight - .5 };
  };
  function project(x: number, y: number, z: number, scrollShift: number) {
    const angle = time * .08 + smooth.x * .18 + scrollShift * .9;
    const pitch = -.32 + smooth.y * .1 + Math.sin(scrollShift * Math.PI) * .12;
    const xx = x * Math.cos(angle) - z * Math.sin(angle);
    const zz = x * Math.sin(angle) + z * Math.cos(angle);
    const yy = (y - scrollShift * 1.1) * Math.cos(pitch) - zz * Math.sin(pitch);
    const depth = (y - scrollShift * 1.1) * Math.sin(pitch) + zz * Math.cos(pitch);
    const scale = Math.min(width, height) * .38 / (1 + Math.max(-0.5, depth * .12));
    return [width * (.52 + Math.sin(scrollShift * Math.PI) * .08) + xx * scale, height * .48 + yy * scale];
  }
  function line(points: number[][], accent = false, strength = 1, scrollShift = 0) {
    ctx!.strokeStyle = accent ? accentColor : lineColor;
    ctx!.globalAlpha = strength;
    ctx!.lineWidth = accent ? 1.65 : 1.0;
    ctx!.beginPath();
    points.forEach((p, i) => { const [x, y] = project(p[0], p[1], p[2], scrollShift); i ? ctx!.lineTo(x, y) : ctx!.moveTo(x, y); });
    ctx!.stroke();
  }
  function box(size: number, y: number, depth: number, rotation: number, accent: boolean, alphaScale: number, scrollShift: number) {
    const corners = [-1, 1].flatMap(x => [-1, 1].flatMap(z => [-1, 1].map(h => {
      const xx = x * size, zz = z * size;
      return [xx * Math.cos(rotation) - zz * Math.sin(rotation), y + h * depth, xx * Math.sin(rotation) + zz * Math.cos(rotation)];
    })));
    if (accent) {
      ctx!.beginPath();
      [0, 1, 3, 2].forEach((index, order) => {
        const point = project(corners[index][0], corners[index][1], corners[index][2], scrollShift);
        order ? ctx!.lineTo(point[0], point[1]) : ctx!.moveTo(point[0], point[1]);
      });
      ctx!.closePath(); ctx!.fillStyle = accentColor; ctx!.globalAlpha = .07 * alphaScale; ctx!.fill();
    }
    corners.forEach((p, i) => [1, 2, 4].forEach(bit => {
      if (!(i & bit)) line([p, corners[i | bit]], accent, (accent ? .48 : .26) * alphaScale, scrollShift);
    }));
  }
  function draw(stamp: number) {
    if (visible && !document.hidden) {
      const preference = document.documentElement.dataset.motion;
      paused = preference === 'paused' || (media.matches && preference !== 'running');
      host.dataset.motionState = paused ? 'paused' : 'running';
      const theme = document.documentElement.dataset.theme || 'light';
      const scene = host.dataset.scene || 'home';
      const targetScroll = window.scrollY / maxScroll;
      scrollSmooth += (targetScroll - scrollSmooth) * .1;
      const key = `${width}:${height}:${theme}:${scene}:${Math.round(targetScroll * 100)}`;
      if (paused && frozenKey === key) return;
      frozenKey = paused ? key : '';
      const isDark = theme === 'dark';
      accentColor = isDark ? '#b4d48a' : '#355723';
      lineColor = isDark ? '#9ab18e' : '#658059';
      const alphaScale = isDark ? 0.65 : 0.62;
      if (!paused && last) time += Math.max(0, Math.min((stamp - last) / 1000, .05));
      if (!paused) {
        smooth.x += (pointer.x - smooth.x) * .025;
        smooth.y += (pointer.y - smooth.y) * .025;
      }
      ctx!.clearRect(0, 0, width, height);
      for (let i = -4; i <= 4; i++) {
        line([[i * .7, 1.9, -3.2], [i * .7, 1.9, 3.2]], false, .13 * alphaScale, scrollSmooth);
        line([[-2.8, 1.9, i * .7], [2.8, 1.9, i * .7]], false, .13 * alphaScale, scrollSmooth);
      }
      if (scene === 'home') {
        for (let i = 0; i < 7; i++) box(.46 + i * .19, (i - 3) * .12, .46 + i * .18, i * .16 + Math.sin(time * .22 + i * .3) * .14, i === 3 || i === 6, alphaScale, scrollSmooth);
      } else if (scene === 'services') {
        for (let i = 0; i < 8; i++) {
          const y = (i - 3.5) * .42;
          line([[-1.6, y, -.7], [-.7, y, -.7], [-.3, y, .2], [1, y, .2], [1.6, y, .7]], i % 3 === 0, .4 * alphaScale, scrollSmooth);
          const t = paused ? .5 : (time * .12 + i * .13) % 1;
          box(.05, y, .05, 0, true, alphaScale, scrollSmooth);
          line([[-1.6 + t * 3.2, y, .22], [-1.42 + t * 3.2, y, .22]], true, .52 * alphaScale, scrollSmooth);
        }
      } else if (scene === 'consulting' || scene === 'contact') {
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3 + time * .055;
          const x = Math.cos(a) * 1.4, z = Math.sin(a) * 1.4;
          line([[0, -.8, 0], [x, .35, z], [0, 1.2, 0]], i % 2 === 0, .42 * alphaScale, scrollSmooth);
          line([[x, .35, z], [Math.cos(a + Math.PI / 3) * 1.4, .35, Math.sin(a + Math.PI / 3) * 1.4]], false, .32 * alphaScale, scrollSmooth);
        }
        box(.42, 0, .52, time * .09, true, alphaScale, scrollSmooth);
      } else {
        for (let i = 0; i < 9; i++) box(1.25 - i * .07, (i - 4) * .36, .08, Math.sin(time * .2 + i * .12) * .22, i === 0 || i === 8, alphaScale, scrollSmooth);
        for (let i = -2; i <= 2; i++) line([[i * .42, -1.5, -1], [i * .42, 1.5, -1]], false, .24 * alphaScale, scrollSmooth);
      }
      ctx!.globalAlpha = 1;
    }
    last = stamp;
  }
  let rendered = 0;
  function loop(stamp: number) {
    const reduced = media.matches && document.documentElement.dataset.motion !== 'running';
    if (stamp - rendered > (reduced ? 250 : 32)) { draw(stamp); rendered = stamp; }
    frame = requestAnimationFrame(loop);
  }
  resize.observe(host); resize.observe(document.body); intersection.observe(host);
  window.addEventListener('pointermove', move, { passive: true });
  frame = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(frame); resize.disconnect(); intersection.disconnect(); window.removeEventListener('pointermove', move); canvas.remove(); };
}

function Match({ text, query }: { text: string; query: string }) {
  const index = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  return index < 0 ? <>{text}</> : <>{text.slice(0, index)}<mark className="rounded bg-[var(--accent)]/15 text-[var(--accent)]">{text.slice(index, index + query.length)}</mark>{text.slice(index + query.length)}</>;
}

export default function App() {
  const host = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const loader = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const [motionMode, setMotionMode] = useState<'auto' | 'running' | 'paused'>(() => {
    try {
      const saved = sessionStorage.getItem('nmp-motion');
      return saved === 'running' || saved === 'paused' ? saved : 'auto';
    } catch { return 'auto'; }
  });
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const motionPaused = motionMode === 'paused' || (motionMode === 'auto' && reducedMotion);
  const results = pages.filter(page => `${page.title} ${page.category} ${page.detail}`.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    document.documentElement.dataset.motion = motionMode;
    try { sessionStorage.setItem('nmp-motion', motionMode); } catch { /* Session storage is optional. */ }
    return () => { delete document.documentElement.dataset.motion; };
  }, [motionMode]);

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const changed = () => setReducedMotion(media.matches);
    media.addEventListener('change', changed);
    return () => media.removeEventListener('change', changed);
  }, []);

  useEffect(() => {
    try {
      if (!localStorage.getItem('nmp-theme')) localStorage.setItem('nmp-theme', 'light');
      document.documentElement.dataset.theme = localStorage.getItem('nmp-theme') || 'light';
    } catch { document.documentElement.dataset.theme = 'light'; }
    const css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = '/reference/original.css';
    document.head.appendChild(css);
    const refinements = document.createElement('link');
    refinements.rel = 'stylesheet'; refinements.href = '/reference/refinements.css';
    document.head.appendChild(refinements);
    const stylesReady = Promise.all([css, refinements].map(link => new Promise<void>(resolve => {
      if (link.sheet) { resolve(); return; }
      link.addEventListener('load', () => resolve(), { once: true });
      link.addEventListener('error', () => resolve(), { once: true });
    })));
    let alive = true;
    const structures = new Map<HTMLElement, () => void>();
    const animated = new WeakSet<Element>();
    const tweens: { kill: () => void; scrollTrigger?: { kill: () => void } }[] = [];
    let root: { unmount: () => void } | undefined;
    // Public assets must be loaded through HTML tags, not Vite source imports.
    const script = document.createElement('script');
    script.type = 'module';
    const readyEvent = `nmp-reference-ready-${crypto.randomUUID()}`;
    type ReferenceModule = {
      gsap: Engine;
      mount: (container: HTMLElement) => { unmount: () => void };
    };
    let receiveModule: EventListener;
    const reference = new Promise<ReferenceModule>((resolve, reject) => {
      receiveModule = event => {
        window.removeEventListener(readyEvent, receiveModule);
        resolve((event as CustomEvent<ReferenceModule>).detail);
      };
      window.addEventListener(readyEvent, receiveModule);
      script.onerror = () => {
        window.removeEventListener(readyEvent, receiveModule);
        reject(new Error('Unable to load the NMP reference module.'));
      };
      script.textContent = `import * as reference from '/reference/original.js';
        window.dispatchEvent(new CustomEvent(${JSON.stringify(readyEvent)}, { detail: reference }));`;
      document.head.appendChild(script);
    });
    reference.then(async module => {
      await stylesReady;
      if (!alive || !host.current) return;
      engine.current = module.gsap;
      root = module.mount(host.current);
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      if (!alive) return;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches && document.documentElement.dataset.motion !== 'running';
      const tl = module.gsap.timeline({ onComplete: () => setLoading(false) });
      tl.fromTo(loader.current?.querySelector('[data-loader-logo]'), { opacity: 0, y: reduced ? 0 : 12, scale: reduced ? 1 : .96 }, { opacity: 1, y: 0, scale: 1, duration: reduced ? .15 : .65, ease: 'power3.inOut' })
        .fromTo(loader.current?.querySelector('span'), { opacity: 0, y: reduced ? 0 : 5 }, { opacity: 1, y: 0, duration: reduced ? .1 : .25 }, reduced ? '<' : '-=.2')
        .to(loader.current, { opacity: 0, backdropFilter: 'blur(0px)', WebkitBackdropFilter: 'blur(0px)', duration: reduced ? .15 : .55, ease: 'power2.inOut' });
    }).catch(error => {
      if (!alive) return;
      console.error(error);
      setLoading(false);
    });
    const scan = () => {
      host.current?.querySelectorAll<HTMLElement>('.eyebrow, .network-notes > span, .architecture-copy > span, .lens-copy > span').forEach(element => {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        let node: Node | null;
        while ((node = walker.nextNode())) {
          const text = node.nodeValue || '';
          const clean = text.replace(/^\s*\d+\s*\/\s*/, '').replace(/\s*\/\s*0?\d+\s*$/, '');
          if (text !== clean) node.nodeValue = clean;
        }
      });
      document.querySelectorAll<HTMLElement>('.three-structure').forEach(element => {
        if (!structures.has(element)) structures.set(element, startStructure(element));
      });
      if (engine.current && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll<HTMLElement>('.hero-title em, .section-title h2').forEach(element => {
          if (animated.has(element)) return;
          animated.add(element);
          const hero = element.matches('.hero-title em');
          tweens.push(engine.current!.fromTo(element,
            { clipPath: hero ? 'inset(0 100% 0 0)' : 'inset(12% 0 12% 0)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: hero ? .95 : 1.15, ease: 'power3.inOut',
              ...(hero ? {} : { scrollTrigger: { trigger: element, start: 'top 94%', end: 'top 35%', scrub: .7, once: true } }) }));
        });
      }
      structures.forEach((cleanup, element) => { if (!element.isConnected) { cleanup(); structures.delete(element); } });
    };
    const observer = new MutationObserver(scan);
    if (host.current) observer.observe(host.current, { childList: true, subtree: true });
    const click = (event: MouseEvent) => {
      const target = (event.target as Element).closest('button');
      if (target?.getAttribute('aria-label') === 'Search' || target?.textContent?.includes('Search the website')) {
        event.preventDefault(); event.stopPropagation(); setSearch(true);
      }
    };
    const key = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearch(value => !value); }
    };
    const submit = (event: SubmitEvent) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || !host.current?.contains(form)) return;
      event.preventDefault(); event.stopPropagation();
      const fields = [...form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea')].map(field => field.value);
      let message = 'This preview cannot send enquiries. Please email connect@nmp.technology.';
      try {
        const saved = JSON.parse(localStorage.getItem('nmp-local-enquiries') || '[]');
        localStorage.setItem('nmp-local-enquiries', JSON.stringify([...saved, { fields, createdAt: new Date().toISOString() }]));
        message = 'Saved on this device only—not sent to NMP. Please email connect@nmp.technology to submit your enquiry.';
      } catch { /* Do not claim storage succeeded when unavailable. */ }
      let status = form.querySelector<HTMLElement>('[role="status"]');
      if (!status) { status = document.createElement('p'); status.setAttribute('role', 'status'); form.appendChild(status); }
      status.textContent = message;
    };
    document.addEventListener('submit', submit, true);
    document.addEventListener('click', click, true);
    document.addEventListener('keydown', key);
    return () => {
      alive = false; observer.disconnect(); structures.forEach(cleanup => cleanup());
      tweens.forEach(tween => { tween.scrollTrigger?.kill(); tween.kill(); });
      window.removeEventListener(readyEvent, receiveModule);
      script.remove();
      document.removeEventListener('click', click, true); document.removeEventListener('keydown', key);
      document.removeEventListener('submit', submit, true);
      css.remove(); refinements.remove(); setTimeout(() => root?.unmount(), 0);
    };
  }, []);

  useEffect(() => {
    if (!search) return;
    const previous = document.activeElement as HTMLElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.querySelector('input')?.focus();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) engine.current?.fromTo(dialog.current, { opacity: 0, y: -12, scale: .98 }, { opacity: 1, y: 0, scale: 1, duration: .25, ease: 'power3.out' });
    return () => { document.body.style.overflow = overflow; previous?.focus(); };
  }, [search]);

  useEffect(() => {
    if (search) document.getElementById(`result-${selected}`)?.scrollIntoView({ block: 'nearest' });
  }, [search, selected]);

  function navigate(page: typeof pages[number]) {
    setSearch(false);
    window.dispatchEvent(new CustomEvent('nmp-navigate', { detail: page.path }));
    setTimeout(() => {
      const heading = [...document.querySelectorAll<HTMLElement>('main h2, main h3, main button')].find(element => element.textContent?.trim().toLowerCase() === page.title.toLowerCase());
      const target = heading?.closest('.capability-row, section, article') || (page.section ? document.getElementById(page.section) : null);
      target?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
      const accordion = heading?.closest('.capability-row')?.querySelector<HTMLButtonElement>('button');
      if (accordion && !accordion.closest('.open')) accordion.click();
    }, 350);
  }

  return <div className="min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--fg)]">
    <div ref={host} inert={loading} aria-busy={loading} />
    <button onClick={() => setMotionMode(motionPaused ? 'running' : 'paused')} aria-pressed={!motionPaused} aria-label={motionPaused ? 'Enable background motion' : 'Pause background motion'} title={reducedMotion && motionMode === 'auto' ? 'Your device prefers reduced motion. Enable subtle backgrounds if you wish.' : undefined} className="fixed bottom-5 right-5 z-40 flex min-h-11 items-center gap-2 rounded-full border border-[#8f9e82] bg-[#0E110D] px-4 text-sm text-[#F6F8F3] shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#b4d48a]">
      <span aria-hidden="true">{motionPaused ? '▷' : 'Ⅱ'}</span>{motionPaused ? 'Enable motion' : 'Pause motion'}
    </button>
    {loading && <div ref={loader} role="status" aria-label="Loading NMP Technology" className="nmp-loader">
      <LoadingLogo />
      <span className="nmp-loader-label">Loading your experience</span>
    </div>}
    {search && <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/45 px-4 pt-[15vh] backdrop-blur-md" onClick={() => setSearch(false)}>
      <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="spotlight-title" className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-2xl" onClick={event => event.stopPropagation()} onKeyDown={event => {
        if (event.key === 'Escape') setSearch(false);
        if (event.key === 'ArrowDown') { event.preventDefault(); setSelected(value => results.length ? (value + 1) % results.length : 0); }
        if (event.key === 'ArrowUp') { event.preventDefault(); setSelected(value => results.length ? (value + results.length - 1) % results.length : 0); }
        if (event.key === 'Enter' && event.target instanceof HTMLInputElement && results[selected]) navigate(results[selected]);
        if (event.key === 'Tab') {
          const elements = [...dialog.current!.querySelectorAll<HTMLElement>('input,button')];
          const first = elements[0], last = elements[elements.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
      }}>
        <h2 id="spotlight-title" className="sr-only">Search NMP Technology</h2>
        <div className="flex items-center gap-4 border-b border-[var(--border)] px-6 py-4">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5 shrink-0 text-[var(--muted)]" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="m15 15 6 6" /></svg>
          <input value={query} onChange={event => { setQuery(event.target.value); setSelected(0); }} aria-label="Search pages and capabilities" aria-controls="search-results" aria-activedescendant={results[selected] ? `result-${selected}` : undefined} role="combobox" aria-expanded="true" autoComplete="off" placeholder="Search NMP…" className="min-h-11 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-[var(--muted)]" />
          <button onClick={() => setSearch(false)} aria-label="Close search" className="min-h-11 min-w-11 rounded-lg text-sm text-[var(--muted)] focus-visible:ring-2">esc</button>
        </div>
        <div className="max-h-[48vh] overflow-y-auto p-3">
          <p className="px-3 py-2 text-xs tracking-widest text-[var(--muted)]">{query ? `${results.length} RESULTS` : 'SUGGESTED DESTINATIONS'}</p>
          <div id="search-results" role="listbox" aria-label="Search results">
            {results.map((page, index) => <button id={`result-${index}`} key={page.title} role="option" aria-selected={selected === index} onPointerMove={() => setSelected(index)} onClick={() => navigate(page)} className={`flex min-h-11 w-full items-center justify-between gap-4 rounded-lg px-3 py-3 text-left focus-visible:ring-2 ${selected === index ? 'bg-[var(--surface-2)]' : 'hover:bg-[var(--surface)]'}`}>
              <span className="min-w-0"><span className="block text-sm"><Match text={page.title} query={query.trim()} /></span><span className="mt-1 block text-sm text-[var(--muted)]"><Match text={page.detail} query={query.trim()} /></span></span>
              <span className="shrink-0 text-xs text-[var(--muted)]">{page.category} ↗</span>
            </button>)}
          </div>
          {!results.length && <p className="p-6 text-sm text-[var(--muted)]">No matches. Try “cloud”, “strategy”, or “engineering”.</p>}
        </div>
        <div className="flex justify-between border-t border-[var(--border)] px-6 py-4 text-xs text-[var(--muted)]"><span>↑ ↓ to navigate · Enter to open</span><span>⌘ / Ctrl K</span></div>
      </div>
    </div>}
  </div>;
}
