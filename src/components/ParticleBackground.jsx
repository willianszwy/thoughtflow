import { useEffect, useRef } from 'react'
import './ParticleBackground.css'

const ParticleBackground = () => {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const createParticle = () => {
      const particle = document.createElement('div')
      particle.className = 'particle'
      
      const size = Math.random() * 4 + 2
      const left = Math.random() * 100
      const animationDuration = Math.random() * 20 + 10
      const opacity = Math.random() * 0.3 + 0.1
      
      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 90, 95, ${opacity});
        border-radius: 50%;
        left: ${left}%;
        top: 100%;
        animation: float ${animationDuration}s infinite linear;
        pointer-events: none;
      `
      
      container.appendChild(particle)
      
      setTimeout(() => {
        if (container.contains(particle)) {
          container.removeChild(particle)
        }
      }, animationDuration * 1000)
    }

    const interval = setInterval(createParticle, 300)

    return () => {
      clearInterval(interval)
      if (container) {
        container.innerHTML = ''
      }
    }
  }, [])

  return <div ref={containerRef} className="particle-background" />
}

export default ParticleBackground