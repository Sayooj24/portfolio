import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  Cpu,
  Database,
  Server,
  Code2,
  Zap,
  ShieldCheck,
  MessageSquare,
  CheckCircle2,
  Clock3,
  Download,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from 'lucide-react'

import './AutomotiveAI.css'

import { useEffect, useState } from 'react'

const base = import.meta.env.BASE_URL

const resume = `${base}resume.pdf`
const linkedin = 'https://www.linkedin.com/in/sayooj-v-725650229/'
const email = 'sayoojv24@gmail.com'

const screenshots = [
  {
    src: 'login.webp',
    title: 'Authentication',
    description: 'A dedicated sign-in experience for automotive training users.',
  },
  {
    src: 'register.webp',
    title: 'Account creation',
    description: 'New users can create an account to access the application.',
  },
  {
    src: 'chat-home.webp',
    title: 'AI workspace',
    description: 'A conversational workspace with recent chats and vehicle selection.',
  },
  {
    src: 'chat-response.webp',
    title: 'Diagnostic conversation',
    description: 'An example of the assistant explaining an ABS fault-code scenario.',
  },
]

const technologies = [
  'Laravel 13',
  'PHP',
  'React 19',
  'TypeScript',
  'Inertia',
  'MySQL',
  'Ollama',
  'Qwen3 8B',
]

const implemented = [
  'User authentication',
  'Automotive AI chat',
  'Local Qwen3 8B integration',
  'Real-time response streaming',
  'Persistent conversations',
  'Conversation context reconstruction',
  'AI provider abstraction',
  'Markdown response rendering',
  'Response cancellation',
]

const planned = [
  'Automotive RAG knowledge base',
  'Interactive learning modules',
  'Quiz functionality',
  'Vehicle-specific diagnostic workflows',
  'Admin knowledge management',
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="aa-section-heading">
      <span className="aa-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function ArchitectureNode({ icon: Icon, title, description, className = '' }) {
  return (
    <div className={`aa-architecture-node ${className}`}>
      <div className="aa-node-icon"><Icon size={21} /></div>
      <div>
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
    </div>
  )
}

export default function AutomotiveAI() {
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
    <main className="automotive-page">

      {/* Main Navigation */}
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
      <section className="aa-hero">
        <div className="aa-hero-content">
          <div className="aa-status">
            <span />
            Functional prototype · Not publicly hosted
          </div>

          <span className="aa-eyebrow">AI / AUTOMOTIVE TECHNOLOGY</span>

          <h1>
            Automotive AI
            <span>Assistant.</span>
          </h1>

          <p className="aa-hero-description">
            An AI-powered automotive training assistant built around a
            locally hosted language model, real-time response streaming
            and persistent conversational context.
          </p>

          <div className="aa-hero-tags">
            <span>Laravel</span>
            <span>React</span>
            <span>Qwen3 8B</span>
            <span>Ollama</span>
          </div>

          <a
            href="#aa-overview"
            className="aa-primary-button"
            onClick={(e) => {
                e.preventDefault()
                document.getElementById('aa-overview')?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
                })
            }}
            >
            Explore the project <ArrowUpRight size={17} />
            </a>
        </div>

        <div className="aa-hero-visual">
          <div className="aa-visual-glow" />
          <img
            src={`${base}images/automotive-ai/chat-home.webp`}
            alt="Automotive AI Assistant chat workspace"
          />
          <div className="aa-visual-caption">
            <span className="aa-live-dot" />
            Local AI-powered training workspace
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="aa-section" id="aa-overview">
        <SectionHeading
          eyebrow="01 / OVERVIEW"
          title="More than a chatbot."
          description="The project explores how locally hosted language models can be integrated into a practical automotive training application."
        />

        <div className="aa-overview-grid">
          <article className="aa-overview-card">
            <MessageSquare size={23} />
            <h3>Automotive conversations</h3>
            <p>
              Users can ask questions about automotive systems, vehicle
              technology, repair procedures and diagnostic concepts.
            </p>
          </article>

          <article className="aa-overview-card">
            <Cpu size={23} />
            <h3>Local AI inference</h3>
            <p>
              Qwen3 8B runs through Ollama, allowing the application
              to generate responses using a locally hosted model.
            </p>
          </article>

          <article className="aa-overview-card">
            <Database size={23} />
            <h3>Persistent conversations</h3>
            <p>
              Conversations and messages are stored in MySQL, with
              previous messages reconstructed as context for follow-up questions.
            </p>
          </article>
        </div>
      </section>

      {/* Screenshots */}
      <section className="aa-section aa-gallery-section">
        <SectionHeading
          eyebrow="02 / APPLICATION SHOWCASE"
          title="Inside the application."
          description="A look at the working prototype, from authentication to AI-powered automotive conversations."
        />

        <div className="aa-gallery">
          {screenshots.map((shot, index) => (
            <figure className="aa-gallery-item" key={shot.src}>
              <div className="aa-gallery-image">
                <img
                  src={`${base}images/automotive-ai/${shot.src}`}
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

      {/* Architecture */}
      <section className="aa-section">
        <SectionHeading
          eyebrow="03 / SYSTEM ARCHITECTURE"
          title="How the system works."
          description="A modular architecture separates the frontend, application backend, AI provider layer and local inference runtime."
        />

        <div className="aa-architecture">
          <ArchitectureNode
            icon={Code2}
            title="React 19 + TypeScript"
            description="Chat interface · Fetch API · ReadableStream"
          />
          <div className="aa-flow-arrow">↓ <span>HTTP POST /chat</span></div>

          <ArchitectureNode
            icon={Server}
            title="Laravel 13 Backend"
            description="Authentication · Validation · ChatController"
          />
          <div className="aa-flow-arrow">↓ <span>AIService</span></div>

          <ArchitectureNode
            icon={Cpu}
            title="AI Provider Abstraction"
            description="AIProvider interface · OllamaProvider"
          />
          <div className="aa-flow-arrow">↓ <span>Local HTTP API</span></div>

          <ArchitectureNode
            icon={Zap}
            title="Ollama + Qwen3 8B"
            description="Local model inference · localhost:11434"
            className="aa-node-highlight"
          />

          <div className="aa-database-note">
            <Database size={19} />
            <div>
              <strong>MySQL persistence</strong>
              <span>Users · Conversations · Messages</span>
            </div>
          </div>
        </div>

        <div className="aa-architecture-note">
          <strong>Designed for interchangeable providers.</strong>
          <p>
            The application uses an AIProvider interface and service layer.
            The current implementation uses OllamaProvider, keeping the
            controller independent of the specific AI provider.
          </p>
        </div>
      </section>

      {/* Streaming */}
      <section className="aa-section aa-stream-section">
        <SectionHeading
          eyebrow="04 / REAL-TIME STREAMING"
          title="Responses, as they happen."
          description="Instead of waiting for the complete AI response, the application progressively delivers generated content to the chat interface."
        />

        <div className="aa-stream-grid">
          <div className="aa-stream-steps">
            {[
              ['01', 'Qwen generates response chunks', 'Ollama streams generated output.'],
              ['02', 'Laravel receives the chunks', 'PHP cURL callbacks process incoming data.'],
              ['03', 'Streamed HTTP response', 'Laravel StreamedResponse forwards output.'],
              ['04', 'React reads the stream', 'Fetch, ReadableStream and TextDecoder process chunks.'],
              ['05', 'Progressive rendering', 'The interface updates as new content arrives.'],
            ].map(([number, title, description]) => (
              <div className="aa-stream-step" key={number}>
                <span>{number}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="aa-stream-terminal">
            <div className="aa-terminal-top">
              <span /><span /><span />
              <small>AI RESPONSE STREAM</small>
            </div>
            <div className="aa-terminal-content">
              <span className="aa-terminal-label">GENERATING RESPONSE</span>
              <p>
                A turbocharger is a turbine-driven forced induction system
                that uses exhaust gas energy to compress incoming air...
                <i />
              </p>
              <div className="aa-terminal-footer">
                <Zap size={14} /> Streaming response
              </div>
            </div>
          </div>
        </div>


<footer className="aa-footer">
  <span>Automotive AI Assistant</span>
  <span>Case study · Sayooj V.</span>
</footer>
        <div className="aa-stream-tech">
          <span>PHP cURL</span>
          <span>StreamedResponse</span>
          <span>Fetch API</span>
          <span>ReadableStream</span>
          <span>TextDecoder</span>
          <span>AbortController</span>
        </div>
      </section>

      {/* Engineering */}
      <section className="aa-section">
        <SectionHeading
          eyebrow="05 / ENGINEERING DECISIONS"
          title="The engineering behind it."
          description="The focus was not simply connecting a model, but building the application infrastructure around it."
        />

        <div className="aa-engineering-grid">
          <article>
            <Cpu size={22} />
            <h3>Local model integration</h3>
            <p>
              Integrated the pre-trained Qwen3 8B model through Ollama's
              local inference API instead of relying on an external AI API.
            </p>
          </article>

          <article>
            <Code2 size={22} />
            <h3>Provider abstraction</h3>
            <p>
              Introduced an interface-based provider layer to keep AI
              integration modular and easier to extend.
            </p>
          </article>

          <article>
            <Database size={22} />
            <h3>Conversation context</h3>
            <p>
              Stored messages and reconstructed previous conversation
              history for follow-up questions.
            </p>
          </article>

          <article>
            <ShieldCheck size={22} />
            <h3>Automotive system prompting</h3>
            <p>
              Configured system instructions to guide explanations,
              diagnostic reasoning and workshop safety.
            </p>
          </article>
        </div>
      </section>

      {/* Stack */}
      <section className="aa-section">
        <SectionHeading
          eyebrow="06 / TECHNOLOGY"
          title="Built with."
          description="The technologies used to develop the application and its AI integration."
        />

        <div className="aa-tech-stack">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </section>

      {/* Status */}
      <section className="aa-section aa-status-section">
        <SectionHeading
          eyebrow="07 / PROJECT STATUS"
          title="Implemented. And what's next."
          description="The current prototype has a working conversational AI experience. Additional training modules remain planned."
        />

        <div className="aa-status-grid">
          <div className="aa-status-column">
            <h3><CheckCircle2 size={19} /> Implemented</h3>
            {implemented.map((feature) => (
              <div className="aa-status-item" key={feature}>
                <CheckCircle2 size={15} /> {feature}
              </div>
            ))}
          </div>

          <div className="aa-status-column aa-planned">
            <h3><Clock3 size={19} /> Planned</h3>
            {planned.map((feature) => (
              <div className="aa-status-item" key={feature}>
                <Clock3 size={15} /> {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="aa-closing">
        <span className="aa-eyebrow">END OF CASE STUDY</span>
        <h2>Built to explore the intersection of AI and automotive technology.</h2>
        <p>
          A functional prototype demonstrating local LLM integration,
          backend architecture and real-time AI communication.
        </p>
        <Link to="/" className="aa-primary-button">
          <ArrowLeft size={17} /> Back to portfolio
        </Link>
      </section>

      <footer className="aa-footer">
        <span>Automotive AI Assistant</span>
        <span>Case study · Sayooj V.</span>
      </footer>


<Link
  to="/"
  className={`aa-floating-back ${showBackButton ? 'visible' : ''}`}
  aria-label="Back to portfolio"
  tabIndex={showBackButton ? 0 : -1}
>
  <ArrowLeft size={18} />
  <span>Back to portfolio</span>
</Link>
    </main>
  )
}