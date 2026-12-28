
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  GraduationCap,
  Code2,
  Database,
  Route,
  CalendarDays,
  ClipboardList,
  Users,
  Layers3,
  ShieldCheck,
  BriefcaseBusiness,
  Download,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from 'lucide-react'

import { useEffect, useState } from 'react'
import './EngineeringCollegeERP.css'

const base = import.meta.env.BASE_URL
const resume = `${base}resume.pdf`
const linkedin = 'https://www.linkedin.com/in/sayooj-v-725650229/'
const email = 'sayoojv24@gmail.com'

const screenshots = [
  {
    src: 'configuration.webp',
    title: 'Centralized ERP configurations',    
    description:
        'A unified administration dashboard for configuring and managing academic, examination, staff, timetable, classroom, laboratory and other institutional operations.',
    },
  {
    src: 'responsive.webp',
    title: 'Responsive web application',
    description:
      'A responsive ERP experience designed to adapt seamlessly across desktop, tablet and mobile screens, ensuring consistent usability across different devices.',
  },
  {
    src: 'department-admin.webp',
    title: 'Department administration',
    description:
      'Managing department-level administrative assignments.',
  },
  {
    src: 'classes.webp',
    title: 'Faculty class management',
    description:
      'A faculty-facing view of academic batches and class information.',
  },
]

const contributions = [
  {
    icon: Layers3,
    title: 'ERP architecture & development',
    description:
      'Played a lead role in developing the autonomous engineering college ERP from scratch, establishing its application structure and building interconnected modules.',
  },
  {
    icon: GraduationCap,
    title: 'Academic management',
    description:
      'Developed academic workflows covering courses, branches, semesters, batches, sections and student-related administration.',
  },
  {
    icon: ClipboardList,
    title: 'Autonomous examination system',
    description:
      'Worked on examination workflows including timetable management, question paper processes, results, revaluation and related examination administration.',
  },
  {
    icon: Users,
    title: 'Institutional administration',
    description:
      'Implemented administrative features and role-based workflows supporting the operational requirements of departments and different institutional users.',
  },
]

const technologies = [
  'Laravel',
  'PHP',
  'MySQL',
  'JavaScript',
  'HTML',
  'CSS',
  'Bootstrap',
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="ce-section-heading">
      <span className="ce-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export default function EngineeringCollegeERP() {
  const [light, setLight] = useState(
    () => document.documentElement.dataset.theme === 'light'
  )
  const [showBackButton, setShowBackButton] = useState(false)

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'

    const themeColor = document.querySelector('meta[name="theme-color"]')

    if (themeColor) {
      themeColor.content = light ? '#f7f3f6' : '#09070a'
    }

    try {
      localStorage.setItem('theme', light ? 'light' : 'dark')
    } catch {}
  }, [light])

  useEffect(() => {
    const handleScroll = () => {
        setShowBackButton(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    handleScroll()

    return () => {
        window.removeEventListener('scroll', handleScroll)
    }
    }, [])

  return (
    <main className="college-page">

      {/* Navigation */}
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">

          <Link to="/" className="brand" aria-label="Sayooj V. home">
            <img
              className="brand-photo"
              src={`${base}images/profile.webp`}
              alt="Sayooj V"
            />
            <span className="brand-name">Sayooj V</span>
          </Link>

          <div className="nav-actions">
            <a
              className="icon-button"
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>

            <a
              className="icon-button"
              href={`mailto:${email}`}
              aria-label="Email"
            >
              <Mail size={18} />
            </a>

            <button
              type="button"
              className="icon-button"
              onClick={() => setLight(!light)}
              aria-label={light ? 'Use dark theme' : 'Use light theme'}
            >
              {light ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <a
              className="resume-link"
              href={resume}
              target="_blank"
              rel="noreferrer"
            >
              <Download size={15} />
              Resume
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="ce-hero">

        <div className="ce-hero-copy">
          <div className="ce-status">
            <span />
            Professional experience · ERP development
          </div>

          <span className="ce-eyebrow">
            EDUCATION TECHNOLOGY / ENTERPRISE SOFTWARE
          </span>

          <h1>
            Engineering
            <span>College ERP.</span>
          </h1>

          <p className="ce-hero-description">
            A comprehensive engineering college ERP platform developed
            from the ground up, designed to bring academic, examination
            and institutional administration workflows into one
            integrated web application.
          </p>

          <div className="ce-role-card">
            <div className="ce-role-icon">
              <BriefcaseBusiness size={21} />
            </div>
            <div>
              <strong>Lead Full Stack Developer</strong>
              <span>Vimal Jyothi Inspire Pvt. Ltd.</span>
              <small>Professional employment experience</small>
            </div>
          </div>

          <div className="ce-hero-tags">
            {technologies.slice(0, 4).map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <a
            href="#ce-overview"
            className="ce-primary-button"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('ce-overview')?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              })
            }}
          >
            Explore my contributions
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="ce-hero-visual">
          <div className="ce-visual-glow" />

          <div className="ce-dashboard">
            <div className="ce-dashboard-top">
              <div className="ce-dashboard-brand">
                <GraduationCap size={19} />
                <span>Autonomous College ERP</span>
              </div>
              <span className="ce-dashboard-indicator" />
            </div>

            <div className="ce-dashboard-body">
              <aside className="ce-dashboard-sidebar">
                <i />
                <i />
                <i />
                <i />
                <i />
              </aside>

              <div className="ce-dashboard-content">
                <div className="ce-dashboard-heading">
                  <span />
                  <span />
                </div>

                <div className="ce-dashboard-metrics">
                  <i />
                  <i />
                  <i />
                </div>

                <div className="ce-dashboard-panel">
                  <div />
                  <div />
                  <div />
                  <div />
                </div>

                <div className="ce-dashboard-lines">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>

            <div className="ce-dashboard-footer">
              <span>Academic administration</span>
              <span>ERP interface concept</span>
            </div>
          </div>

          <div className="ce-floating-badge">
            <Layers3 size={18} />
            <span>Multi-module platform</span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="ce-section" id="ce-overview">
        <SectionHeading
          eyebrow="01 / PROJECT OVERVIEW"
          title="A complete digital ecosystem for autonomous education."
          description="Contributed to the architecture and development of a comprehensive autonomous college ERP, implementing interconnected modules across multiple institutional functions."
        />

        <div className="ce-overview-grid">
          <article className="ce-overview-card">
            <GraduationCap size={23} />
            <h3>Academic administration</h3>
            <p>
                Management of courses, branches, semesters, batches,
                sections, classes and student-related academic workflows.
            </p>
          </article>

          <article className="ce-overview-card">
            <ClipboardList size={23} />
            <h3>Examination workflows</h3>
            <p>
              Examination administration, question paper
              workflows and result-related processes.
            </p>
          </article>

          <article className="ce-overview-card">
            <Users size={23} />
            <h3>Institutional operations</h3>
            <p>
              Administrative modules supporting different
              users and departments across the institution.
            </p>
          </article>
        </div>
      </section>

      {/* Contributions */}
      <section className="ce-section">
        <SectionHeading
          eyebrow="02 / MY CONTRIBUTIONS"
          title="Where I contributed."
          description="My work involved developing and maintaining different parts of the ERP, with responsibilities across several modules and workflows."
        />

        <div className="ce-contribution-grid">
          {contributions.map((item, index) => {
            const Icon = item.icon

            return (
              <article className="ce-contribution-card" key={item.title}>
                <div className="ce-contribution-top">
                  <span>0{index + 1}</span>
                  <Icon size={22} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      {/* Gallery */}
      <section className="ce-section ce-gallery-section">
        <SectionHeading
          eyebrow="03 / SELECTED INTERFACES"
          title="A glimpse of the workflows."
          description="A small selection of interface examples from the ERP work. Screenshots are illustrative portfolio samples, not a representation of the complete platform."
        />

        <div className="ce-gallery">
          {screenshots.map((shot, index) => (
            <figure className="ce-gallery-item" key={shot.src}>
              <div className="ce-gallery-image">
                <img
                  src={`${base}images/college-erp/${shot.src}`}
                  alt={shot.title}
                  loading="lazy"
                />
              </div>

              <figcaption>
                <span>0{index + 1}</span>
                <div>
                  <strong>{shot.title}</strong>
                  <p>{shot.description}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Technology */}
      <section className="ce-section">
        <SectionHeading
          eyebrow="04 / TECHNOLOGY"
          title="The development stack."
          description="Core technologies used in my work on the application."
        />

        <div className="ce-tech-layout">
          <div className="ce-tech-intro">
            <Code2 size={25} />
            <h3>Full stack development</h3>
            <p>
              Working across backend application logic,
              database-driven features and frontend interfaces.
            </p>
          </div>

          <div className="ce-tech-stack">
            {technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Professional context */}
      <section className="ce-section">
        <SectionHeading
          eyebrow="05 / PROFESSIONAL EXPERIENCE"
          title="Built as part of a team."
          description="Led the development of an institutional ERP platform from the ground up, working across its architecture, core functionality and multiple application modules."
        />

        <div className="ce-experience-card">
          <div className="ce-experience-icon">
            <ShieldCheck size={25} />
          </div>

          <div>
            <span className="ce-experience-label">
              PROFESSIONAL CONTRIBUTION
            </span>
            <h3>Lead Full Stack Developer</h3>
            <strong>Vimal Jyothi Inspire Pvt. Ltd.</strong>
            <p>
                Took a lead role in building an Autonomous Engineering
                College ERP from scratch, developing its core application
                and implementing multiple interconnected modules to
                support the institution's academic, examination and
                administrative operations.
            </p>
          </div>
        </div>

        <div className="ce-disclaimer">
          <ShieldCheck size={18} />
          <p>
            This page documents my professional experience and
            selected contributions. The ERP platform, its
            intellectual property and associated product ownership
            remain with the respective organisation. No source code,
            confidential records or internal system information
            are published here.
          </p>
        </div>
      </section>

      {/* Closing */}
      <section className="ce-closing">
        <span className="ce-eyebrow">END OF EXPERIENCE CASE STUDY</span>
        <h2>
            Built from the ground up. Designed for autonomous education.
        </h2>
        <p>
            Led the development of a comprehensive Autonomous Engineering
            College ERP, transforming institutional requirements into
            an integrated platform supporting academic, examination,
            student and administrative operations.
        </p>

        <Link to="/" className="ce-primary-button">
          <ArrowLeft size={17} />
          Back to portfolio
        </Link>
      </section>

      <footer className="ce-footer">
        <span>Autonomous Engineering College ERP</span>
        <span>Professional experience · Sayooj V.</span>
      </footer>
    <Link
        to="/"
        className={`ce-floating-back ${showBackButton ? 'visible' : ''}`}
        aria-label="Back to portfolio"
        tabIndex={showBackButton ? 0 : -1}
        >
        <ArrowLeft size={18} />
        <span>Back to portfolio</span>
        </Link>
    </main>
  )
}
