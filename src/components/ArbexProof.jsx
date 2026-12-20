import { useEffect, useRef, useState } from 'react'
import { approvedEngineeringProjects } from '../engineering-projects.js'
import { pagePath } from '../site.js'

const arbex = approvedEngineeringProjects.find(project => project.id === 'arbexfund')
const totals = [2, 100, 150]

export default function ArbexProof({ lang, motionPaused, onToggleMotion }) {
  const ref = useRef(null)
  const [numbers, setNumbers] = useState(totals)
  const sr = lang === 'sr'

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches || !('IntersectionObserver' in window)) return

    let frame = 0
    let start = null
    let lastUpdate = 0
    let visible = false
    let started = false
    const animate = (now) => {
      start ??= now
      const progress = Math.min((now - start) / 850, 1)
      if (progress === 1 || now - lastUpdate >= 40) {
        const eased = 1 - (1 - progress) ** 3
        setNumbers(progress === 1 ? totals : totals.map(value => Math.round(value * eased)))
        lastUpdate = now
      }
      if (progress < 1) frame = window.requestAnimationFrame(animate)
    }
    const startCount = () => {
      if (!visible || started || !window.scrollY || preference.matches) return
      started = true
      observer.disconnect()
      window.removeEventListener('scroll', startCount)
      frame = window.requestAnimationFrame(animate)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      startCount()
    }, { threshold: 0.2 })
    const finishForReducedMotion = (event) => {
      if (event.matches) {
        observer.disconnect()
        window.removeEventListener('scroll', startCount)
        window.cancelAnimationFrame(frame)
        setNumbers(totals)
      }
    }
    observer.observe(ref.current)
    window.addEventListener('scroll', startCount, { passive: true })
    preference.addEventListener('change', finishForReducedMotion)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', startCount)
      window.cancelAnimationFrame(frame)
      preference.removeEventListener('change', finishForReducedMotion)
    }
  }, [])

  return <section className="arbex-proof" ref={ref} aria-label={sr ? 'Istorijski rezultati projekta ArbexFund' : 'Historical ArbexFund project results'}>
    <div className="shell proof-inner">
      <div className="proof-attribution">
        <a href={pagePath(lang, arbex)} className="proof-project">ArbexFund</a>
        <p>{sr ? 'Plaćeni klijentski projekat · Arhivirano' : 'Paid client project · Archived'}</p>
        <small>{sr ? 'Istorijski podaci prema evidenciji vlasnika studija.' : 'Historical figures reported by the studio owner.'}</small>
      </div>
      <dl className="proof-metrics">
        {arbex.outcomes[lang].map(([value, label], index) => <div key={label}>
          <dt>{label}</dt>
          <dd><span aria-hidden="true">{(motionPaused ? totals : numbers)[index]}{index ? '+' : <small>{sr ? ' sedmice' : ' weeks'}</small>}</span><span className="visually-hidden">{value}</span></dd>
        </div>)}
      </dl>
      <button className="motion-toggle" type="button" onClick={onToggleMotion}>{motionPaused ? (sr ? 'Pokreni animacije' : 'Resume motion') : (sr ? 'Pauziraj animacije' : 'Pause motion')}</button>
    </div>
  </section>
}
