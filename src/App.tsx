import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { profile, roles, skillGroups, about } from './data';
import { Icon } from './components/Icons';
import AskAI from './components/AskAI';
import CommandPalette from './components/CommandPalette';
import type { Command } from './components/CommandPalette';
import { useClock, useCountUp, useRevealAll, useTypewriter, spotlight } from './lib/hooks';

export type Theme = 'light' | 'dark';

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const ROLES = ['fast React apps.', 'reusable design systems.', 'accessible interfaces.', 'clean, tested UI.'];
const MARQUEE = ['React', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Tailwind CSS', 'Three.js', 'Jest', 'Playwright', 'Material UI', 'PrimeReact', 'AG Grid', 'Vite', 'Go', 'MongoDB'];

const SERVICES = [
  {
    icon: Icon.code,
    title: 'Frontend development',
    text: 'Responsive, cross-browser web apps in React and TypeScript, built from Figma designs with care for every state: loading, empty, error and permissions.',
  },
  {
    icon: Icon.blocks,
    title: 'Component libraries',
    text: 'Themed, reusable component systems that keep spacing, type and behaviour consistent, so teams ship new screens faster.',
  },
  {
    icon: Icon.layers,
    title: 'State and API integration',
    text: 'Clean data flow with Redux Toolkit and RTK Query: caching, pagination and fewer unnecessary network calls.',
  },
  {
    icon: Icon.bolt,
    title: 'Performance tuning',
    text: 'Code splitting, lazy loading, memoization and bundle analysis to keep big apps feeling quick.',
  },
  {
    icon: Icon.access,
    title: 'Accessible UI',
    text: 'Keyboard navigation, focus management, and accessible forms and data tables that work for everyone.',
  },
  {
    icon: Icon.check,
    title: 'Testing and code quality',
    text: 'Unit, integration and end-to-end tests with Jest, React Testing Library and Playwright, plus thoughtful code reviews.',
  },
];

/** Decorative floating glass bubbles, rings and particles (reference-inspired background). */
function Orbs({ variant = 'hero' }: { variant?: 'hero' | 'about' }) {
  return (
    <div className={`orbs orbs-${variant}`} aria-hidden="true">
      <span className="orb-core" />
      <span className="orb-ring r1" />
      <span className="orb-ring r2" />
      <span className="bubble-orb o1">{Icon.code}</span>
      <span className="bubble-orb o2" />
      <span className="bubble-orb o3">{Icon.diamond}</span>
      <span className="bubble-orb o4">{Icon.atom}</span>
      <span className="bubble-orb o5" />
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i} className="particle" style={{ '--i': i, '--t': `${18 + ((i * 37) % 60)}%` } as React.CSSProperties} />
      ))}
    </div>
  );
}

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

function readTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function Avatar({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`avatar avatar-${size}`}>
      {failed ? (
        <span aria-hidden="true">LM</span>
      ) : (
        <img src={profile.photo} alt={`Photo of ${profile.shortName}`} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

function StatCard({ target, suffix = '', label }: { target: number; suffix?: string; label: string }) {
  const { ref, value } = useCountUp(target);
  return (
    <div className="tile stat" onPointerMove={spotlight} data-reveal>
      <p className="stat-num" ref={ref as React.RefObject<HTMLParagraphElement>}>
        {value}
        {suffix}
      </p>
      <p className="stat-label">{label}</p>
    </div>
  );
}

function ClockInline() {
  const time = useClock('Asia/Kolkata');
  return (
    <span>
      {Icon.clock} {time} my time
    </span>
  );
}

/** Scroll-linked progress for the experience timeline line. */
function useTimelineProgress() {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      el.style.setProperty('--progress', p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return ref;
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const askInputRef = useRef<HTMLInputElement>(null);
  const timelineRef = useTimelineProgress();
  const typed = useTypewriter(ROLES);
  useRevealAll();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty('--scroll', String(max > 0 ? window.scrollY / max : 0));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Global shortcut: Ctrl/⌘ + K opens the command menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Soft glow that follows the cursor (fine pointers only)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty('--cx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cy', `${e.clientY}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', next);
      } catch {
        /* storage unavailable: theme still applies for this visit */
      }
      return next;
    });
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setToast('Email copied to clipboard');
    } catch {
      setToast(profile.email);
    }
  }, []);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const commands: Command[] = useMemo(
    () => [
      { id: 'ask', label: 'Ask my AI a question', group: 'AI', icon: Icon.sparkle, run: () => { go('top'); askInputRef.current?.focus(); } },
      ...SECTIONS.map((s) => ({ id: `go-${s.id}`, label: `Go to ${s.label}`, group: 'Navigate', icon: Icon.arrow, run: () => go(s.id) })),
      { id: 'copy', label: 'Copy email address', group: 'Contact', icon: Icon.copy, run: copyEmail },
      { id: 'mail', label: 'Send an email', group: 'Contact', icon: Icon.mail, run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: 'linkedin', label: 'Open LinkedIn', group: 'Contact', icon: Icon.linkedin, run: () => window.open(profile.linkedin, '_blank', 'noopener') },
      { id: 'github', label: 'Open GitHub', group: 'Contact', icon: Icon.github, run: () => window.open(profile.github, '_blank', 'noopener') },
      { id: 'resume', label: 'Download résumé', group: 'General', icon: Icon.download, run: () => window.open(profile.resume, '_blank') },
      { id: 'theme', label: 'Toggle light / dark theme', group: 'General', icon: theme === 'dark' ? Icon.sun : Icon.moon, run: toggleTheme },
    ],
    [copyEmail, toggleTheme, theme],
  );

  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <div className="cursor-glow" aria-hidden="true" />

      {/* ---------- Floating nav ---------- */}
      <header className={`topbar${scrolled ? ' is-scrolled' : ''}`}>
        <span className="scroll-progress" aria-hidden="true" />
        <nav className="container topbar-inner" aria-label="Main">
          <a href="#top" className="brand" aria-label="Back to top">
            LM
          </a>
          <ul className="nav-links">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.label}</a>
              </li>
            ))}
          </ul>
          <button type="button" className="kbd-btn" onClick={() => setPaletteOpen(true)} aria-label="Open command menu">
            {Icon.search}
            <span className="kbd-hint">
              <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd>
              <kbd>K</kbd>
            </span>
          </button>
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? Icon.sun : Icon.moon}
          </button>
        </nav>
      </header>

      <main>
        {/* ---------- Hero ---------- */}
        <section id="top" className="hero" onPointerMove={spotlight}>
          <div className="aurora" aria-hidden="true">
            <span className="blob b1" />
            <span className="blob b2" />
            <span className="blob b3" />
          </div>
          <div className="grid-bg" aria-hidden="true" />
          <Orbs />

          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="hero-meta enter" style={{ '--d': '0ms' } as React.CSSProperties}>
                <Avatar />
                <span className="pill">
                  <span className="pill-dot" aria-hidden="true" />
                  Open to senior frontend roles
                </span>
              </div>
              <h1 className="hero-title enter" style={{ '--d': '120ms' } as React.CSSProperties}>
                Hi, I’m <span className="gradient-text">Lakshmi</span>.
              </h1>
              <p className="hero-typed enter" style={{ '--d': '240ms' } as React.CSSProperties}>
                I build <span className="typed">{typed}</span>
                <span className="caret" aria-hidden="true" />
              </p>
              <p className="hero-lede enter" style={{ '--d': '360ms' } as React.CSSProperties}>
                Senior frontend developer in {profile.location} with {about.years} years of experience in React,
                TypeScript and Redux Toolkit. I turn designs into interfaces that are fast, accessible and a pleasure
                to maintain.
              </p>
              <div className="hero-actions enter" style={{ '--d': '480ms' } as React.CSSProperties}>
                <a className="btn btn-glow" href={`mailto:${profile.email}`}>
                  {Icon.mail}
                  Get in touch
                </a>
                <a className="btn btn-ghost" href={profile.resume} download>
                  {Icon.download}
                  Résumé
                </a>
                <div className="hero-socials">
                  <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    {Icon.github}
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    {Icon.linkedin}
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-ai enter" style={{ '--d': '300ms' } as React.CSSProperties}>
              <AskAI ref={askInputRef} />
            </div>
          </div>

          <a href="#about" className="scroll-cue" aria-label="Scroll to About">
            <span />
          </a>
        </section>

        {/* ---------- About: why work with me ---------- */}
        <section id="about" className="section section-orbs">
          <Orbs variant="about" />
          <div className="container">
            <header className="section-head" data-reveal>
              <h2 className="gradient-text">Why Work With Me</h2>
              <p>I care about clean code, thoughtful UI and the people who use it.</p>
            </header>

            <div className="why">
              <div className="why-copy" data-reveal>
                <p className="why-lead">
                  I turn designs into <span className="gradient-text">fast, accessible web experiences</span> that users
                  enjoy and teams can easily build on.
                </p>
                <p>
                  With <strong>{about.years}+ years</strong> of building production applications, I’ve worked on
                  enterprise products for <strong>finance</strong>, <strong>healthcare</strong> and{' '}
                  <strong>infrastructure inspection</strong>. I focus on writing clean, maintainable code while keeping
                  the <strong>business goal</strong> behind each feature in mind.
                </p>
                <p>
                  I work with modern tools like <strong>React</strong>, <strong>TypeScript</strong>,{' '}
                  <strong>Redux Toolkit</strong>, <strong>Tailwind CSS</strong> and <strong>Three.js</strong>, test
                  with <strong>Jest</strong> and <strong>Playwright</strong>, and pick up backend work in{' '}
                  <strong>Go</strong> when the team needs it. I also build with AI every day and I’m a{' '}
                  <strong>Claude Certified Architect</strong>.
                </p>
                <div className="why-meta">
                  <span>{Icon.pin} {profile.location}</span>
                  <ClockInline />
                  <span>{Icon.briefcase} {roles[0].title} at {roles[0].company}</span>
                </div>
              </div>

              <div className="stats">
                <StatCard target={about.years} suffix="+" label="Years experience" />
                <StatCard target={3} label="Companies" />
                <StatCard target={40} suffix="%" label="Faster development with my component library" />
                <StatCard target={60} suffix="%" label="Fewer redundant API calls" />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section id="services" className="section">
          <div className="container">
            <header className="section-head" data-reveal>
              <h2 className="gradient-text">What I Do</h2>
              <p>How I can help your team build better products.</p>
            </header>
            <div className="services">
              {SERVICES.map((s) => (
                <article key={s.title} className="tile service" onPointerMove={spotlight} data-reveal>
                  <span className="service-icon">{s.icon}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>

            <div className="tile tile-stack" data-reveal>
              <p className="tile-label">My everyday toolkit</p>
              <div className="marquee" aria-label={MARQUEE.join(', ')}>
                <div className="marquee-track" aria-hidden="true">
                  {[...MARQUEE, ...MARQUEE].map((m, i) => (
                    <span key={i} className="marquee-item">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Experience ---------- */}
        <section id="experience" className="section">
          <div className="container">
            <header className="section-head" data-reveal>
              <h2 className="gradient-text">Experience</h2>
              <p>Five years, three teams, one constant: React.</p>
            </header>

            <ol className="timeline" ref={timelineRef}>
              {roles.map((r, i) => (
                <li key={r.company} className="tl-item" data-reveal>
                  <span className={`tl-dot${i === 0 ? ' is-current' : ''}`} aria-hidden="true" />
                  <div className="tl-card" onPointerMove={spotlight}>
                    <div className="tl-top">
                      <div>
                        <h3>{r.title}</h3>
                        <p className="tl-company">{r.company}</p>
                      </div>
                      <p className="tl-date">
                        {i === 0 && <span className="now-badge">Now</span>}
                        {r.start} – {r.end}
                      </p>
                    </div>
                    <ul className="tl-points">
                      {r.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <ul className="tags" aria-label="Technologies">
                      {r.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Skills ---------- */}
        <section id="skills" className="section">
          <div className="container">
            <header className="section-head" data-reveal>
              <h2 className="gradient-text">Skills & Tools</h2>
              <p>The things I reach for to get good work out the door.</p>
            </header>
            <div className="skills">
              {skillGroups.map((g) => (
                <div key={g.name} className="tile skill-card" onPointerMove={spotlight} data-reveal>
                  <h3>{g.name}</h3>
                  <ul className="tags tags-lg">
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="tile skill-card skill-edu" onPointerMove={spotlight} data-reveal>
                <h3>Education</h3>
                <p className="tile-title">BSc in Mathematics, Physics and Computer Science</p>
                <p className="tile-label">Adikavi Nannaya University, 2017 – 2021</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="section">
          <div className="container">
            <div className="cta" onPointerMove={spotlight} data-reveal>
              <div className="aurora aurora-cta" aria-hidden="true">
                <span className="blob b1" />
                <span className="blob b2" />
              </div>
              <h2>
                Let’s build something
                <br />
                <span className="gradient-text">great together.</span>
              </h2>
              <p>
                I’m looking for my next senior frontend role. Whether you’re hiring or just want to say hello, my inbox
                is always open.
              </p>
              <div className="cta-actions">
                <a className="btn btn-glow btn-lg" href={`mailto:${profile.email}`}>
                  {Icon.mail}
                  Say hello
                </a>
                <button type="button" className="btn btn-ghost btn-lg" onClick={copyEmail}>
                  {Icon.copy}
                  Copy email
                </button>
              </div>
              <div className="cta-socials">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  {Icon.linkedin} LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  {Icon.github} GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} {profile.shortName}</p>
          <p>
            Built with React, TypeScript and Claude. Press{' '}
            <button type="button" className="link-btn" onClick={() => setPaletteOpen(true)}>
              <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd> <kbd>K</kbd>
            </button>{' '}
            to explore.
          </p>
        </div>
      </footer>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} commands={commands} />

      <div className={`toast${toast ? ' is-shown' : ''}`} role="status" aria-live="polite">
        {Icon.check}
        {toast}
      </div>
    </>
  );
}
