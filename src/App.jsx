import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site, dossier, projects, experience, stack } from './data'
const Hero3D = lazy(() => import('./Hero3D'))
gsap.registerPlugin(ScrollTrigger)

const Split = ({ text }) => [...text].map((c, i) => <span className="ch" key={i}><i>{c === ' ' ? '\u00A0' : c}</i></span>)

export default function App() {
  const [copied, setCopied] = useState(false)
  const [hover, setHover] = useState(null)
  const prev = useRef(null)

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis, tick
    if (!reduced) {
      lenis = new Lenis({ lerp: .09 })
      lenis.on('scroll', ScrollTrigger.update)
      tick = t => lenis.raf(t * 1000)
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
      document.querySelectorAll('a[href^="#"]').forEach(a =>
        a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo(a.getAttribute('href')) }))
      gsap.from('.hero h1 .ch i', { yPercent: 115, duration: 1.4, ease: 'power4.out', stagger: .06, delay: .3 })
      gsap.from('.hero-meta > *', { opacity: 0, y: 12, duration: 1, stagger: .12, delay: 1 })
      gsap.utils.toArray('[data-lines]').forEach(el =>
        gsap.from(el.children, { opacity: 0, x: -14, duration: .7, stagger: .07, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 82%' } }))
    }
    return () => { tick && gsap.ticker.remove(tick); lenis && lenis.destroy(); ScrollTrigger.getAll().forEach(s => s.kill()) }
  }, [])

  const move = e => prev.current && gsap.to(prev.current, { x: e.clientX + 24, y: e.clientY + 24, duration: .5, ease: 'power3.out' })
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch {}
  }

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <header className="nav mono">
        <a href="#hero">{site.handle}</a>
        <nav>{['about', 'work', 'experience', 'contact'].map(s => <a key={s} href={`#${s}`}>{s}</a>)}</nav>
      </header>

      <section id="hero" className="hero">
        <div className="canvas"><Suspense fallback={null}><Hero3D /></Suspense></div>
        <h1 aria-label={site.name}><Split text={site.name} /></h1>
        <div className="hero-meta mono">
          <p>{site.tagline}</p>
          <a href="#about" className="scroll">scroll<span /></a>
        </div>
      </section>

      <section id="about" className="sec">
        <h2>Dossier</h2>
        <div className="term mono" data-lines>
          <p className="dim">$ whoami</p>
          {dossier.map(([k, v]) => <p key={k}><b>{k.padEnd(10, '\u00A0')}</b>{v}</p>)}
          <p className="dim">$ <span className="cursor" /></p>
        </div>
      </section>

      <section id="work" className="sec">
        <h2>Selected work</h2>
        <ul className="work" onMouseMove={move} onMouseLeave={() => setHover(null)}>
          {projects.map((p, i) => (
            <li key={p.name} onMouseEnter={() => setHover(i)}>
              <a href={p.href} target="_blank" rel="noreferrer">
                <span className="pname">{p.name}</span>
                <span className="tags mono">{p.tags.join('  /  ')}</span>
              </a>
            </li>
          ))}
        </ul>
        <div ref={prev} className={`preview mono ${hover !== null ? 'on' : ''}`}>
          {hover !== null && <><div className="pv-art" /><p>{projects[hover].desc}</p></>}
        </div>
      </section>

      <section id="experience" className="sec">
        <h2>Experience &amp; stack</h2>
        <ol className="timeline" data-lines>
          {experience.map(([when, role, org, note]) => (
            <li key={role}><span className="mono dim">{when}</span><div><h3>{role}</h3><p className="mono">{org}. {note}</p></div></li>
          ))}
        </ol>
        <div className="stack mono" data-lines>
          {Object.entries(stack).map(([k, v]) => <div key={k}><span className="dim">{k}</span><p>{v.join(', ')}</p></div>)}
        </div>
      </section>

      <footer id="contact" className="sec contact">
        <h2>Contact</h2>
        <button className="email" onClick={copy} aria-live="polite">{copied ? 'Copied to clipboard' : site.email}</button>
        <div className="links mono">
          {site.links.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noreferrer">{n}</a>)}
        </div>
        <p className="mono dim small">© {new Date().getFullYear()} {site.name}</p>
      </footer>
    </>
  )
}
