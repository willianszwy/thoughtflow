import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import './TextModal.css'

const TextModal = ({ isOpen, onClose, onSave, initialData, isEditing }) => {
  const [text, setText] = useState('')
  const [duration, setDuration] = useState(60)

  useEffect(() => {
    if (initialData) {
      setText(initialData.text || '')
      setDuration(initialData.duration || 60)
    } else {
      setText('')
      setDuration(60)
    }
  }, [initialData])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedText = text.trim()
    if (trimmedText && duration > 0) {
      onSave({
        text: trimmedText,
        duration: parseInt(duration)
      })
    }
  }

  const handleClose = () => {
    setText('')
    setDuration(60)
    onClose()
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose()
    }
  }

  const charCount = text.length
  const getCharCountColor = () => {
    if (charCount > 80) return '#FF5A5F'
    if (charCount > 60) return '#FC642D'
    return '#767676'
  }

  if (!isOpen) return null

  return (
    <div className="modal" onClick={handleOverlayClick}>
      <div className="modal-content">
        <span className="close" onClick={handleClose}>&times;</span>
        <h2 className="modal-title">
          {isEditing ? 'Editar Frase' : 'Adicionar Nova Frase'}
        </h2>
        <form onSubmit={handleSubmit}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Digite sua frase motivacional (máximo 100 caracteres)"
            maxLength="100"
            required
            autoFocus
            className="text-input"
          />
          <div className="char-counter">
            <span 
              className="char-count"
              style={{ color: getCharCountColor() }}
            >
              {charCount}
            </span>/100
          </div>
          
          <div className="duration-field">
            <label htmlFor="duration">Duração do slide (segundos):</label>
            <input
              id="duration"
              type="number"
              min="5"
              max="300"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="duration-input"
              required
            />
          </div>
          <div className="modal-buttons">
            <button type="button" onClick={handleClose} className="btn-secondary">
              Cancelar
            </button>
            <button type="submit" className="btn-primary">
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

TextModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  initialData: PropTypes.object,
  isEditing: PropTypes.bool,
}

TextModal.defaultProps = {
  initialData: null,
  isEditing: false,
}

export default TextModal