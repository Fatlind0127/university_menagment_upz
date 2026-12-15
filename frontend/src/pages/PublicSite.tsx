import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Globe2,
  GraduationCap,
  Menu,
  Newspaper,
  Users,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'

type PublicPageKey = 'home' | 'faculties' | 'admissions' | 'news' | 'contact'

const publicLinks: Array<{ label: string; to: string }> = [
  { label: 'The University', to: '/' },
  { label: 'Faculties', to: '/faculties' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'News & events', to: '/news' },
  { label: 'Contact', to: '/contact' },
]

const slides = [
  {
    image: '/template/slider/1.jpg',
    eyebrow: 'UNIVERSITY OF PRIZREN',
    title: 'Shape your future.\nStart here.',
    body: 'A place to explore your potential, build your knowledge and make a difference in the world around you.',
  },
  {
    image: '/template/slider/2.jpg',
    eyebrow: 'DISCOVER YOUR PATH',
    title: 'Learn with purpose.\nLead with confidence.',
    body: 'Find the right program, meet a community of curious minds and take the next step toward your goals.',
  },
  {
    image: '/template/slider/3.jpg',
    eyebrow: 'YOUR NEXT CHAPTER',
    title: 'Ideas grow here.',
    body: 'Explore teaching, research and student life at a university built around opportunity and progress.',
  },
]

const faculties = [
  { title: 'Computer Science', description: 'Computing, software engineering and emerging technologies.', icon: Globe2, tone: 'faculty-blue' },
  { title: 'Law', description: 'Legal studies, public service and a strong foundation in justice.', icon: BookOpen, tone: 'faculty-violet' },
  { title: 'Economics', description: 'Business, economics and the skills to shape tomorrow’s markets.', icon: ArrowUpRight, tone: 'faculty-orange' },
  { title: 'Life & Environmental Sciences', description: 'Understand the natural world and build a more sustainable future.', icon: Globe2, tone: 'faculty-green' },
  { title: 'Philology', description: 'Languages, literature and communication across cultures.', icon: Newspaper, tone: 'faculty-rose' },
  { title: 'Education', description: 'Prepare to inspire learners and strengthen communities.', icon: GraduationCap, tone: 'faculty-gold' },
]

const newsItems = [
  { category: 'UNIVERSITY NEWS', date: '12 December 2026', title: 'Winter examination registration is now open', image: '/template/event-bg.jpg' },
  { category: 'STUDENT LIFE', date: '08 December 2026', title: 'Students share their research at the annual forum', image: '/template/event/2.jpg' },
  { category: 'ACADEMIC CALENDAR', date: '02 December 2026', title: 'Important dates for the end of the semester', image: '/template/bg/2.jpg' },
]

function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const navigationRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    navigationRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
    if (window.matchMedia('(max-width: 700px)').matches) menuButtonRef.current?.focus()
  }

  return (
    <>
      <div className="public-topline">
        <div className="public-container topline-inner">
          <span>University of Prizren “Ukshin Hoti”</span>
          <div><a href="mailto:info@uni-prizren.example">info@uni-prizren.example</a><span className="topline-separator">|</span><span>Prizren, Kosovo</span></div>
        </div>
      </div>
      <header className="public-header">
        <div className="public-container public-nav">
          <Link className="public-brand" to="/" aria-label="University home">
            <span className="public-brand-mark"><GraduationCap size={27} /></span>
            <span><strong>UNIVERSITY OF PRIZREN</strong><small>“UKSHIN HOTI”</small></span>
          </Link>
          <nav
            ref={navigationRef}
            id="public-navigation"
            className={`public-nav-links ${menuOpen ? 'is-open' : ''}`}
            aria-label="Public navigation"
          >
            {publicLinks.map((item) => <Link key={item.to} to={item.to} onClick={closeMenu}>{item.label}</Link>)}
            <Link className="public-login-link" to="/login" onClick={closeMenu}>Portal sign in <ArrowUpRight size={15} /></Link>
          </nav>
          <button
            ref={menuButtonRef}
            type="button"
            className="public-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-controls="public-navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>
    </>
  )
}

function PublicFooter() {
  return (
    <footer className="public-footer">
      <div className="public-container public-footer-main">
        <div className="footer-brand">
          <Link className="public-brand footer-lockup" to="/">
            <span className="public-brand-mark"><GraduationCap size={25} /></span>
            <span><strong>UNIVERSITY OF PRIZREN</strong><small>“UKSHIN HOTI”</small></span>
          </Link>
          <p>Knowledge, opportunity and community. Build your next chapter with us.</p>
        </div>
        <div><h3>Explore</h3><Link to="/faculties">Faculties & programs</Link><Link to="/admissions">Admissions</Link><Link to="/news">News & events</Link></div>
        <div><h3>Resources</h3><Link to="/login">Student portal</Link><Link to="/login">Staff portal</Link><Link to="/contact">Contact & support</Link></div>
        <div className="footer-contact"><h3>Visit us</h3><p>Str. Rruga e Shkronjave<br />Prizren, Kosovo</p><a href="mailto:info@uni-prizren.example">info@uni-prizren.example</a></div>
      </div>
      <div className="public-container public-footer-bottom"><span>© 2026 University of Prizren. Public website preview.</span><span>Accessibility&nbsp;&nbsp; · &nbsp;&nbsp;Privacy&nbsp;&nbsp; · &nbsp;&nbsp;Terms</span></div>
    </footer>
  )
}

function HomeContent() {
  const [slide, setSlide] = useState(0)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), 7000)
    return () => window.clearInterval(timer)
  }, [])

  const currentSlide = slides[slide]!
  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNotice('Thanks — newsletter signup will be connected when the public CMS is implemented.')
  }

  return (
    <>
      <section className="public-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(4, 20, 42, .83) 0%, rgba(4, 20, 42, .54) 48%, rgba(4, 20, 42, .05) 100%), url("${currentSlide.image}")` }} key={slide}>
        <div className="public-container hero-inner">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span /> {currentSlide.eyebrow}</p>
            <h1>{currentSlide.title.split('\n').map((line, index) => <span key={line}>{line}{index === 0 && currentSlide.title.includes('\n') ? <br /> : null}</span>)}</h1>
            <p className="hero-description">{currentSlide.body}</p>
            <div className="hero-actions"><Link className="button button-gold" to="/admissions">Explore admissions <ArrowRight size={17} /></Link><Link className="hero-secondary-link" to="/faculties">Discover our faculties <ArrowRight size={16} /></Link></div>
          </div>
          <div className="hero-controls">
            <div className="hero-pagination">{slides.map((item, index) => <button key={item.eyebrow} className={index === slide ? 'active' : ''} onClick={() => setSlide(index)} aria-label={`Show slide ${index + 1}`} />)}</div>
            <button className="hero-arrow" onClick={() => setSlide((slide + slides.length - 1) % slides.length)} aria-label="Previous slide"><ArrowLeft size={17} /></button>
            <button className="hero-arrow" onClick={() => setSlide((slide + 1) % slides.length)} aria-label="Next slide"><ArrowRight size={17} /></button>
          </div>
        </div>
        <a className="hero-scroll" href="#discover"><span>SCROLL TO DISCOVER</span><ArrowDown size={16} /></a>
        <div className="hero-side-caption">LEARN · DISCOVER · BECOME</div>
      </section>

      <section className="quick-links">
        <div className="public-container quick-links-inner">
          <div className="quick-link-intro"><span className="quick-link-kicker">START HERE</span><strong>Everything you need<br />to take your next step.</strong></div>
          <Link to="/faculties"><span className="quick-icon"><BookOpen size={19} /></span><span><strong>Study programs</strong><small>Find your area of interest</small></span><ChevronRight size={18} /></Link>
          <Link to="/admissions"><span className="quick-icon"><GraduationCap size={19} /></span><span><strong>Admissions</strong><small>How to apply to UPZ</small></span><ChevronRight size={18} /></Link>
          <Link to="/news"><span className="quick-icon"><CalendarDays size={19} /></span><span><strong>Events & news</strong><small>What’s happening on campus</small></span><ChevronRight size={18} /></Link>
          <Link to="/login"><span className="quick-icon"><Users size={19} /></span><span><strong>University portal</strong><small>Student and staff access</small></span><ChevronRight size={18} /></Link>
        </div>
      </section>

      <section className="public-section discover-section" id="discover">
        <div className="public-container">
          <div className="section-heading">
            <div><p className="section-kicker">A UNIVERSITY FOR YOUR FUTURE</p><h2>Make room for <em>what’s next.</em></h2></div>
            <p>Explore a learning community where great ideas, practical experience and the ambition to make a difference come together.</p>
          </div>
          <div className="discover-grid">
            <Link className="discover-feature" to="/faculties">
              <img src="/template/h-about.jpg" alt="University building framed by green campus" />
              <div><span>01 / FIND YOUR DIRECTION</span><h3>Explore our faculties</h3><p>Discover academic programs designed around the questions that matter.</p><span className="round-link"><ArrowUpRight size={18} /></span></div>
            </Link>
            <Link className="discover-feature" to="/admissions">
              <img src="/template/course.jpg" alt="Historic university building in a green campus" />
              <div><span>02 / YOUR APPLICATION</span><h3>Begin your application</h3><p>Learn about programs, admissions steps and how to get started.</p><span className="round-link"><ArrowUpRight size={18} /></span>
              </div>
            </Link>
            <Link className="discover-feature discover-feature-wide" to="/news">
              <img src="/template/event-bg.jpg" alt="Graduation cap and diploma" />
              <div><span>03 / CAMPUS LIFE</span><h3>Be part of the story</h3><p>See the research, events and student experiences shaping life at UPZ.</p><span className="round-link"><ArrowUpRight size={18} /></span></div>
            </Link>
          </div>
        </div>
      </section>

      <section className="public-section faculty-section">
        <div className="public-container">
          <div className="section-heading faculty-heading">
            <div><p className="section-kicker">DISCOVER YOUR POSSIBILITIES</p><h2>Find the field that <em>fits you.</em></h2></div>
            <Link className="text-link" to="/faculties">All faculties & programs <ArrowRight size={16} /></Link>
          </div>
          <div className="faculty-card-grid">
            {faculties.map(({ title, description, icon: Icon, tone }) => (
              <Link className="public-faculty-card" to="/faculties" key={title}>
                <span className={`public-faculty-icon ${tone}`}><Icon size={20} /></span>
                <h3>{title}</h3><p>{description}</p><span className="faculty-arrow"><ArrowUpRight size={17} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="public-section news-section">
        <div className="public-container">
          <div className="section-heading news-heading">
            <div><p className="section-kicker">LIFE AT UPZ</p><h2>What’s happening <em>on campus.</em></h2></div>
            <Link className="text-link" to="/news">View all news <ArrowRight size={16} /></Link>
          </div>
          <div className="news-grid">
            {newsItems.map((item) => (
              <Link to="/news" className="news-card" key={item.title}>
                <div className="news-image"><img src={item.image} alt="" /><span className="news-arrow"><ArrowUpRight size={17} /></span></div>
                <div className="news-meta"><span>{item.category}</span><span>{item.date}</span></div>
                <h3>{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="public-container newsletter-inner">
          <div><p className="section-kicker">STAY IN THE LOOP</p><h2>Good things start<br />with a little curiosity.</h2><p>Get university news, student stories and important dates delivered to your inbox.</p></div>
          <form className="newsletter-form" onSubmit={handleSubscribe}><label htmlFor="newsletter-email">Your email address</label><div><input id="newsletter-email" type="email" placeholder="name@example.com" required /><button className="button button-gold" type="submit">Subscribe <ArrowRight size={16} /></button></div>{notice && <span className="form-notice">{notice}</span>}<small>By subscribing, you agree to receive university updates. You can unsubscribe any time.</small></form>
        </div>
      </section>
    </>
  )
}

const pageCopy: Record<Exclude<PublicPageKey, 'home'>, { eyebrow: string; title: string; intro: string }> = {
  faculties: { eyebrow: 'ACADEMIC LIFE', title: 'Find your field.', intro: 'Explore the university’s faculties and discover programs that connect your interests to the future you want to build.' },
  admissions: { eyebrow: 'YOUR NEXT CHAPTER', title: 'Your journey starts here.', intro: 'Get to know the admissions process, important dates and the steps to becoming part of the University of Prizren.' },
  news: { eyebrow: 'CAMPUS STORIES', title: 'Life at UPZ.', intro: 'Catch up on the latest university news, events, announcements and the ideas shaping our campus community.' },
  contact: { eyebrow: 'WE’RE HERE TO HELP', title: 'Let’s get in touch.', intro: 'Questions about a program, admissions or university services? Send us a message and we’ll help you find the right place.' },
}

function InteriorContent({ page }: { page: Exclude<PublicPageKey, 'home'> }) {
  const copy = pageCopy[page]
  const [sent, setSent] = useState(false)

  return (
    <>
      <section className="interior-hero">
        <div className="public-container interior-hero-inner"><p className="section-kicker">{copy.eyebrow}</p><h1>{copy.title}</h1><p>{copy.intro}</p><div className="interior-breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><span>{copy.eyebrow.toLowerCase()}</span></div></div>
      </section>
      <section className="public-section interior-content">
        <div className="public-container">
          {page === 'faculties' && <><div className="interior-section-intro"><p className="section-kicker">SIX FACULTIES · MANY POSSIBILITIES</p><h2>Explore programs built for <em>what’s next.</em></h2><p>Program names and descriptions here are starter content and can be aligned with the university’s official catalog later.</p></div><div className="faculty-card-grid interior-faculty-grid">{faculties.map(({ title, description, icon: Icon, tone }) => <article className="public-faculty-card" key={title}><span className={`public-faculty-icon ${tone}`}><Icon size={20} /></span><h3>{title}</h3><p>{description}</p><span className="faculty-program-count">Bachelor’s · Master’s</span><Link className="text-link" to="/contact">Learn about programs <ArrowRight size={15} /></Link></article>)}</div></>}
          {page === 'admissions' && <div className="admissions-layout"><div><div className="interior-section-intro"><p className="section-kicker">A CLEAR PATH FORWARD</p><h2>Three steps to <em>get started.</em></h2><p>Admissions dates, eligibility and documents need confirmation by the university. This is a structure preview, not official guidance.</p></div><div className="admission-steps">{[{number:'01',title:'Choose your program',body:'Compare programs and review the current admissions notice.'},{number:'02',title:'Prepare your documents',body:'Gather the required application information and supporting documents.'},{number:'03',title:'Submit your application',body:'Apply through the approved university admissions channel.'}].map((step) => <div className="admission-step" key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.body}</p></div><ChevronRight size={19} /></div>)}</div></div><aside className="admission-callout"><span className="quick-icon"><GraduationCap size={20} /></span><h3>Ready to take the first step?</h3><p>Check with the admissions office for official requirements and dates.</p><Link className="button button-primary" to="/contact">Ask admissions <ArrowRight size={16} /></Link><small>Official application workflows will be connected in a future release.</small></aside></div>}
          {page === 'news' && <><div className="news-grid interior-news-grid">{newsItems.map((item) => <article className="news-card" key={item.title}><div className="news-image"><img src={item.image} alt="" /><span className="news-arrow"><ArrowUpRight size={17} /></span></div><div className="news-meta"><span>{item.category}</span><span>{item.date}</span></div><h3>{item.title}</h3><p className="news-placeholder">Preview story — editorial content will be managed through the university CMS.</p></article>)}</div><div className="editorial-note"><CheckCircle2 size={17} /> News cards use illustrative content for layout preview.</div></>}
          {page === 'contact' && <div className="contact-layout"><div className="contact-info"><div className="interior-section-intro"><p className="section-kicker">ONE STOP SERVICES</p><h2>We’ll help you <em>find the answer.</em></h2></div><div className="contact-info-card"><span className="quick-icon"><Globe2 size={19} /></span><div><strong>Visit the university</strong><p>Str. Rruga e Shkronjave<br />Prizren, Kosovo</p></div></div><div className="contact-info-card"><span className="quick-icon"><Users size={19} /></span><div><strong>General enquiries</strong><p>info@uni-prizren.example<br />+383 (0) 29 000 000</p></div></div></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSent(true) }}><h3>Send us a message</h3><p>Tell us how we can help. This preview form does not send or store your information.</p><div className="form-two-col"><label>Your name<input required placeholder="Full name" /></label><label>Email address<input required type="email" placeholder="name@example.com" /></label></div><label>What can we help with?<select defaultValue=""><option value="" disabled>Select a topic</option><option>Admissions</option><option>Study programs</option><option>Student services</option><option>Other enquiry</option></select></label><label>Your message<textarea required rows={4} placeholder="Write your message..." /></label><button className="button button-primary" type="submit">Send message <ArrowRight size={16} /></button>{sent && <span className="form-notice">Thank you. Form delivery will be connected when the contact workflow is implemented.</span>}</form></div>}
        </div>
      </section>
      <section className="public-cta-strip"><div className="public-container"><div><span>HAVE A QUESTION?</span><strong>We’ll help you make your next move.</strong></div><Link className="button button-gold" to="/contact">Contact the university <ArrowRight size={16} /></Link></div></section>
    </>
  )
}

export default function PublicSite({ page }: { page: PublicPageKey }) {
  return (
    <div className="public-site">
      <PublicHeader />
      {page === 'home' ? <HomeContent /> : <InteriorContent page={page} />}
      <PublicFooter />
    </div>
  )
}
