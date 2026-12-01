import { StrictMode, useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion as Motion, useAnimationFrame, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Download, Menu, Minus, Pause, Play, Plus, Search, X } from 'lucide-react'
import projects from './data/projects.json'
import updates from './data/updates.json'
import SwarmBuild from './swarm.jsx'
import './styles.css'

const experience = [
  {
    date: 'Jun–Jul 2026',
    title: 'AI Specialist Trainee',
    organization: 'Beinex · Kochi, Kerala · Hybrid',
    details: [
      'Worked on local LLM and retrieval-augmented generation workflows using Microsoft Foundry Local.',
      'Built Prism, an Electron desktop app for document search and chat.',
    ],
  },
  {
    date: 'Mar 2025–Jun 2026',
    title: 'Webmaster',
    organization: 'IEEE SSET Student Branch · Kochi, Kerala',
    details: [
      'Maintained the branch website and handled technical updates.',
      'Led IEEE Cryptiq, a state-level debugging contest with 17 teams, and authored its challenges.',
    ],
  },
]

const education = [
  ['SCMS School of Engineering and Technology', 'B.Tech in Computer Science and Engineering (Artificial Intelligence)', '2023–Present'],
  ['Chinmaya Vidyalaya Vaduthala', 'Higher Secondary Education (Class XII) · 98% in Computer Science', '2023'],
  ['Chinmaya Vidyalaya Vaduthala', 'Secondary School Examination (Class X, CBSE) · 90.2%', '2021'],
]

const certifications = [
  ['Google', 'Generative AI, Large Language Models, Responsible AI', '2024'],
  ['Cisco', 'Introduction to Cybersecurity, Data Science, Modern AI, Networking Basics', '2025'],
  ['Forage Job Simulations', 'Deloitte Cyber, Deloitte Data Analytics, Tata iQ GenAI Data Analytics', '2025'],
]

const languages = [
  ['Python', 'python'], ['JavaScript', 'javascript'], ['Java', 'java'], ['C', 'c'],
  ['C++', 'cpp'], ['Go', 'go'], ['Dart', 'dart'], ['R', 'r'],
]
const frameworks = [
  ['Flask', 'flask'], ['FastAPI', 'fastapi'], ['React', 'react'], ['Vite', 'vite'],
  ['Tailwind CSS', 'tailwind'], ['Electron', 'electron'], ['Flutter', 'flutter'],
]
const technologies = [...languages, ...frameworks]

const skills = [
  ['Languages', languages.map(([name]) => name).join(', ')],
  ['Frameworks and libraries', frameworks.map(([name]) => name).join(', ')],
  ['AI and data', 'LLMs, RAG, Foundry Local, synthetic data, data analytics'],
  ['Databases and tools', 'MySQL, SQLite, REST APIs, Docker, Git, Microsoft Excel'],
  ['Systems', 'Windows, Linux, networking'],
]

const exploring = ['Vite', 'Flutter', 'Godot', 'Go', 'R']

const contacts = [
  ['Email', 'jeffinbasil326@gmail.com', 'mailto:jeffinbasil326@gmail.com'],
  ['GitHub', 'FALLEN-01', 'https://github.com/FALLEN-01'],
  ['LinkedIn', 'Jeffin Basil', 'https://linkedin.com/in/jeffin-basil'],
  ['Instagram', '@jeff_clicks_75', 'https://instagram.com/jeff_clicks_75'],
  ['Pinterest', 'Jeffin Basil', 'https://pin.it/7s2yyXpLb'],
]
/* Add media under Asset/ and use paths relative to index.html, such as "./Asset/img/portrait.png". */
const media = {
  portrait: '',
  reel: '',
  breakdownBefore: '',
  breakdownAfter: '',
  awards: [], // entries: { title: '', event: '', year: '' }
}

// Enable these when their content is ready to publish.
const sectionVisibility = { recognition: false, breakdown: false, reel: false, updates: true }

const showUpdates = sectionVisibility.updates && updates.length > 0
const nav = [
  ['work', 'Work'],
  ...(showUpdates ? [['updates', 'Updates']] : []),
  ['about', 'About'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
]
const updateDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const categories = ['All', ...new Set(projects.map(project => project.category))]
const ease = [0.22, 1, 0.36, 1]
const resume = './Asset/cv/Jeffin_Basil_Resume.pdf'

function SectionHeading({ label, title, id }) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2 id={id}>{title}<span>.</span></h2></div>
}

function Reveal({ enabled, children }) {
  return <Motion.div initial={enabled ? { opacity: 0, y: 32 } : false}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: enabled ? 0.75 : 0, ease }}>{children}</Motion.div>
}

function TechStack({ animated }) {
  const viewport = useRef(null)
  const firstGroup = useRef(null)
  const loopWidth = useRef(0)
  const fractionalScroll = useRef(0)
  const inView = useInView(viewport)
  const [paused, setPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    const group = firstGroup.current
    if (!group) return
    function measure() { loopWidth.current = group.getBoundingClientRect().width }
    const observer = new ResizeObserver(measure)
    observer.observe(group)
    measure()
    return () => observer.disconnect()
  }, [showAll])

  useAnimationFrame((_, delta) => {
    const element = viewport.current
    if (!animated || !inView || paused || interacting || showAll || !element || !loopWidth.current) return
    fractionalScroll.current += Math.min(delta, 40) * 0.038
    const distance = Math.floor(fractionalScroll.current)
    fractionalScroll.current -= distance
    if (distance) element.scrollLeft = (element.scrollLeft + distance) % loopWidth.current
  })

  function move(direction) {
    const element = viewport.current
    if (!element) return
    setPaused(true)
    element.scrollBy({ left: direction * element.clientWidth * 0.7, behavior: animated ? 'smooth' : 'instant' })
  }

  function renderLogos(duplicate = false) {
    return technologies.map(([name, file]) =>
      <li className="stack-logo" key={file}>
        <img src={`./Asset/svg/tech/${file}.svg`} alt={showAll || duplicate ? '' : name}
          title={name} width="76" height="48" loading="lazy" draggable="false" />
        {showAll && <span>{name}</span>}
      </li>,
    )
  }

  return <section className="stack-section" aria-labelledby="stack-title">
    <div className="stack-heading">
      <h2 id="stack-title"><span>TOOLS I BUILD WITH</span><strong>TECH STACK</strong></h2>
      <div className="stack-controls">
        <button className="stack-all" type="button" aria-expanded={showAll} aria-controls="stack-collection"
          onClick={() => setShowAll(value => !value)}>
          {showAll ? 'Show rail' : `View all (${technologies.length})`}
          {showAll ? <Minus size={14} /> : <Plus size={14} />}
        </button>
        {!showAll && <>
          {animated && <button className="icon-button" type="button"
            aria-label={paused ? 'Resume logo motion' : 'Pause logo motion'} onClick={() => setPaused(value => !value)}>
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>}
          <button className="icon-button" type="button" onClick={() => move(-1)} aria-label="Previous logos"><ChevronLeft size={17} /></button>
          <button className="icon-button" type="button" onClick={() => move(1)} aria-label="Next logos"><ChevronRight size={17} /></button>
        </>}
      </div>
    </div>
    {showAll ? <ul id="stack-collection" className="stack-full-grid">{renderLogos()}</ul> :
      <div id="stack-collection" className="stack-viewport" ref={viewport} tabIndex={0}
        role="region" aria-label="Languages and frameworks"
        onPointerEnter={event => { if (event.pointerType === 'mouse') setInteracting(true) }}
        onPointerLeave={() => setInteracting(false)} onPointerDown={() => setPaused(true)}
        onFocus={() => setInteracting(true)} onBlur={() => setInteracting(false)}>
        <div className="stack-rail">
          <ul className="stack-set" ref={firstGroup}>{renderLogos()}</ul>
          {animated && <ul className="stack-set" aria-hidden="true">{renderLogos(true)}</ul>}
        </div>
      </div>}
  </section>
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      trigger?.focus({ preventScroll: true })
    }
  }, [])

  return <dialog ref={ref} aria-labelledby="project-title" onCancel={event => {
    event.preventDefault()
    onClose()
  }} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <article className="dialog-content">
      <header><p className="eyebrow">{project.category} / {project.year}</p><button className="icon-button" type="button" onClick={onClose} aria-label="Close project"><X /></button></header>
      <h2 id="project-title">{project.title}</h2>
      {project.video ? <video src={project.video} controls playsInline preload="metadata" /> : project.image && <img src={project.image} alt={project.title} />}<p>{project.summary}</p>
      {project.details.length > 0 && <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}
      <div className="tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
      {project.source && <a className="resume-link project-source" href={project.source} target="_blank" rel="noopener noreferrer">View on GitHub <ArrowUpRight size={16} /></a>}
    </article>
  </dialog>
}

function App() {
  const reduced = useReducedMotion()
  const [motionRequested, setMotionRequested] = useState(() => localStorage.getItem('fallen-motion') !== 'off')
  const [menu, setMenu] = useState(false)
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [project, setProject] = useState(null)
  const [comparison, setComparison] = useState(50)
  const [expandedRole, setExpandedRole] = useState(0)
  const hero = useRef(null)
  const motionOn = motionRequested && !reduced
  const [swarmPending, setSwarmPending] = useState(() => Boolean(motionOn))
  const finishSwarm = useCallback(() => setSwarmPending(false), [])
  const animatePage = motionOn && !swarmPending
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 30 })
  const { scrollYProgress: heroProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const titleY = useTransform(heroProgress, [0, 1], [0, 180])

  useEffect(() => {
    localStorage.setItem('fallen-motion', motionRequested ? 'on' : 'off')
    document.documentElement.dataset.motion = animatePage ? 'on' : 'off'
  }, [animatePage, motionRequested])

  useEffect(() => {
    const closeMenu = event => { if (event.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', closeMenu)
    return () => window.removeEventListener('keydown', closeMenu)
  }, [])

  const search = query.trim().toLowerCase()
  const visibleProjects = projects.filter(item =>
    (category === 'All' || category === item.category) &&
    [item.title, item.category, ...item.stack].some(value => value.toLowerCase().includes(search)),
  )

  return <>
    <Motion.div className="reading-progress" aria-hidden="true" style={{ scaleX: animatePage ? progress : scrollYProgress }} />
    <header className="site-header">
      <a href="#home" className="wordmark" onClick={() => setMenu(false)}>JEFFIN BASIL<span>.</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}</nav>
      <div className="header-actions">
        <button className="motion-toggle" type="button" aria-pressed={motionOn} aria-label="Motion" disabled={Boolean(reduced)} onClick={() => { finishSwarm(); setMotionRequested(value => !value) }}>{motionOn ? <Pause size={14} /> : <Play size={14} />}<span>Motion {motionOn ? 'on' : 'off'}</span></button>
        <a href="#contact" className="header-contact">Let’s talk <ArrowUpRight size={16} /></a>
        <button className="menu-toggle icon-button" type="button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-controls="mobile-nav" aria-expanded={menu} onClick={() => setMenu(value => !value)}>{menu ? <X /> : <Menu />}</button>
      </div>
      <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation" hidden={!menu}>{nav.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{label}<ArrowUpRight size={16} /></a>)}</nav>
    </header>

    <main>
      <section id="home" className="hero" ref={hero} aria-labelledby="hero-title">
        <div className="hero-top"><span>COMPUTER SCIENCE / AI</span><span>KERALA, INDIA</span></div>
        <Motion.div className="hero-title" aria-hidden="true" style={animatePage ? { y: titleY } : undefined}
          initial={animatePage ? { clipPath: 'inset(0 0 100% 0)' } : false}
          animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: animatePage ? 1.4 : 0, ease }}>PORTFOLIO</Motion.div>
        <div className="hero-portrait">{media.portrait ? <img src={media.portrait} alt="Jeffin Basil" /> : <span className="placeholder-label">Portrait coming soon</span>}</div>
        <div className="hero-body">
          <Motion.div className="hero-intro" initial={animatePage ? { opacity: 0, x: -32 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: animatePage ? 0.9 : 0, ease }}>
            <p className="handwriting">Hello, I’m</p>
            <h1 id="hero-title">JEFFIN BASIL<span>.</span></h1>
            <p className="hero-role">AI &amp; SOFTWARE DEVELOPMENT</p>
            <p className="hero-description">I build local AI tools and web applications, and I enjoy learning by making things.</p>
            <a className="primary-link" href="#work">View my work <ArrowDown size={17} /></a>
          </Motion.div>
          <a className="resume-link" href={resume} download><Download size={18} /> Download résumé</a>
        </div>
        <div className="hero-bottom"><a href="#work">SELECTED WORK <ArrowDown size={13} /></a><span>FALLEN-01 / JEFFIN BASIL</span></div>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <Reveal enabled={animatePage}><SectionHeading id="work-title" label="Portfolio" title="SELECTED WORK" /></Reveal>
        <div className="archive-bar">
          <div className="filters" role="group" aria-label="Project categories">
            {categories.map(value => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{value}{category === value && <Motion.span className="filter-line" layoutId={animatePage ? 'selected-category' : undefined} />}</button>)}
          </div>
          <label className="search-box"><Search size={16} /><input type="search" aria-label="Search projects" placeholder="Search projects" value={query} onChange={event => setQuery(event.target.value)} /></label>
        </div>
        <div className="project-grid">
          <AnimatePresence initial={false}>{visibleProjects.map((item, index) => {
            const cover = item.cover || item.image
            return <Motion.article className="project-card" key={item.title} layout={animatePage}
              initial={animatePage ? { opacity: 0, y: 20 } : false} animate={{ opacity: 1, y: 0 }} exit={animatePage ? { opacity: 0 } : undefined} transition={{ duration: animatePage ? 0.35 : 0, ease }}>
              <button type="button" onClick={() => setProject(item)} aria-label={'View ' + item.title}>
                <div className="project-cover" data-category={item.category} data-has-cover={Boolean(cover)}>
                  {cover && <>
                    <img src={cover} alt="" loading="lazy" decoding="async" />
                    <span className="project-cover-scrim" aria-hidden="true" />
                  </>}
                  <span className="eyebrow">{item.category} / {item.year}</span>
                  <span className="project-thumbnail-copy">
                    <span className="project-thumbnail-title">{item.title}</span>
                    <span className="project-thumbnail-summary">{item.summary}</span>
                  </span>
                  <span className="project-arrow"><ArrowUpRight size={21} /></span>
                </div>
                <div className="project-caption"><span className="display">{String(index + 1).padStart(2, '0')}</span><div><h3>{item.title}</h3><p>{item.stack.join(' · ')}</p></div></div>
              </button>
            </Motion.article>
          })}</AnimatePresence>
          {visibleProjects.length === 0 && <p role="status" className="muted">No projects match your search.</p>}
        </div>
      </section>

      <TechStack animated={animatePage} />

      {sectionVisibility.recognition && <section id="recognition" className="section" aria-labelledby="recognition-title">
        <Reveal enabled={animatePage}><div className="recognition">
          <SectionHeading id="recognition-title" label="Recognition" title="AWARDS" />
          {media.awards.length ? <ul className="awards-list">{media.awards.map(award => <li key={award.title + award.year}><strong>{award.title}</strong><span>{award.event} · {award.year}</span></li>)}</ul> : <p className="placeholder-label">Awards and recognition coming soon</p>}
        </div></Reveal>
      </section>}

      {sectionVisibility.breakdown && <section id="breakdown" className="section" aria-labelledby="breakdown-title">
        <Reveal enabled={animatePage}><SectionHeading id="breakdown-title" label="Behind the work" title="BREAKDOWN" />
          {media.breakdownBefore && media.breakdownAfter ? <div className="breakdown">
            <div className="comparison" style={{ '--split': comparison + '%' }}><img src={media.breakdownAfter} alt="After" /><img src={media.breakdownBefore} alt="Before" /></div>
            <label>Before / After <input type="range" min="0" max="100" value={comparison} onChange={event => setComparison(Number(event.target.value))} /></label>
          </div> : <div className="breakdown placeholder-frame"><span className="placeholder-label">Before and after media coming soon</span></div>}
        </Reveal>
      </section>}

      {showUpdates && <section id="updates" className="section" aria-labelledby="updates-title">
        <Reveal enabled={animatePage}>
          <SectionHeading id="updates-title" label="From my work" title="UPDATES" />
          <div className="updates-grid">
            {updates.map(update => <article className="update-card" key={update.title}>
              {update.thumbnail && <div className="update-thumbnail">
                <img src={update.thumbnail} alt={update.thumbnailAlt || ''} loading="lazy" decoding="async" />
              </div>}
              <div className="update-copy">
                <time className="eyebrow" dateTime={update.date}>{updateDate.format(new Date(update.date))}</time>
                <h3>{update.title}</h3>
                <p>{update.summary}</p>
                {update.href && <a className="resume-link update-link" href={update.href} target="_blank" rel="noopener noreferrer"
                  aria-label={(update.linkLabel || 'Read more') + ': ' + update.title}>
                  {update.linkLabel || 'Read more'} <ArrowUpRight size={16} />
                </a>}
              </div>
            </article>)}
          </div>
        </Reveal>
      </section>}

      <section id="about" className="section" aria-labelledby="about-title">
        <Reveal enabled={animatePage}>
          <SectionHeading id="about-title" label="Background" title="ABOUT ME" />
          <div className="about-grid">
            <div className="about-lead"><p>I’m a Computer Science and Engineering student specializing in Artificial Intelligence at SCMS School of Engineering and Technology. I build software, take part in hackathons, and explore how AI can solve practical problems.</p><h3>Currently exploring</h3><div className="tags">{exploring.map(tool => <span key={tool}>{tool}</span>)}</div></div>
            <div><h3>Technical skills</h3><dl className="skill-list">{skills.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl></div>
          </div>
        </Reveal>
      </section>

      <section id="experience" className="section" aria-labelledby="experience-title">
        <Reveal enabled={animatePage}><SectionHeading id="experience-title" label="Work and education" title="EXPERIENCE" />
          <div className="experience-list">{experience.map((role, index) => <div className="experience-row" key={role.title}>
            <button type="button" aria-expanded={expandedRole === index} aria-controls={'role-' + index} onClick={() => setExpandedRole(expandedRole === index ? null : index)}>
              <span className="role-date">{role.date}</span><span><strong>{role.title}</strong><small>{role.organization}</small></span>{expandedRole === index ? <Minus size={20} /> : <Plus size={20} />}
            </button>
            <ul className="experience-details" id={'role-' + index} hidden={expandedRole !== index}>
              {role.details.map(detail => <li key={detail}>{detail}</li>)}
            </ul>
          </div>)}</div>
          <div className="about-grid credentials">{[['Education', education], ['Certifications', certifications]].map(([label, entries]) => <div key={label}><h3>{label}</h3><ul>{entries.map(([name, description, date]) => <li key={name + date}><div><strong>{name}</strong><p>{description}</p></div><span>{date}</span></li>)}</ul></div>)}</div>
        </Reveal>
      </section>

      <section id="contact" className="section" aria-labelledby="contact-title">
        <Reveal enabled={animatePage}><SectionHeading id="contact-title" label="Contact" title="LET’S TALK" />
          {sectionVisibility.reel && <div className="reel-card">{media.reel ? <video src={media.reel} controls playsInline preload="metadata" aria-label="Showreel" /> : <div className="placeholder-frame"><Play size={22} /><span className="placeholder-label">Showreel coming soon</span></div>}</div>}
          <div className="contact-grid">{contacts.map(([label, text, url]) => <a href={url} key={label} target={url.startsWith('https:') ? '_blank' : undefined} rel={url.startsWith('https:') ? 'noopener noreferrer' : undefined}><span><small>{label}</small>{text}</span><ArrowUpRight size={18} /></a>)}</div>
        </Reveal>
      </section>
    </main>
    {motionOn && swarmPending && <SwarmBuild onFinish={finishSwarm} />}

    <footer className="footer"><span>© {new Date().getFullYear()} Jeffin Basil</span><a href="#home">Back to top <ArrowUpRight size={15} /></a></footer>
    {project && <ProjectDialog project={project} onClose={() => setProject(null)} />}
  </>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
