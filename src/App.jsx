import { useEffect, useState } from 'react'
import './App.css'

import profilePhoto from './assets/profile.png'
import { supabase } from './lib/supabase'

// ─── DATA ─────────────────────────────────────────────────────────────────────

const STATS = [
  { num: '6',  suffix: '+', label: 'Years Experience' },
  { num: '10', suffix: '+', label: 'Concurrent Projects' },
  { lines: ['$20M+', '₪50M+'], label: 'Budget Managed' },
  { num: '8',  suffix: '+', label: 'Vendors & Partners' },
]

const EXPERIENCE = [
  {
    title: 'Program Manager, “Erez” Program',
    org: 'Enterprise Technology Division · Government Sector',
    period: '2022 — Present',
    bullets: [
      'Manage 10+ concurrent projects across networks and communications, data center infrastructure, control systems and encryption, from requirements and planning through implementation, across multiple sites and 8+ vendors.',
      'Use Agile and Waterfall methodologies according to project type, risk and complexity.',
      'Implemented a unit-wide project management platform and introduced sprint-based planning, replacing fragmented tracking with one shared workflow.',
      'Lead a multi-year IP network modernization and convergence program, migrating high-bandwidth services to a new communications architecture across multiple sites.',
      'Manage program budgets exceeding $20M and ₪50M, including annual planning, procurement forecasting, lifecycle cost (LCC) analysis and risk prioritization.',
      'Led three R&D projects with startups in quantum computing, encryption and resilience, defining technical requirements, HLDs and product specifications, including the design of a management platform for one of the solutions.',
      'Oversee the unit\'s finance and project portfolio, including resource allocation, budgeting and portfolio planning.',
      'Built dashboards, roadmaps and procurement documents, including RFI, RFP and SOW, used for project tracking, vendor selection and management decisions.',
    ],
  },
  {
    title: 'System Operational Commander',
    org: 'Enterprise Technology Division · Government Sector',
    period: '2020 — 2022',
    bullets: [
      'Led technical and operational projects to maintain intelligence system readiness, including new system rollouts and upgrades across departments.',
      'Led projects with other units, including a communications bandwidth expansion initiative.',
    ],
  },
]

const EDUCATION = [
  {
    icon: '🎓', color: 'purple', type: 'degree',
    degree: 'B.A in Social Sciences & Cyber, "Magen" Program',
    school: 'Bar-Ilan University',
    year: '2022 — 2024',
  },
  {
    icon: '🎓', color: 'blue', type: 'degree',
    degree: 'M.Sc. in Engineering and Management',
    school: 'Afeka College of Engineering',
    year: 'Expected 2026',
  },
  {
    icon: '📜', color: 'cyan', type: 'certs',
    degree: 'Certifications',
    certs: [
      { name: 'Product Management',          issuer: 'John Bryce', year: '2024' },
      { name: 'CCNA',                         issuer: 'Cisco',      year: '2024' },
      { name: 'Advanced Project Management',  issuer: 'Campus-IL',  year: '2024' },
      { name: 'Digital Marketing',            issuer: 'Google',     year: '2022' },
      { name: 'Stock Market & Finance',       issuer: 'Self-Study', year: '2020' },
    ],
  },
]

const SKILL_GROUPS = [
  { label: 'Program Management', tags: ['Portfolio Management', 'Stakeholder Management', 'Agile / Scrum', 'Risk Management', 'Budget & Procurement', 'LCC'] },
  { label: 'Technology',         tags: ['Network Infrastructure', 'IP Networking', 'Telecommunications', 'Data Centers', 'Encryption', 'Control Systems'] },
  { label: 'Delivery',           tags: ['RFI / RFP / SOW', 'HLD', 'Technical Specifications', 'Vendor Management', 'Roadmaps', 'R&D'] },
  { label: 'Tools',              tags: ['Clarity', 'MS Project', 'Monday.com', 'Excel', 'PowerPoint', 'R'] },
]

const BARS = [
  { label: 'Program & Portfolio Management', level: 'Expert',     width: '95%' },
  { label: 'Agile / Scrum',                  level: 'Advanced',   width: '88%' },
  { label: 'Networks & Infrastructure',      level: 'Advanced',   width: '85%' },
  { label: 'Budget & Finance',               level: 'Advanced',   width: '88%' },
  { label: 'Data Analysis (R)',              level: 'Proficient', width: '75%' },
  { label: 'R&D Leadership',                 level: 'Advanced',   width: '82%' },
]

const AI_TOOLS = [
  { name: 'AI Generative Tools',          icon: '🤖', desc: 'Prompt engineering & AI-assisted workflows', proficiency: 'Daily Use' },
  { name: 'Clarity · Monday · MS Project',icon: '📊', desc: 'End-to-end project tracking & planning',    proficiency: 'Expert' },
  { name: 'GitHub',                        icon: '🐙', desc: 'Version control & collaboration',           proficiency: 'Advanced' },
  { name: 'Claude',                        icon: '✨', desc: 'Strategy, analysis & writing',              proficiency: 'Daily Use' },
  { name: 'Power BI',                      icon: '📈', desc: 'Data visualization & reporting',            proficiency: 'Proficient' },
]

const PROJECTS = [
  {
    name: 'IP Network Modernization & Convergence',
    desc: 'Multi-year program migrating high-bandwidth communications services onto a new network architecture across multiple sites.',
    impact: '💼 Planning, procurement and deployment managed end to end',
    tags: ['Network Architecture', 'Infrastructure Modernization', 'Agile'],
    link: 'https://www.linkedin.com/in/aviel-cohen-143423200/',
  },
  {
    name: 'Unit-Wide Project Management Platform',
    desc: 'Implemented a new project management platform and introduced sprint-based planning across the portfolio, replacing fragmented tracking with one shared workflow.',
    impact: '💼 Adopted across 10+ concurrent projects',
    tags: ['Process Design', 'Agile Transformation', 'Portfolio Management'],
    link: 'https://www.linkedin.com/in/aviel-cohen-143423200/',
  },
  {
    name: 'R&D Partnerships with Startups',
    desc: 'Led three R&D projects with startups in quantum computing, encryption and resilience, taking each from technical requirements through HLDs and product specifications.',
    impact: '💼 Includes the design of a management platform for one of the solutions',
    tags: ['R&D Leadership', 'HLD & Specifications', 'Startups'],
    link: 'https://www.linkedin.com/in/aviel-cohen-143423200/',
  },
]

// ─── ICONS ────────────────────────────────────────────────────────────────────

function IconMail({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,12 2,6"/>
    </svg>
  )
}
function IconLinkedIn({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
    </svg>
  )
}
function IconGitHub({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  )
}
function IconArrow() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M17 7H7M17 7v10"/>
    </svg>
  )
}

// ─── HOOKS ────────────────────────────────────────────────────────────────────

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function useNavScroll() {
  useEffect(() => {
    const nav = document.querySelector('nav')
    const onScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  useReveal()
  useNavScroll()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitState, setSubmitState] = useState('idle') // idle | loading | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    if (!supabase) {
      setSubmitState('error')
      return
    }
    setSubmitState('loading')
    const { data, error } = await supabase.from('contacts').insert([
      { name: form.name, email: form.email, message: form.message },
    ])
    console.log('[Supabase] data:', data, 'error:', error)
    if (error) {
      console.error('[Supabase] Insert error:', JSON.stringify(error))
      setSubmitState('error')
    } else {
      setSubmitState('success')
      setForm({ name: '', email: '', message: '' })
    }
  }

  return (
    <>
      {/* ── NAV ─────────────────────────────────────────────────────────── */}
      <nav>
        <div className="nav-logo">Aviel Cohen</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#ai-tools">AI &amp; Tools</a></li>
          <li><a href="#contact" className="nav-cta">Contact</a></li>
        </ul>
      </nav>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="hero-section" id="about">
        <div className="hero-grid-bg" />
        <div className="hero-glow-1" />
        <div className="hero-glow-2" />

        <div className="hero-inner">
          {/* LEFT: content */}
          <div className="hero-content">
            <div className="hero-badges">
              <div className="hero-badge">Available for Opportunities</div>
              <div className="hero-badge hero-badge--alt">Open to Relocation</div>
              <div className="hero-badge hero-badge--violet">🎯 Program Manager</div>
              <div className="hero-badge hero-badge--green">⚡ Available Immediately</div>
            </div>

            <h1 className="hero-name">Aviel<br /><span>Cohen</span></h1>

            <p className="hero-role">
              Program Manager · Infrastructure, Networks &amp; Technology Programs
              <span className="hero-role-sub">Managing $20M+ · ₪50M+ infrastructure &amp; technology programs · Agile · Government Sector</span>
            </p>

            <p className="hero-prop">
              6+ years managing complex technology programs &nbsp;·&nbsp; Financial Management &amp; Analysis
            </p>

            <p className="hero-desc">
              Program Manager with 6+ years of leadership experience in infrastructure and technology delivery.
              Currently managing a portfolio of 10+ concurrent projects across networks and communications, data
              center infrastructure, control systems and encryption, alongside R&amp;D partnerships with startups
              in quantum computing, encryption and resilience. Seeking a Program Manager or Technical Program
              Manager role in Hi-Tech.
            </p>

            <div className="hero-actions">
              <a href="#contact-form" className="btn-primary"><IconMail /> Get in Touch</a>
              <a href="#experience" className="btn-ghost">View Experience</a>
              <a href="https://www.linkedin.com/in/aviel-cohen-143423200/" target="_blank" rel="noopener noreferrer" className="btn-icon" title="LinkedIn"><IconLinkedIn /></a>
              <a href="https://github.com/Cohenaviel" target="_blank" rel="noopener noreferrer" className="btn-icon" title="GitHub"><IconGitHub /></a>
            </div>
          </div>

          {/* RIGHT: photo */}
          <div className="hero-photo-col">
            <div className="hero-photo-glow" />
            {profilePhoto ? (
              <img src={profilePhoto} alt="Aviel Cohen" className="hero-photo" />
            ) : (
              <div className="hero-photo-placeholder">
                <div className="placeholder-initials">AC</div>
                <div className="placeholder-hint">Save photo as<br />src/assets/photo-raw.jpg<br />then run process-photo.py</div>
              </div>
            )}
          </div>
        </div>

        {/* Stats bar */}
        <div className="hero-stats-bar">
          <div className="hero-stats-inner">
            {STATS.map((s) => (
              <div className="stat" key={s.label}>
                {s.lines ? (
                  <div className="stat-num stat-num--split">{s.lines.join(' · ')}</div>
                ) : (
                  <div className="stat-num">{s.num}<span>{s.suffix}</span></div>
                )}
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* ── EXPERIENCE ──────────────────────────────────────────────────── */}
      <div className="section-wrap" id="experience">
        <div className="section-label reveal">Work Experience</div>
        <h2 className="section-title reveal">Where I've <em>Made Impact</em></h2>
        <div className="timeline">
          {EXPERIENCE.map((job) => (
            <div className="timeline-item reveal" key={job.title}>
              <div className="timeline-dot" />
              <div className="job-header">
                <div className="job-title">{job.title}</div>
                <div className="job-period">{job.period}</div>
              </div>
              <div className="job-org">{job.org}</div>
              <ul className="job-bullets">
                {job.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <hr className="divider" />

      {/* ── EDUCATION ───────────────────────────────────────────────────── */}
      <div className="section-wrap" id="education">
        <div className="section-label reveal">Education &amp; Certifications</div>
        <h2 className="section-title reveal">Academic <em>Background</em></h2>
        <div className="edu-grid">
          {EDUCATION.map((e) => (
            <div className="edu-card reveal" key={e.degree}>
              <div className={`edu-icon ${e.color}`}>{e.icon}</div>
              <div className="edu-degree">{e.degree}</div>
              {e.type === 'degree' ? (
                <><div className="edu-school">{e.school}</div><div className="edu-year">{e.year}</div></>
              ) : (
                <ul className="cert-list">
                  {e.certs.map((c) => (
                    <li key={c.name}>
                      <span className="cert-name">{c.name}</span>
                      <span className="cert-meta">{c.issuer} · {c.year}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      <hr className="divider" />

      {/* ── SKILLS ──────────────────────────────────────────────────────── */}
      <div className="section-wrap" id="skills">
        <div className="section-label reveal">Skills</div>
        <h2 className="section-title reveal">Core <em>Competencies</em></h2>
        <div className="skills-wrap">
          <div>
            {SKILL_GROUPS.map((g) => (
              <div className="skill-category reveal" key={g.label}>
                <div className="skill-cat-title">{g.label}</div>
                <div className="skill-tags">
                  {g.tags.map((t) => <span className="skill-tag" key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
          <div className="skills-visual reveal">
            {BARS.map((b) => (
              <div className="bar-item" key={b.label}>
                <div className="bar-label">{b.label} <span>{b.level}</span></div>
                <div className="bar-track"><div className="bar-fill" style={{ width: b.width }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="divider" />

      {/* ── AI TOOLS ────────────────────────────────────────────────────── */}
      <div className="section-wrap" id="ai-tools">
        <div className="section-label reveal">Modern Workflow</div>
        <h2 className="section-title reveal" style={{ marginBottom: 12 }}>AI-Powered <em>Workflow</em></h2>
        <p className="section-subtitle reveal">Leveraging AI tools to accelerate delivery and decision-making</p>
        <div className="ai-grid">
          {AI_TOOLS.map((tool) => (
            <div className="ai-card reveal" key={tool.name} data-tooltip={`Proficiency: ${tool.proficiency}`}>
              <div className="ai-icon">{tool.icon}</div>
              <div className="ai-name">{tool.name}</div>
              <div className="ai-desc">{tool.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <hr className="divider" />

      {/* ── PROJECTS ────────────────────────────────────────────────────── */}
      <div className="section-wrap" id="projects">
        <div className="section-label reveal">Featured Work</div>
        <h2 className="section-title reveal">Key <em>Projects</em></h2>
        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <div className="project-card reveal" key={p.name}>
              <div className="project-header">
                <h3 className="project-name">{p.name}</h3>
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-link" title="View on LinkedIn">
                  <IconArrow />
                </a>
              </div>
              <p className="project-desc">{p.desc}</p>
              {p.impact && <div className="project-impact">{p.impact}</div>}
              <div className="project-tags">
                {p.tags.map((t) => <span className="project-tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="divider" />

      {/* ── CONTACT ─────────────────────────────────────────────────────── */}
      <div className="contact-section" id="contact">
        <div className="contact-inner">
          <div className="contact-bg" />
          <div className="contact-grid">
            <div>
              <div className="section-label reveal">Contact</div>
              <h2 className="section-title reveal" style={{ marginBottom: 16 }}>Let's <em>Connect</em></h2>
              <div className="contact-items reveal">
                <a href="mailto:Cohenaviel96@Gmail.com" className="contact-item">
                  <div className="contact-icon"><IconMail size={18} /></div>
                  <span>Cohenaviel96@Gmail.com</span>
                </a>
                <a href="tel:0509962456" className="contact-item">
                  <div className="contact-icon">📱</div>
                  <span>050-9962456</span>
                </a>
                <a href="https://www.linkedin.com/in/aviel-cohen-143423200/" target="_blank" rel="noopener noreferrer" className="contact-item">
                  <div className="contact-icon"><IconLinkedIn size={18} /></div>
                  <span>linkedin.com/in/aviel-cohen-143423200</span>
                </a>
                <a href="https://github.com/Cohenaviel" target="_blank" rel="noopener noreferrer" className="contact-item">
                  <div className="contact-icon"><IconGitHub size={18} /></div>
                  <span>github.com/Cohenaviel</span>
                </a>
              </div>
            </div>

            <form id="contact-form" className="contact-form reveal" onSubmit={handleSubmit}>
              {submitState === 'success' ? (
                <div className="form-success">
                  <div className="form-success-icon">✓</div>
                  <div className="form-success-title">Message sent successfully!</div>
                  <div className="form-success-sub">I'll get back to you within 24 hours.</div>
                  <button type="button" className="btn-ghost form-reset" onClick={() => setSubmitState('idle')}>Send another message</button>
                </div>
              ) : (
                <>
                  {submitState === 'error' && (
                    <div className="form-error">שגיאה בשליחה — אנא פנה ישירות למייל: <a href="mailto:Cohenaviel96@Gmail.com" style={{color:'inherit',textDecoration:'underline'}}>Cohenaviel96@Gmail.com</a></div>
                  )}
                  <div className="form-group">
                    <label htmlFor="cf-name">Name</label>
                    <input id="cf-name" type="text" placeholder="Your name" required
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cf-email">Email</label>
                    <input id="cf-email" type="email" placeholder="your@email.com" required
                      value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cf-msg">Message</label>
                    <textarea id="cf-msg" rows={5} placeholder="Your message..." required
                      value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                  <button type="submit" className="btn-primary form-submit" disabled={submitState === 'loading'}>
                    <IconMail /> {submitState === 'loading' ? 'Sending…' : 'Send Message'}
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer>
        <div className="footer-text">© 2026 Aviel Cohen</div>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/aviel-cohen-143423200/" target="_blank" rel="noopener noreferrer" title="LinkedIn"><IconLinkedIn size={18} /></a>
          <a href="#" title="GitHub"><IconGitHub size={18} /></a>
          <a href="mailto:Cohenaviel96@Gmail.com" title="Email"><IconMail size={18} /></a>
        </div>
      </footer>
    </>
  )
}
