import { useEffect, useRef, useState } from 'react'
import { projectImageAlt } from '../project-image-alt.js'

export default function ProjectShowcase({ project, lang, labels, asset, motionPaused }) {
  const paired = Boolean(project.detailImage && project.id === 'agentmasterclass')
  const poster = project.previewImage || project.showcaseImage || project.desktop
  const smallPoster = project.previewSmallImage || project.showcaseSmallImage
  const smallWidth = project.previewSmallImage ? 640 : 720
  const width = project.id === 'arbexfund' ? project.imageWidth : project.showcaseWidth || project.imageWidth
  const height = project.id === 'arbexfund' ? project.imageHeight : project.showcaseHeight || project.imageHeight
  const recording = project.recording
  const hasRecording = Boolean(recording?.webm || recording?.mp4)
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !('IntersectionObserver' in window)) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const update = () => {
      const allowed = visible && !motionPaused && !preference.matches
      setPlaying(allowed)
      if (allowed) video.play().catch(() => setPlaying(false))
      else video.pause()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    }, { threshold: 0.35 })
    observer.observe(video)
    preference.addEventListener('change', update)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', update)
      video.pause()
    }
  }, [hasRecording, motionPaused])

  return <div className="project-media">
    <div className={`project-visual${paired ? ' project-paired' : ''}`} style={{ '--showcase-ratio': `${width} / ${height}` }}>
      {hasRecording ? <video ref={videoRef} className="showcase-desktop" poster={asset(poster)} width={width} height={height} autoPlay={playing} muted loop playsInline preload="none" aria-label={`${project.title}, ${lang === 'sr' ? 'snimak interfejsa' : 'interface recording'}`}>
        {recording.webm && <source src={asset(recording.webm)} type="video/webm" />}
        {recording.mp4 && <source src={asset(recording.mp4)} type="video/mp4" />}
      </video> : <img className="showcase-desktop" src={asset(poster)} srcSet={smallPoster ? `${asset(smallPoster)} ${smallWidth}w, ${asset(poster)} ${width}w` : undefined} sizes={smallPoster ? (paired ? '(max-width: 560px) 66vw, 32vw' : '(max-width: 560px) 80vw, 40vw') : undefined} alt={projectImageAlt(poster, lang, `${project.title}, ${labels.desktop}`)} width={width} height={height} loading="lazy" decoding="async" />}
      {paired && <img className="showcase-mobile" src={asset(project.detailImage)} srcSet={project.detailSmallImage ? `${asset(project.detailSmallImage)} 200w, ${asset(project.detailImage)} ${project.detailWidth}w` : undefined} sizes={project.detailSmallImage ? '(max-width: 560px) 24vw, 12vw' : undefined} alt={projectImageAlt(project.detailImage, lang, `${project.title}, ${project.detailCaption[lang]}`)} width={project.detailWidth} height={project.detailHeight} loading="lazy" decoding="async" />}
    </div>
    {hasRecording && <p className="project-media-status">{lang === 'sr' ? 'Snimak interfejsa' : 'Interface recording'}</p>}
  </div>
}
