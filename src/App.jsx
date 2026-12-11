import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Download, MapPin, CalendarDays, BriefcaseBusiness,
  Code2, Server, Database, Sparkles, GraduationCap, Mail,
  Phone, Copy, Check, ExternalLink, Layers3, Cpu, Wrench, Terminal,
  Trophy, GitBranch, Network,
} from 'lucide-react'
import Navbar from './components/Navbar'
import Reveal from './components/Reveal'
import ResumeDownload from './components/ResumeDownload'
import { TaskoraPreview, EquiseedPreview, ConnectPreview } from './components/ProjectPreviews'
import { personal, experience, projects, skills } from './data/portfolio'

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </Reveal>
  )
}

function Hero() {
  return (
    <section id="home" className="hero-section">
      <Navbar />
      <div className="container hero-grid">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.09 } } }}>
          <motion.div className="status-pill" variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
            <span /> {personal.availability}
          </motion.div>
          <motion.h1 variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}>
            Building digital experiences that turn <em>complex ideas</em> into elegant products.
          </motion.h1>
          <motion.p className="hero-description" variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}>
            I'm Aakash Rajput, a Frontend-focused Full Stack Developer specializing in React.js, Next.js and AI-powered applications. I enjoy building scalable interfaces, intuitive user experiences and products that solve real problems.
          </motion.p>
          <motion.div className="hero-actions" variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}>
            <button className="button primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>Explore My Work <ArrowRight size={17} /></button>
            <button className="button secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Let's Connect</button>
            <ResumeDownload className="text-link"><Download size={15} /> Download Resume</ResumeDownload>
          </motion.div>
          <motion.div className="hero-meta" variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
            <div><span>Based in</span><strong><MapPin size={14} /> {personal.location}</strong></div>
            <div><span>Experience</span><strong><BriefcaseBusiness size={14} /> {personal.experience}</strong></div>
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}>
          <div className="identity-grid">
            <div className="identity-name"><span>01 / DEVELOPER</span><strong>Aakash<br />Rajput</strong></div>
            <div className="identity-mark"><div className="mark-orbit orbit-one" /><div className="mark-orbit orbit-two" /><Code2 size={34} /></div>
            <div className="stack-card">
              <div className="terminal-bar"><i /><i /><i /><span>developer.js</span></div>
              <pre><b>const</b> developer = {'{\n'}
  name: <em>"Aakash Rajput"</em>,{'\n'}
  role: <em>"Full Stack Developer"</em>,{'\n'}
  frontend: [<em>"React"</em>, <em>"Next.js"</em>],{'\n'}
  ai: [<em>"Gemini API"</em>]{'\n'}
{'}'};</pre>
            </div>
            <div className="identity-stack"><span>REACT</span><span>NEXT.JS</span><span>NODE</span></div>
          </div>
        </motion.div>
      </div>
      <button className="scroll-cue" onClick={() => document.getElementById('snapshot')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Scroll to snapshot">
        <span>SCROLL</span><i />
      </button>
    </section>
  )
}

function Snapshot() {
  const cards = [
    { icon: BriefcaseBusiness, label: 'Professional Experience', value: '1 Year', detail: 'React & Next.js Development', className: 'card-navy' },
    { icon: Code2, label: 'Core Specialization', value: 'Frontend', detail: 'React.js / Next.js', className: '' },
    { icon: Server, label: 'Full Stack', value: 'Frontend + Backend', detail: 'REST APIs / MongoDB', className: 'card-aqua' },
    { icon: Sparkles, label: 'AI Integration', value: 'Gemini API', detail: 'AI-powered product features', className: '' },
    { icon: Layers3, label: 'Development Approach', value: 'Clean Architecture', detail: 'Reusable Components / Performance', className: '' },
    { icon: GraduationCap, label: 'Education', value: 'B.Tech CSE', detail: '2021–2025', className: 'card-indigo' },
  ]
  return (
    <section id="snapshot" className="section snapshot-section">
      <div className="container">
        <SectionHeading eyebrow="Professional snapshot" title="More than just writing code." />
        <div className="bento-grid">
          {cards.map((card, i) => (
            <Reveal key={card.label} className={`snapshot-card ${card.className}`} delay={i * 0.05}>
              <card.icon size={20} />
              <div><span>{card.label}</span><strong>{card.value}</strong><p>{card.detail}</p></div>
              <ArrowUpRight className="card-arrow" size={16} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  const brings = [
    'Strong React and Next.js fundamentals.',
    'Experience converting Figma designs into responsive interfaces.',
    'API integration and frontend-backend collaboration.',
    'Full-stack application development.',
    'Authentication and role-based access control.',
    'AI API integration.',
    'Team coordination and ownership.',
    'Focus on clean, reusable code.',
  ]
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <Reveal><SectionHeading eyebrow="About" title="Engineering with a product mindset." /></Reveal>
        <Reveal className="about-copy">
          <p>I'm a developer who enjoys transforming ideas and designs into functional digital experiences. My work focuses on building modern web applications using React.js and Next.js, integrating APIs, developing reusable components, and creating intuitive interfaces.</p>
          <p>Throughout my professional experience and independent projects, I've worked across frontend development, full-stack application development, authentication systems, dashboards, database integration, and AI-powered functionality.</p>
          <p>I enjoy understanding how products work beyond their interfaces and building solutions that are maintainable, responsive, and useful.</p>
        </Reveal>
        <Reveal className="bring-card">
          <span className="eyebrow">What I bring</span>
          <div>{brings.map((item) => <div key={item}><Check size={15} /><span>{item}</span></div>)}</div>
        </Reveal>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <SectionHeading eyebrow="Professional experience" title="Building, collaborating, delivering." />
        <Reveal className="experience-card">
          <div className="experience-main">
            <div className="company-mark">ZM</div>
            <div><span className="role-label">CURRENT ROLE</span><h3>{experience.role}</h3><strong>{experience.company}</strong></div>
            <div className="experience-meta"><span><CalendarDays size={14} /> {experience.period}</span><span><MapPin size={14} /> {experience.mode}</span></div>
          </div>
          <div className="experience-body">
            <p>{experience.description}</p>
            <ul>{experience.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="tag-row">{experience.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const previewComponents = { taskora: TaskoraPreview, equiseed: EquiseedPreview, connectsphere: ConnectPreview }

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <SectionHeading eyebrow="Featured projects" title="Selected work. Real products. Practical engineering." subtitle="A collection of applications I've designed, developed, and brought to life." />
        <div className="projects-grid">
          {projects.map((project, index) => {
            const Preview = previewComponents[project.slug]
            return (
              <Reveal key={project.slug} className={`project-card ${project.featured ? 'project-featured' : ''} ${project.slug === 'connectsphere' ? 'project-connect' : ''}`} delay={index * 0.06}>
                <div className="project-preview"><Preview /></div>
                <div className="project-content">
                  <div className="project-number">0{index + 1}</div>
                  <span className="project-category">{project.category}</span>
                  <div className="project-title-row"><h3>{project.name}</h3><span>{project.period}</span></div>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.stack.slice(0, 5).map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <div className="project-actions">
                    <Link to={`/projects/${project.slug}`} className="button compact">View Case Study <ArrowRight size={15} /></Link>
                    {project.githubUrl && <a className="icon-link" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub`}><GitBranch size={17} /></a>}
                    {project.liveUrl && <a className="icon-link" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}><ExternalLink size={17} /></a>}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  const icons = [Code2, Server, Database, Sparkles, Cpu, Wrench, Terminal]
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionHeading eyebrow="Technical skills" title="My engineering toolkit." />
        <div className="skills-grid">
          {skills.map((group, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={group.title} className={`skill-card ${i < 3 ? 'skill-primary' : ''}`} delay={i * 0.04}>
                <div className="skill-head"><Icon size={18} /><h3>{group.title}</h3></div>
                <div>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <SectionHeading eyebrow="Education" title="Education & foundation." />
        <div className="education-grid">
          <Reveal className="education-card">
            <div className="education-icon"><GraduationCap /></div>
            <span>Bachelor of Technology</span><h3>Feroze Gandhi Institute of Engineering and Technology</h3>
            <div className="education-meta"><strong>2021 – 2025</strong><strong>CGPA: 7.2</strong></div><p><MapPin size={14} /> Raebareli, Uttar Pradesh</p>
          </Reveal>
          <Reveal className="education-card" delay={0.08}>
            <div className="education-icon"><Trophy /></div>
            <span>Senior Secondary Education</span><h3>Gyan Mandir Public School, CBSE</h3>
            <div className="education-meta"><strong>2020</strong><strong>84%</strong></div><p><MapPin size={14} /> Naraina, New Delhi</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Leadership() {
  return (
    <section className="section leadership-section">
      <div className="container">
        <Reveal className="leadership-card">
          <div><span className="eyebrow">Beyond the code</span><h2>Leadership & responsibility</h2></div>
          <div className="leadership-content"><span className="role-label">February 2023</span><h3>Event Organizer – College Cric Carnival</h3><p>Organized a college cricket tournament with a 10-member team, managing sponsors, judges, umpires, jerseys, and delegating responsibilities to ensure smooth event execution.</p></div>
          <div className="leadership-tags"><span>Team coordination</span><span>Event planning</span><span>Delegation</span><span>Communication</span><span>Ownership</span></div>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const [copyState, setCopyState] = useState('')
  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable.')
      await navigator.clipboard.writeText(personal.email)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
    window.setTimeout(() => setCopyState(''), 2200)
  }
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <Reveal className="contact-copy">
          <span className="eyebrow">Get in touch</span>
          <h2>Have an opportunity in mind? Let's build something meaningful.</h2>
          <p>I'm always interested in connecting with teams working on meaningful products and solving interesting engineering challenges.</p>
        </Reveal>
        <Reveal className="contact-panel" delay={0.08}>
          <div className="contact-details">
            <div className="contact-detail-row">
              <Mail size={19} />
              <div className="contact-detail-copy"><span>Email</span><a href={`mailto:${personal.email}`}>{personal.email}</a></div>
              <button className="copy-email" type="button" onClick={copyEmail} aria-label="Copy email address">
                {copyState === 'copied' ? <Check size={16} /> : <Copy size={16} />}
                <span>{copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Copy failed' : 'Copy'}</span>
              </button>
            </div>
            <div className="copy-status" aria-live="polite">
              {copyState === 'copied' ? 'Email address copied.' : copyState === 'error' ? 'Could not copy the email address. Check browser clipboard permissions.' : ''}
            </div>
            <a className="contact-detail-row" href={`tel:${personal.phone.replace(/[^+\d]/g, '')}`}>
              <Phone size={19} />
              <div className="contact-detail-copy"><span>Phone</span><strong>{personal.phone}</strong></div>
              <ArrowUpRight size={16} className="contact-external" />
            </a>
            <div className="contact-detail-row">
              <MapPin size={19} />
              <div className="contact-detail-copy"><span>Location</span><strong>{personal.location}</strong></div>
            </div>
          </div>
          <div className="social-actions">
            {personal.linkedinUrl && <a className="button dark-button" href={personal.linkedinUrl} target="_blank" rel="noreferrer"><Network size={16} /> LinkedIn</a>}
            {personal.githubUrl && <a className="button dark-button" href={personal.githubUrl} target="_blank" rel="noreferrer"><GitBranch size={16} /> GitHub</a>}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer><div className="container footer-inner"><div><strong>{personal.shortName}</strong><p>Designed & Developed by Aakash Rajput.<br />Built with React.js and a passion for great products.</p></div><div className="footer-links"><button onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}>Top</button><a href="#projects">Projects</a><a href="#contact">Contact</a></div><button className="back-top" onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Back to top">↑</button></div></footer>
  )
}

function Home() {
  return (
    <>
      <Helmet><title>Aakash Rajput | Full Stack Developer</title><meta name="description" content="Aakash Rajput — Frontend-focused Full Stack Developer specializing in React.js, Next.js, and AI-powered applications." /></Helmet>
      <Hero /><Snapshot /><About /><Experience /><Projects /><Skills /><Education /><Leadership /><Contact /><Footer />
    </>
  )
}

function ProjectDetails() {
  const path = window.location.pathname.split('/').pop()
  const project = projects.find((item) => item.slug === path)
  if (!project) return <NotFound />
  const Preview = previewComponents[project.slug]
  return (
    <>
      <Helmet><title>{project.name} — Aakash Rajput</title><meta name="description" content={project.description} /></Helmet>
      <header className="case-header"><nav className="container"><Link className="brand" to="/">AAKASH RAJPUT.</Link><Link className="button compact" to="/#projects"><ArrowLeft size={16} /> Back to Projects</Link></nav></header>
      <main className="case-page container">
        <Reveal><span className="eyebrow">{project.category}</span><h1>{project.name}</h1><p className="case-lede">{project.description}</p></Reveal>
        <Reveal className="case-preview"><Preview /></Reveal>
        <div className="case-grid">
          <Reveal className="case-copy"><span className="eyebrow">Project overview</span><h2>Product purpose</h2><p>{project.description}</p><h2>My contribution</h2><p>Built and integrated the core product experience across the interfaces and workflows represented in this project.</p></Reveal>
          <Reveal className="case-sidebar"><span>Development period</span><strong>{project.period}</strong><span>Technology stack</span><div className="tag-row">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div></Reveal>
        </div>
        <Reveal className="case-features"><span className="eyebrow">Key features</span><h2>Built into the product</h2><div>{project.features.map((feature, i) => <article key={feature}><span>0{i + 1}</span><p>{feature}</p></article>)}</div></Reveal>
      </main>
    </>
  )
}

function NotFound() {
  return <main className="not-found"><h1>404</h1><p>This page could not be found.</p><Link className="button primary" to="/">Back to portfolio</Link></main>
}

export default function App() {
  return <Routes><Route path="/" element={<Home />} /><Route path="/projects/:slug" element={<ProjectDetails />} /><Route path="*" element={<NotFound />} /></Routes>
}
