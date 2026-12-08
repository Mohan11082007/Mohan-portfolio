import { useState } from 'react'
import {
  ArrowDown, ArrowUpRight, Code2, Github, Linkedin, Mail, Menu, X,
  GraduationCap, Terminal, Layers3, ExternalLink
} from 'lucide-react'
import './App.css'

const skills = [
  { group: 'Programming', items: ['C', 'C++', 'Java', 'Python'] },
  { group: 'Web development', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { group: 'Database & tools', items: ['SQL', 'Git', 'GitHub', 'VS Code'] },
]

const projects = [
  {
    number: '01',
    title: 'LostPetFinder',
    type: 'Full-stack web application',
    description: 'A project focused on helping people report and find lost pets. Built while learning Java and Spring Boot development.',
    stack: ['Java', 'Spring Boot', 'MySQL'],
    link: '',
  },
  {
    number: '02',
    title: 'Smart Disaster Relief Resource Allocation',
    type: 'Academic project concept',
    description: 'A resource allocation and inventory tracking concept designed to support disaster relief coordination.',
    stack: ['Planning', 'Resource tracking', 'Problem solving'],
    link: '',
  },
  {
    number: '03',
    title: 'ForestGuard',
    type: 'IoT / hardware project',
    description: 'A forest monitoring project concept exploring connected hardware and early-warning support.',
    stack: ['IoT', 'ESP32', 'Arduino'],
    link: '',
  },
]

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">M</span> mohan<span className="brand-dot">.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['Home', 'About', 'Skills', 'Projects', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> Available to learn & build</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Mohan K<span className="accent">.</span></h1>
            <h2>Computer Science student<br /><span className="muted">building for the web.</span></h2>
            <p className="hero-description">I'm a B.E. Computer Science and Engineering (AI &amp; ML) student who enjoys programming, solving problems, and creating useful software.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Contact me <Mail size={16} /></a>
            </div>
            <div className="social-row">
              <a href="https://github.com/Mohan11082007" target="_blank" rel="noreferrer" aria-label="GitHub profile" title="GitHub"><Github size={19} /></a>
              <a href="https://www.linkedin.com/in/mohan-k-4a3476383/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" title="LinkedIn"><Linkedin size={19} /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative developer illustration">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="code-card">
              <div className="code-card-top"><span /><span /><span /><small>mohan.js</small></div>
              <div className="code-lines">
                <p><i>01</i> <b>const</b> developer = {'{'}</p>
                <p><i>02</i> &nbsp; name: <em>'Mohan K'</em>,</p>
                <p><i>03</i> &nbsp; focus: <em>'Software'</em>,</p>
                <p><i>04</i> &nbsp; learning: [</p>
                <p><i>05</i> &nbsp;&nbsp; <em>'React'</em>, <em>'Java'</em></p>
                <p><i>06</i> &nbsp; ]</p>
                <p><i>07</i> {'}'}</p>
              </div>
              <div className="code-card-footer"><span className="terminal-dot" /> always_learning = true</div>
            </div>
            <div className="floating-icon icon-code"><Code2 size={24} /></div>
            <div className="floating-icon icon-layers"><Layers3 size={23} /></div>
            <div className="hero-caption"><span>01 / 05</span><span>PORTFOLIO · 2026</span></div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={16} /> Scroll to explore</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curious mind. Practical builder." />
          <div className="about-grid">
            <div className="about-number">01<span>.</span></div>
            <div className="about-content">
              <p className="about-lead">I’m currently pursuing a <strong>B.E. in Computer Science and Engineering (AI &amp; ML)</strong> at Sri Eshwar College of Engineering.</p>
              <p>I enjoy strengthening my programming fundamentals, learning modern web technologies, and turning ideas into working projects. I'm currently growing my skills in Java, data structures, React, and software development.</p>
              <div className="education-card">
                <div className="education-icon"><GraduationCap size={22} /></div>
                <div><strong>Sri Eshwar College of Engineering</strong><span>B.E. Computer Science and Engineering (AI &amp; ML)</span></div>
                <span className="education-tag">Student</span>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap">
            <SectionHeading eyebrow="WHAT I WORK WITH" title="Skills & technologies" text="Tools and technologies I'm learning and using in my development journey." />
            <div className="skills-grid">
              {skills.map((group, index) => (
                <article className="skill-card" key={group.group}>
                  <div className="skill-card-top"><span>0{index + 1}</span><Terminal size={20} /></div>
                  <h3>{group.group}</h3>
                  <div className="skill-tags">{group.items.map(skill => <span key={skill}>{skill}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title="Projects & experiments" text="A few academic and personal projects from my learning journey." />
          <div className="projects-list">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                </div>
                <a className="project-link" href={project.link || '#contact'} aria-label={`Project ${project.title} link`} title={project.link ? 'Open project' : 'Add project URL'}><ExternalLink size={20} /></a>
              </article>
            ))}
          </div>
          <p className="edit-note">Project links are placeholders. Add your GitHub repository URLs when available.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <SectionHeading eyebrow="GET IN TOUCH" title="Have an idea? Let's connect." text="I'm interested in learning, collaborating, and exploring opportunities to build useful software." />
            <div className="contact-panel">
              <div><span className="contact-label">YOUR NEXT MESSAGE</span><h3>Let's make<br /><span>something useful.</span></h3></div>
              <a className="button button-primary" href="mailto:ksmohan1108@gmail.com">Say hello <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">M</span> mohan<span className="brand-dot">.</span></a>
        <span>Designed &amp; built by Mohan K · 2026</span>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  )
}