import React, { useEffect, useRef, useState, useCallback } from 'react';
import './App.css';

// ─── Custom Cursor ───────────────────────────────────────────────────────────
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const raf = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e) => { pos.current = { x: e.clientX, y: e.clientY }; setVisible(true); };
    const hover = () => { dot.current?.classList.add('hovering'); ring.current?.classList.add('hovering'); };
    const unhover = () => { dot.current?.classList.remove('hovering'); ring.current?.classList.remove('hovering'); };
    window.addEventListener('mousemove', move);
    const addHover = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach(el => {
        el.addEventListener('mouseenter', hover);
        el.addEventListener('mouseleave', unhover);
      });
    };
    addHover();
    const animate = () => {
      if (dot.current) { dot.current.style.left = pos.current.x + 'px'; dot.current.style.top = pos.current.y + 'px'; }
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.1;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.1;
      if (ring.current) { ring.current.style.left = ringPos.current.x + 'px'; ring.current.style.top = ringPos.current.y + 'px'; }
      raf.current = requestAnimationFrame(animate);
    };
    animate();
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf.current); };
  }, []);

  if (!visible) return null;
  return (<><div className="cursor" ref={dot} /><div className="cursor-ring" ref={ring} /></>);
}

// ─── useInView hook ──────────────────────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── Nav ─────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  const links = ['About', 'Skills', 'Projects', 'Certifications', 'Contact'];
  const close = useCallback(() => setMenuOpen(false), []);
  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#hero" className="nav-logo">PD<span className="accent-dot">.</span></a>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map(l => <li key={l}><a href={`#${l.toLowerCase()}`} onClick={close}>{l}</a></li>)}
      </ul>
      <div className="nav-right">
        <a href="https://github.com/prasithmandara" target="_blank" rel="noreferrer" className="nav-gh-btn">GitHub</a>
        <button className={`nav-burger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(o => !o)} aria-label="menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
const ROLES = ['Full-Stack Developer', 'CS Undergraduate', 'ML Enthusiast', 'Open Source Contributor'];

function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [fade, setFade] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => { setRoleIdx(i => (i + 1) % ROLES.length); setFade(true); }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-grid" />
      </div>
      <div className={`hero-inner container ${loaded ? 'loaded' : ''}`}>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            <span>Available for opportunities</span>
          </div>
          <h1 className="hero-name">
            Prasith<br /><span className="hero-name-outline">Dissanayake</span>
          </h1>
          <div className="hero-role-wrap">
            <span className={`hero-role ${fade ? 'fade-in' : 'fade-out'}`}>{ROLES[roleIdx]}</span>
          </div>
          <p className="hero-sub">Computer Science Undergraduate at University of Westminster.<br />Building scalable digital experiences with modern tech.</p>
          <div className="hero-actions">
            <a href="#projects" className="btn-main">View Work <span className="btn-arrow">↓</span></a>
            <a href="#contact" className="btn-outline">Get in Touch</a>
          </div>
          <div className="hero-socials">
            {[
              { label: 'GitHub', href: 'https://github.com/prasithmandara' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prasith-dissanayake' },
              { label: 'Email', href: 'mailto:prasithmandara@gmail.com' },
            ].map(s => <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="social-link">{s.label}</a>)}
          </div>
        </div>
        <div className="hero-photo-side">
          <div className="hero-photo-frame">
            <img src={process.env.PUBLIC_URL + '/prasith.jpeg'} alt="Prasith Dissanayake" className="hero-photo" />
            <div className="hero-photo-deco" />
          </div>
          <div className="hero-stats">
            {[['3+', 'Years Coding'], ['6+', 'Projects'], ['5+', 'Certs']].map(([n, l]) => (
              <div key={l} className="hero-stat">
                <span className="stat-num">{n}</span>
                <span className="stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="scroll down">
        <div className="scroll-mouse"><div className="scroll-wheel" /></div>
        <span>Scroll</span>
      </a>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────
function About() {
  const [ref, visible] = useInView();
  return (
    <section id="about" className="about section">
      <div className="container" ref={ref}>
        <div className={`about-inner ${visible ? 'in-view' : ''}`}>
          <div className="about-left">
            <p className="eyebrow">About Me</p>
            <h2 className="section-h2">Crafting Digital<br /><em>Experiences</em></h2>
            <p className="body-text">I'm Prasith Mandara Jayawardana Dissanayake, A passionate CS undergraduate at the University of Westminster with 3+ years of hands-on development experience. I specialize in building modern, scalable applications from frontend to backend.</p>
            <p className="body-text">Beyond code, I've led teams as CEO of Rahula College Media Unit and contributed as an IEEE Global Member and Robotics & Automation Society participant where technology meets real-world impact.</p>
            <div className="about-chips">
              {['Problem Solver', 'Team Leader', 'IEEE Member', 'Open Source'].map(c => <span key={c} className="pill">{c}</span>)}
            </div>
          </div>
          <div className="about-right">
            <div className="about-card">
              <div className="about-card-header">
                <span className="mono text-accent">const</span> <span className="mono text-muted">prasith</span> <span className="mono">=</span> <span className="mono">{`{`}</span>
              </div>
              {[
                ['role', '"Full-Stack Developer"'],
                ['location', '"Matara, Sri Lanka"'],
                ['university', '"University of Westminster"'],
                ['degree', '"BSc Computer Science"'],
                ['focus', '["React", "Python", "ML", "Java"]'],
                ['available', 'true'],
              ].map(([k, v]) => (
                <div key={k} className="code-line">
                  <span className="mono code-key">  {k}</span>
                  <span className="mono code-colon">: </span>
                  <span className={`mono ${v === 'true' ? 'code-bool' : v.startsWith('"') ? 'code-str' : 'code-arr'}`}>{v}</span>
                  <span className="mono">,</span>
                </div>
              ))}
              <div className="mono">{`}`}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Skills ──────────────────────────────────────────────────────────────────
const SKILL_GROUPS = [
  { label: 'Languages', icon: '⌨', items: ['JavaScript', 'Python', 'Java', 'HTML/CSS', 'SQL'] },
  { label: 'Frontend', icon: '🎨', items: ['ReactJS', 'TailwindCSS', 'Responsive Design', 'UI/UX'] },
  { label: 'Backend & DB', icon: '🗄', items: ['Node.js', 'MongoDB', 'PostgreSQL', 'Firebase'] },
  { label: 'AI & Tools', icon: '🤖', items: ['Scikit-learn', 'Machine Learning', 'Git', 'Postman'] },
];

function Skills() {
  const [ref, visible] = useInView();
  return (
    <section id="skills" className="skills section">
      <div className="container" ref={ref}>
        <p className="eyebrow center">Expertise</p>
        <h2 className={`section-h2 center ${visible ? 'in-view' : ''}`}>Skills &amp; Tech Stack</h2>
        <div className={`skills-grid ${visible ? 'in-view' : ''}`}>
          {SKILL_GROUPS.map((g, gi) => (
            <div key={g.label} className="skill-card" style={{ transitionDelay: `${gi * 100}ms` }}>
              <div className="skill-card-header">
                <span className="skill-icon">{g.icon}</span>
                <h3 className="skill-label">{g.label}</h3>
              </div>
              <ul className="skill-items">
                {g.items.map(item => (
                  <li key={item} className="skill-item">
                    <span className="skill-dot" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={`tech-wall ${visible ? 'in-view' : ''}`}>
          {['ReactJS', 'Node.js', 'Python', 'JavaScript', 'Java', 'MongoDB', 'PostgreSQL', 'Firebase', 'TailwindCSS', 'Git', 'Scikit-learn', 'Machine Learning', 'HTML/CSS', 'SQL', 'Postman'].map(t => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Projects ────────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    num: '01', title: 'PETHUB', sub: 'Complete Veterinary Care Platform',
    desc: 'Full-stack web app integrating Vet-Booking, Pet tracking, Health management, Shopping, and Adoption into a single platform.',
    tags: ['React', 'MongoDB', 'Full-Stack', 'Agile'], link: 'https://pethub.it.com', accent: '#43e8d8',
  },
  {
    num: '02', title: 'MediQueue', sub: 'Intelligent Healthcare Triage System',
    desc: 'ML-powered healthcare app analyzing symptoms, predicting diseases with confidence scores, and prioritizing patients by urgency.',
    tags: ['Machine Learning', 'React', 'PostgreSQL', 'Python'], link: 'https://prasithmandara.github.io/MediQueue/', accent: '#6c63ff',
  },
  {
    num: '03', title: 'Property Hub', sub: 'Real Estate Platform',
    desc: 'Responsive frontend web application for browsing and searching property listings with a clean, modern interface.',
    tags: ['React', 'UI/UX', 'Component Architecture'], link: 'https://prasithmandara.github.io/property-hub/', accent: '#ff6584',
  },
  {
    num: '04', title: 'Lanka Fuel', sub: 'Fuel Availability Tracker',
    desc: 'Real-time web app helping users locate fuel stations and reduce waiting time during shortages using Firebase.',
    tags: ['Firebase', 'Real-time', 'UI'], link: 'https://prasithmandara.github.io/Lanka-Fuel/', accent: '#f0c060',
  },
  {
    num: '05', title: 'Sinhala OCR', sub: 'Character Recognition System',
    desc: 'ML-based application to recognize and classify Sinhala characters from image inputs using trained neural models.',
    tags: ['Machine Learning', 'Python', 'Computer Vision'], link: null, accent: '#43e8d8',
  },
  {
    num: '06', title: 'Library System', sub: 'Management Application',
    desc: 'OOP-based system for managing book records and user transactions with book issuing and returning flows.',
    tags: ['Java', 'OOP', 'Database'], link: null, accent: '#a78bfa',
  },
];

function ProjectCard({ project, index, visible }) {
  return (
    <div className={`proj-card ${visible ? 'in-view' : ''}`} style={{ transitionDelay: `${index * 80}ms`, '--accent-c': project.accent }}>
      <div className="proj-top">
        <span className="proj-num">{project.num}</span>
        {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="proj-ext" aria-label="Live Demo">↗</a>}
      </div>
      <h3 className="proj-title">{project.title}</h3>
      <p className="proj-sub">{project.sub}</p>
      <p className="proj-desc">{project.desc}</p>
      <div className="proj-tags">
        {project.tags.map(t => <span key={t} className="proj-tag">{t}</span>)}
      </div>
      <div className="proj-bar" style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }} />
    </div>
  );
}

function Projects() {
  const [ref, visible] = useInView();
  return (
    <section id="projects" className="projects section">
      <div className="container" ref={ref}>
        <p className="eyebrow center">Work</p>
        <h2 className={`section-h2 center ${visible ? 'in-view' : ''}`}>Featured Projects</h2>
        <div className="proj-grid">
          {PROJECTS.map((p, i) => <ProjectCard key={p.title} project={p} index={i} visible={visible} />)}
        </div>
      </div>
    </section>
  );
}

// ─── Certifications ──────────────────────────────────────────────────────────
const CERTS = [
  { title: 'Programming in Python', issuer: 'University of Moratuwa · Open Learning' },
  { title: 'ML & AI Beginners Course', issuer: 'School of AI · Udemy' },
  { title: 'Learning Python', issuer: 'LinkedIn Learning' },
  { title: 'Python OOP', issuer: 'LinkedIn Learning' },
  { title: 'Advanced Python: Working with Databases', issuer: 'LinkedIn Learning' },
  { title: 'Python GUI Development with Tkinter', issuer: 'LinkedIn Learning' },
];

const ACTIVITIES = [
  { icon: '⚡', label: 'IEEE Global Member' },
  { icon: '🤖', label: 'Robotics & Automation Society' },
  { icon: '📡', label: 'All Island Schools Media Association' },
  { icon: '👔', label: 'CEO · Rahula College Media Unit 2021–22' },
];

function Certifications() {
  const [ref, visible] = useInView();
  return (
    <section id="certifications" className="certs section">
      <div className="container" ref={ref}>
        <p className="eyebrow center">Achievements</p>
        <h2 className={`section-h2 center ${visible ? 'in-view' : ''}`}>Certifications &amp; Leadership</h2>
        <div className={`certs-wrap ${visible ? 'in-view' : ''}`}>
          <div className="certs-col">
            <h3 className="sub-heading">Certifications</h3>
            {CERTS.map((c, i) => (
              <div key={c.title} className="cert-row" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="cert-icon">✦</span>
                <div>
                  <p className="cert-name">{c.title}</p>
                  <p className="cert-issuer">{c.issuer}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="activities-col">
            <h3 className="sub-heading">Leadership</h3>
            {ACTIVITIES.map(a => (
              <div key={a.label} className="activity-row">
                <span className="activity-icon">{a.icon}</span>
                <span className="activity-label">{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────
function Contact() {
  const [ref, visible] = useInView();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = e => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => { setStatus('sent'); setForm({ name: '', email: '', message: '' }); }, 1400);
  };
  return (
    <section id="contact" className="contact section">
      <div className="container" ref={ref}>
        <p className="eyebrow center">Let's Talk</p>
        <h2 className={`section-h2 center ${visible ? 'in-view' : ''}`}>Get In Touch</h2>
        <div className={`contact-inner ${visible ? 'in-view' : ''}`}>
          <div className="contact-left">
            <p className="contact-blurb">Open to internships, freelance projects, and full-time opportunities. Let's build something remarkable together.</p>
            <div className="contact-details">
              {[
                { label: 'Email', val: 'prasithmandara@gmail.com', href: 'mailto:prasithmandara@gmail.com' },
                { label: 'Phone', val: '+94 71 893 0410', href: 'tel:+94718930410' },
                { label: 'Location', val: 'Matara, Sri Lanka', href: null },
                { label: 'LinkedIn', val: '/in/prasith-dissanayake', href: 'https://www.linkedin.com/in/prasith-dissanayake' },
              ].map(d => (
                <div key={d.label} className="contact-item">
                  <span className="contact-label">{d.label}</span>
                  {d.href
                    ? <a href={d.href} className="contact-val" target={d.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{d.val}</a>
                    : <span className="contact-val">{d.val}</span>}
                </div>
              ))}
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            {status === 'sent'
              ? <div className="form-success"><span>✓</span><p>Message sent! I'll be in touch soon.</p></div>
              : <>
                  <div className="form-row">
                    <div className="form-field">
                      <label>Name</label>
                      <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
                    </div>
                    <div className="form-field">
                      <label>Email</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" />
                    </div>
                  </div>
                  <div className="form-field">
                    <label>Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="What's on your mind?" />
                  </div>
                  <button type="submit" className="btn-main btn-full" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Send Message →'}
                  </button>
                </>}
          </form>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="footer-logo">PD<span className="accent-dot">.</span></span>
        <p className="footer-copy">© 2026 Prasith Dissanayake</p>
        <div className="footer-links">
          <a href="https://github.com/prasithmandara" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/prasith-dissanayake" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
