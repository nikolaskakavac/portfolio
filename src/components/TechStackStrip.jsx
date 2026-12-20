import { useEffect, useRef } from 'react'

const stack = ['.NET', 'ASP.NET Core', 'React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'pgvector', 'Redis', 'Stripe', 'NOWPayments', 'Docker']

export default function TechStackStrip({ lang, motionPaused, onToggleMotion }) {
  const sr = lang === 'sr'
  const stripRef = useRef(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const strip = stripRef.current
    const observer = new IntersectionObserver(([entry]) => {
      strip.toggleAttribute('data-in-view', entry.isIntersecting)
    })
    observer.observe(strip)
    return () => observer.disconnect()
  }, [])
  return <section className="tech-stack-strip" ref={stripRef} aria-label={sr ? 'Tehnologije' : 'Technology stack'}>
    <div className="shell tech-stack-heading"><h2>{sr ? 'Tehnologije' : 'Technology stack'}</h2><button className="motion-toggle" type="button" onClick={onToggleMotion}>{motionPaused ? (sr ? 'Pokreni animacije' : 'Resume motion') : (sr ? 'Pauziraj animacije' : 'Pause motion')}</button></div>
    <div className="tech-stack-viewport">
      <div className="tech-stack-track">
        <ul>{stack.map(technology => <li key={technology}>{technology}</li>)}</ul>
        <ul aria-hidden="true">{stack.map(technology => <li key={technology}>{technology}</li>)}</ul>
      </div>
    </div>
  </section>
}
