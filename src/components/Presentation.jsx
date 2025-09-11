import { useState, useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import './Presentation.css'

const Presentation = ({ texts, onGoHome }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const timerRef = useRef(null)

  // Função para determinar a cor baseada no número do slide (ímpar ou par)
  const getSlideColor = (slideNumber) => {
    return slideNumber % 2 === 1 ? '#e2a48a' : '#d6877f' // slide ímpar (1,3,5...) ou par (2,4,6...)
  }

  // Função para obter a duração do slide atual
  const getCurrentSlideDuration = () => {
    if (currentTextIndex >= texts.length) return 60
    const currentText = texts[currentTextIndex]
    return typeof currentText === 'object' ? currentText.duration || 60 : 60
  }

  useEffect(() => {
    if (texts.length === 0) {
      onGoHome()
      return
    }

    // Inicializar com a duração do primeiro slide
    setTimeLeft(getCurrentSlideDuration())
    startTimer()
    return () => clearTimer()
  }, [texts.length, onGoHome])

  // Effect para atualizar o timer quando mudar de slide
  useEffect(() => {
    if (currentTextIndex < texts.length && !isCompleted) {
      const newDuration = getCurrentSlideDuration()
      setTimeLeft(newDuration)
    }
  }, [currentTextIndex, isCompleted])


  const startTimer = () => {
    clearTimer()
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Quando o timer chega a 0, avança para o próximo slide
          setCurrentTextIndex(currentIndex => {
            const newIndex = currentIndex + 1
            // Se chegou ao fim dos slides, finaliza a apresentação
            if (newIndex >= texts.length) {
              setIsCompleted(true)
              setTimeout(() => {
                clearTimer()
                alert('Apresentação concluída! Parabéns por manter o foco!')
                onGoHome()
              }, 500)
              return currentIndex // Mantém o último índice
            }
            // Retorna o novo índice e o timer será atualizado pelo useEffect
            return newIndex
          })
          return prev // Retorna o valor atual temporariamente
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
    const firstSlideDuration = texts.length > 0 ? 
      (typeof texts[0] === 'object' ? texts[0].duration || 60 : 60) : 60
    setTimeLeft(firstSlideDuration)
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


  return (
    <div className="presentation">
      <div className="presentation-header">
        <div className="progress-indicators">
          {texts.map((_, index) => {
            const slideNumber = index + 1
            const isActive = index <= currentTextIndex
            const slideColor = getSlideColor(slideNumber)
            
            return (
              <div
                key={index}
                className={`progress-indicator ${isActive ? 'active' : ''}`}
                style={{
                  backgroundColor: isActive ? slideColor : 'rgba(226, 164, 138, 0.3)',
                  borderColor: isActive ? slideColor : 'rgba(226, 164, 138, 0.5)'
                }}
              >
                {slideNumber}
              </div>
            )
          })}
        </div>
      </div>

      <div className="presentation-content">
        <div className="timer-display">
          <div className="timer-circle">
            <span className="timer-text">{timeLeft}</span>
          </div>
        </div>
        
        <div className="text-card">
          <span className="corner-star top-left">*</span>
          <span className="corner-star top-right">*</span>
          <p className="current-text">
            {typeof texts[currentTextIndex] === 'string' 
              ? texts[currentTextIndex] 
              : texts[currentTextIndex]?.text || ''}
          </p>
          <span className="corner-star bottom-left">*</span>
          <span className="corner-star bottom-right">*</span>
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
  texts: PropTypes.array.isRequired,
  onGoHome: PropTypes.func.isRequired,
}

export default Presentation