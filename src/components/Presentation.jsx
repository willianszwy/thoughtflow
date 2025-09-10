import { useState, useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import './Presentation.css'

const Presentation = ({ texts, onGoHome }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [isPaused, setIsPaused] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const timerRef = useRef(null)

  const colors = ['#FF5A5F', '#00A699', '#FC642D', '#9C4DCC', '#FF6B9D', '#4ECDC4', '#45B7D1', '#FFA726']

  useEffect(() => {
    if (texts.length === 0) {
      onGoHome()
      return
    }

    startTimer()
    return () => clearTimer()
  }, [texts.length, onGoHome])

  useEffect(() => {
    if (currentTextIndex >= texts.length && !isCompleted) {
      setIsCompleted(true)
      clearTimer()
      setTimeout(() => {
        alert('Apresentação concluída! Parabéns por manter o foco!')
        onGoHome()
      }, 1000)
    }
  }, [currentTextIndex, texts.length, isCompleted, onGoHome])

  const startTimer = () => {
    clearTimer()
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          nextText()
          return 60
        }
        return prev - 1
      })
    }, 1000)
  }

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  const nextText = () => {
    setCurrentTextIndex(prev => prev + 1)
    setTimeLeft(60)
  }

  const pausePresentation = () => {
    if (isPaused) {
      startTimer()
    } else {
      clearTimer()
    }
    setIsPaused(!isPaused)
  }

  const restartPresentation = () => {
    setCurrentTextIndex(0)
    setTimeLeft(60)
    setIsPaused(false)
    setIsCompleted(false)
    startTimer()
  }

  const handleGoHome = () => {
    clearTimer()
    onGoHome()
  }

  if (currentTextIndex >= texts.length) {
    return null
  }

  const currentColor = colors[currentTextIndex % colors.length]

  return (
    <div className="presentation">
      <div className="presentation-header">
        <div className="progress-indicators">
          {texts.map((_, index) => (
            <div
              key={index}
              className={`progress-indicator ${index <= currentTextIndex ? 'active' : ''}`}
              style={{
                backgroundColor: index <= currentTextIndex ? colors[index % colors.length] : 'rgba(255, 255, 255, 0.3)',
                borderColor: index <= currentTextIndex ? '#FFFFFF' : 'rgba(255, 255, 255, 0.5)'
              }}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>

      <div className="presentation-content">
        <div 
          className="text-card"
          style={{ borderColor: currentColor }}
        >
          <span className="corner-star top-left">*</span>
          <span className="corner-star top-right">*</span>
          <p className="current-text">{texts[currentTextIndex]}</p>
          <span className="corner-star bottom-left">*</span>
          <span className="corner-star bottom-right">*</span>
        </div>
        
        <div className="timer-display">
          <div className="timer-circle">
            <span className="timer-text">{timeLeft}</span>
          </div>
        </div>
      </div>

      <div className="presentation-controls">
        <button onClick={pausePresentation} className="btn-control">
          {isPaused ? '▶ Continuar' : '⏸ Pausar'}
        </button>
        <button onClick={restartPresentation} className="btn-control">
          ↻ Reiniciar
        </button>
        <button onClick={handleGoHome} className="btn-control">
          🏠 Home
        </button>
      </div>
    </div>
  )
}

Presentation.propTypes = {
  texts: PropTypes.arrayOf(PropTypes.string).isRequired,
  onGoHome: PropTypes.func.isRequired,
}

export default Presentation