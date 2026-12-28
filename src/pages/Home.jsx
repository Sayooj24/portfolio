import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  Linkedin,
  Mail,
  Moon,
  Sun,
  GraduationCap,
  CarFront,
  Workflow,
  MapPin,
  Layers3,
} from 'lucide-react'
import { Link } from 'react-router-dom'


const resume = `${import.meta.env.BASE_URL}resume.pdf`
const linkedin = 'https://www.linkedin.com/in/sayooj-v-725650229/'
const email = 'sayoojv24@gmail.com'

const projects = [
  {
    id: 'college',
    category: 'ERP',
    eyebrow: 'EDUCATION TECHNOLOGY',
    title: 'AUTONOMOUS Engineering College ERP',
    description: 'A comprehensive multi-module ERP developed from the ground up for an autonomous engineering college, supporting academic administration, examination management and institutional operations.',
    stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    icon: GraduationCap,
    visual: 'college',
    note: 'Autonomous Engineering College Workflows'
  },
  {
    id: 'automotive',
    category: 'AI',
    eyebrow: 'AI / KNOWLEDGE ASSISTANT',
    title: 'Automotive AI Assistant',
    description: 'An AI-powered automotive training platform integrating a locally hosted Qwen3 model with Laravel to deliver real-time conversational guidance on vehicle systems, repair procedures and diagnostics.',
    stack: ['Laravel', 'React 19', 'Qwen 3 8B', 'Ollama'],
    icon: CarFront,
    visual: 'automotive',
    note: 'Ongoing AI assistant'
  },
  {
    id: 'school',
    category: 'ERP',
    eyebrow: 'SCHOOL MANAGEMENT',
    title: 'School Management ERP',
    description: 'A school management platform supporting administrative records and routine academic workflows.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    icon: Workflow,
    visual: 'school',
    note: 'Administrative workflows'
  },
  // {
  //   id: 'parish',
  //   category: 'ERP',
  //   eyebrow: 'COMMUNITY MANAGEMENT',
  //   title: 'Parish Management ERP',
  //   description: 'A web-based parish administration system focused on organizing community records and streamlining routine processes.',
  //   stack: ['PHP', 'Laravel', 'MySQL'],
  //   icon: Church,
  //   visual: 'parish',
  //   note: 'Records & operations'
  // },
  
]

const sections = ['home', 'about', 'projects', 'skills', 'experience', 'contact']
const label = (id) => id[0].toUpperCase() + id.slice(1)

function useActiveSection() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let index = 0
      sections.forEach((id, i) => { if (document.getElementById(id).getBoundingClientRect().top <= window.innerHeight * 0.4) index = i })
      setActive(atEnd ? sections.length - 1 : index)
    }
    const request = () => { frame ||= requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', request); window.removeEventListener('resize', request) }
  }, [])
  return active
}

// Glass lens that follows the current section and can be dragged to another one.
function NavTrack() {
  const active = useActiveSection()
  const track = useRef(null)
  const drag = useRef(null)
  const dragged = useRef(false)

  const down = (e) => {
    if (e.button !== 0) return
    dragged.current = false
    drag.current = { startX: e.clientX, lastX: e.clientX, index: active }
  }
  const move = (e) => {
    const d = drag.current
    if (!d) return
    const el = track.current
    if (!dragged.current) {
      if (Math.abs(e.clientX - d.startX) < 6) return
      dragged.current = true
      el.setPointerCapture(e.pointerId)
      el.classList.add('dragging')
    }
    const box = el.getBoundingClientRect()
    d.index = Math.min(sections.length - 1, Math.max(0, ((e.clientX - box.left) / box.width) * sections.length - 0.5))
    el.style.setProperty('--i', d.index)
    el.style.setProperty('--stretch', 1 + Math.min(0.35, Math.abs(e.clientX - d.lastX) / 60))
    d.lastX = e.clientX
  }
  const end = (e) => {
    const d = drag.current
    drag.current = null

    if (!d || !dragged.current) return

    const el = track.current
    el.classList.remove('dragging')
    el.style.setProperty('--stretch', 1)

    const target = e.type === 'pointercancel'
        ? active
        : Math.round(d.index)

    el.style.setProperty('--i', target)

    if (target !== active) {
        document.getElementById(sections[target])?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        })
    }
    }

  return (
    <div className="nav-track" ref={track} style={{ '--i': active }}
      onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end}
      onPointerLeave={(e) => { if (!dragged.current) end(e) }}
      onClickCapture={(e) => { if (dragged.current && e.detail) { e.preventDefault(); dragged.current = false } }}>
      <span className="nav-lens" aria-hidden="true" />
      {sections.map((id, i) => (
        <a
            key={id}
            href={`#${id}`}
            draggable="false"
            aria-current={i === active ? 'location' : undefined}
            onClick={(e) => {
            e.preventDefault()
            document.getElementById(id)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            })
            }}
        >
            {label(id)}
        </a>
        ))}
    </div>
  )
}

function ActionLink({ href, children, variant = 'primary', icon, ...rest }) {
  return <a className={`button button-${variant}`} href={href} {...rest}>{children}{icon}</a>
}

function ProjectArtwork({ project }) {
  const Icon = project.icon

  if (project.id === 'college') {
    return (
      <div className="project-artwork artwork-college">
        <img
          src={`${import.meta.env.BASE_URL}images/college-erp-cover.png`}
          alt="Autonomous Engineering College ERP"
          className="college-cover-image"
          loading="lazy"
        />

        <div className="artwork-floating-icon">
          <Icon size={27} strokeWidth={1.5} />
        </div>

        <span className="artwork-caption">{project.note}</span>
      </div>
    )
  }

  if (project.id === 'automotive') {
    return (
      <div className="project-artwork artwork-automotive">
        <img
          src={`${import.meta.env.BASE_URL}images/automotive-ai-cover.png`}
          alt="Automotive AI Training Assistant"
          className="automotive-cover-image"
        />

        <div className="artwork-floating-icon">
          <Icon size={27} strokeWidth={1.5} />
        </div>

        <span className="artwork-caption">{project.note}</span>
      </div>
    )
  }

  return (
    <div className={`project-artwork artwork-${project.visual}`}>
      <div className="artwork-glow" />
      <div className="artwork-window">
        <div className="artwork-window-top">
          <span /><span /><span /><i>{project.id}.app</i>
        </div>
        <div className="artwork-window-content">
          <div className="artwork-sidebar"><b /><b /><b /><b /></div>
          <div className="artwork-dashboard">
            <div className="dashboard-heading"><span /><span /></div>
            <div className="dashboard-metrics"><i /><i /><i /></div>
            <div className="dashboard-chart">
              <b /><b /><b /><b /><b /><b /><b />
            </div>
            <div className="dashboard-lines"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <div className="artwork-floating-icon">
        <Icon size={27} strokeWidth={1.5} />
      </div>
      <span className="artwork-caption">{project.note}</span>
    </div>
  )
}

function ProjectCard({ project }) {
  const Icon = project.icon
  return (
    <article className="project-card">
      <ProjectArtwork project={project} />
      <div className="project-card-body">
        <div className="project-eyebrow">{project.eyebrow}</div>
        <h3><Icon size={20} /> {project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {project.id === 'automotive' || project.id === 'college' ? (
  <Link
    className="project-more project-more-featured"
    to={
      project.id === 'automotive'
        ? '/projects/automotive-ai'
        : '/projects/engineering-college-erp'
    }
  >
    <span>View Experience Case Study</span>
    <span className="project-more-icon">
      <ArrowUpRight size={17} />
    </span>
  </Link>
) : (
  <a
    className="project-more"
    href={`mailto:${email}?subject=${encodeURIComponent(project.title)}`}
  >
    Ask me about this project <ArrowUpRight size={15} />
  </a>
)}
      </div>
    </article>
  )
}

function ProjectFilter({ filter, setFilter }) {
  const track = useRef(null)
  const drag = useRef(null)
  const dragged = useRef(false)

  const options = [
    ['all', 'All work'],
    ['erp', 'ERP systems'],
    ['ai', 'Local LLM'],
  ]

  const active = options.findIndex(([value]) => value === filter)

  const down = (e) => {
    if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return

    dragged.current = false
    drag.current = {
      startX: e.clientX,
      lastX: e.clientX,
      index: active,
    }
  }

  const move = (e) => {
    const d = drag.current
    if (!d) return

    const el = track.current

    if (!dragged.current) {
      if (Math.abs(e.clientX - d.startX) < 6) return

      dragged.current = true
      el.setPointerCapture(e.pointerId)
      el.classList.add('dragging')
    }

    const box = el.getBoundingClientRect()

    d.index = Math.min(
      options.length - 1,
      Math.max(
        0,
        ((e.clientX - box.left) / box.width) * options.length - 0.5
      )
    )

    el.style.setProperty('--i', d.index)

    el.style.setProperty(
      '--stretch',
      1 + Math.min(0.35, Math.abs(e.clientX - d.lastX) / 60)
    )

    d.lastX = e.clientX
  }

  const end = (e) => {
    const d = drag.current
    drag.current = null

    if (!d || !dragged.current) return

    const el = track.current
    el.classList.remove('dragging')
    el.style.setProperty('--stretch', 1)

    const target =
      e.type === 'pointercancel'
        ? active
        : Math.round(d.index)

    el.style.setProperty('--i', target)
    setFilter(options[target][0])
  }

  return (
    <div
      className="project-filter project-filter-track"
      ref={track}
      style={{ '--i': active }}
      role="group"
      aria-label="Filter projects"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      
      onClickCapture={(e) => {
        if (dragged.current && e.detail) {
          e.preventDefault()
          e.stopPropagation()
          dragged.current = false
        }
      }}
    >
      <span className="nav-lens" aria-hidden="true" />

      {options.map(([value, label]) => (
        <button
          key={value}
          type="button"
          className={filter === value ? 'active' : ''}
          aria-pressed={filter === value}
          onClick={() => setFilter(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

function Home() {
  const [filter, setFilter] = useState('all')
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const shown = filter === 'all' ? projects : projects.filter((p) => p.category.toLowerCase() === filter)

  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    document.querySelector('meta[name="theme-color"]').content = light ? '#f7f3f6' : '#09070a'
    try { localStorage.setItem('theme', light ? 'light' : 'dark') } catch {}
  }, [light])

  return (
    <div className="portfolio">
      <div className="scroll-progress" />
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main">
          {/* <a className="brand" href="#home" aria-label="Sayooj V. home">
            <span className="brand-mark">SV</span>
            <span className="brand-name">Sayooj V</span></a> */}
            <a
                className="brand"
                href="#home"
                aria-label="Sayooj V. home"
                onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('home')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                    })
                }}
                >
                <img
                    className="brand-photo"
                    src={`${import.meta.env.BASE_URL}images/profile.webp`}
                    alt="Sayooj V"
                />
                <span className="brand-name">Sayooj V</span>
                </a>
          <NavTrack />
          <div className="nav-actions">
            <a className="icon-button" href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a className="icon-button" href={`mailto:${email}`} aria-label="Email"><Mail size={18} /></a>
            <button type="button" className="icon-button" onClick={() => setLight(!light)} aria-label={light ? 'Use dark theme' : 'Use light theme'}>{light ? <Moon size={18} /> : <Sun size={18} />}</button>
            <a className="resume-link" href={resume} target="_blank" rel="noreferrer"><Download size={15} /> Resume</a>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <div className="availability-pill">
              <span className="availability-dot" /> Available for opportunities
            </div>
            <p className="hero-overline">FULL STACK SOFTWARE ENGINEER <span>/</span> WEB APPLICATIONS</p>
            <h1>
              Hey, I’m<br /><span className="name-gradient">Sayooj V.</span>
            </h1>
            <h2>Full Stack Software Engineer</h2>
            <p className="hero-description">
              I develop enterprise web applications with Laravel, PHP and MySQL, building practical workflows, reliable backend systems and intuitive user experiences.
            </p>
            <div className="hero-ctas">
              <ActionLink
                href="#projects"
                onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('projects')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                    })
                }}
                icon={<ArrowRight size={17} />}
                >
                View Projects
                </ActionLink>
              <ActionLink href={resume} download variant="secondary" icon={<Download size={16} />}>Download CV</ActionLink>
            </div>
            <div className="hero-stats">
              <div><Layers3 /><strong>3+</strong><span>Major Projects</span></div>
              <i />
              <div><Code2 /><strong>1.5+</strong><span>Years Experience</span></div>
              <i />
              <div><BriefcaseBusiness /><strong>Full Stack</strong><span>Development</span></div>
            </div>
          </div>

          <div className="hero-showcase">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="hero-card">
              <Code2 size={60} strokeWidth={1.35} />
              <span>Build, iterate, ship</span>
            </div>
            <a
                className="featured"
                href="#projects"
                onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('projects')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                    })
                }}
            >
              <GraduationCap size={22} />
              <span><strong>Engineering College ERP</strong><small>Featured project</small></span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        <section id="about" className="section-wrap content-section about-section">
          <div className="about-grid">
            <h2 className="section-title">Building useful things.<br /><span className="name-gradient">Solving real problems.</span></h2>
            <div className="about-copy">
              <p>I’m a Full Stack Software Engineer with 1.5 years of professional experience developing enterprise ERP applications. I work across backend development, database design, reporting systems and responsive interfaces.</p>
              <p>My experience includes transport and examination management, applicant workflows, PDF generation and Excel exports. My primary stack is Laravel, PHP, MySQL and JavaScript, and I’m currently building an AI-powered automotive training assistant.</p>
              <div className="about-location"><MapPin size={15} /> Kerala, India <span /> <span className="about-note">Open to new opportunities</span></div>
            </div>
          </div>
        </section>

        <section id="projects" className="section-wrap content-section projects-section">
          <div className="section-heading-row">
            <h2 className="section-title">Featured <span className="name-gradient">projects.</span></h2>
            <p>A few systems and ideas from my development journey.</p>
          </div>
          <ProjectFilter filter={filter} setFilter={setFilter} />
          <div className="projects-grid">
            {shown.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>

        <section id="skills" className="section-wrap content-section skills-section">
          <div className="section-heading-row">
            <h2 className="section-title">Tools of the <span className="name-gradient">trade.</span></h2>
            <p>Technologies I use to build and ship practical applications.</p>
          </div>
          <div className="skills-grid">
            <div className="skill-group"><span className="skill-label">LANGUAGES</span><div className="tags"><span>PHP</span><span>JavaScript</span><span>Python</span><span>SQL</span><span>HTML5</span><span>CSS3</span></div></div>
            <div className="skill-group"><span className="skill-label">FRAMEWORKS & FRONTEND</span><div className="tags"><span>Laravel</span><span>Bootstrap</span><span>Blade</span><span>AJAX</span><span>React</span><span>REST APIs</span></div></div>
            <div className="skill-group"><span className="skill-label">DATABASE & TOOLS</span><div className="tags"><span>MySQL</span><span>Git</span><span>GitHub</span><span>Postman</span><span>VS Code</span><span>WampServer</span></div></div>
          </div>
          <div className="education-panel">
            <div className="education-icon"><GraduationCap size={22} /></div>
            <div><span className="skill-label">EDUCATION · 2021 — 2025</span><h3>Bachelor of Technology</h3><p>Artificial Intelligence and Data Science · APJ Abdul Kalam Technological University</p></div>
          </div>
        </section>

        <section id="experience" className="section-wrap content-section experience-section">
          <div className="experience-panel">
            <div className="experience-mark"><BriefcaseBusiness size={24} /></div>
            <div className="experience-main">
              <div className="experience-topline"><span>PROFESSIONAL EXPERIENCE</span><span>JUNE 2025 — DECEMBER 2026</span></div>
              <h3>Software Engineer</h3>
              <p className="experience-company">VJ Inspire · Kannur, Kerala</p>
              <p>Developed and maintained enterprise ERP applications using Laravel, PHP, MySQL, JavaScript and Bootstrap. Built transport management workflows, examination features, responsive dashboards, PDF documents and Excel reports; also worked on database schemas, Eloquent relationships and SQL query optimisation.</p>
              <div className="tags"><span>Laravel</span><span>PHP</span><span>MySQL</span><span>JavaScript</span><span>Bootstrap</span><span>Laravel Excel</span></div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-wrap contact-section">
          <div className="contact-panel">
            <div className="contact-content">
              <div><h2 className="section-title">Have something<br /><span className="name-gradient">in mind?</span></h2><p>Have a role, a project or an interesting problem? I’d love to hear about it.</p></div>
              <a className="contact-email" href="mailto:sayoojv24@gmail.com">sayoojv24@gmail.com <ArrowUpRight size={20} /></a>
            </div>
            <div className="contact-bottom">
              <div className="contact-socials">
                <a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
                <a href="mailto:sayoojv24@gmail.com"><Mail size={16} /> Email</a>
              </div>
              <span className="contact-status"><i /> OPEN TO OPPORTUNITIES</span>
            </div>
          </div>
        </section>
      </main>

      {/* <footer className="site-footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">SV</span><span>Sayooj V.</span></a>
        <span>Designed with intent. Built with curiosity.</span>
        <a href="#home">Back to top</a>
        <small>© {new Date().getFullYear()} SAYOOJ V.</small>
      </footer> */}
      <footer className="site-footer section-wrap">
        <a
            className="brand"
            href="#home"
            onClick={(e) => {
            e.preventDefault()
            document.getElementById('home')?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            })
            }}
        >
            <span className="brand-mark">SV</span>
            <span>Sayooj V.</span>
        </a>

        <span>Designed with intent. Built with curiosity.</span>

        <a
            href="#home"
            onClick={(e) => {
            e.preventDefault()
            document.getElementById('home')?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            })
            }}
        >
            Back to top
        </a>

        <small>© {new Date().getFullYear()} SAYOOJ V.</small>
        </footer>
    </div>
  )
}

export default Home