import { useState, useEffect } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import Presentation from './components/Presentation'
import TextModal from './components/TextModal'
import ParticleBackground from './components/ParticleBackground'

function App() {
  const [texts, setTexts] = useState([])
  const [currentView, setCurrentView] = useState('dashboard')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState(-1)

  useEffect(() => {
    const savedTexts = localStorage.getItem('focusflow_texts')
    if (savedTexts) {
      setTexts(JSON.parse(savedTexts))
    }
  }, [])

  const saveToStorage = (newTexts) => {
    localStorage.setItem('focusflow_texts', JSON.stringify(newTexts))
    setTexts(newTexts)
  }

  const addText = (textData) => {
    const newTexts = [...texts, textData]
    saveToStorage(newTexts)
  }

  const editText = (index, textData) => {
    const newTexts = [...texts]
    newTexts[index] = textData
    saveToStorage(newTexts)
  }

  const deleteText = (index) => {
    const newTexts = texts.filter((_, i) => i !== index)
    saveToStorage(newTexts)
  }

  const openModal = (index = -1) => {
    setEditingIndex(index)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingIndex(-1)
  }

  const saveText = (textData) => {
    if (editingIndex >= 0) {
      editText(editingIndex, textData)
    } else {
      addText(textData)
    }
    closeModal()
  }

  return (
    <div className="app">
      <ParticleBackground />
      
      {currentView === 'dashboard' && (
        <Dashboard
          texts={texts}
          onAddText={() => openModal()}
          onEditText={openModal}
          onDeleteText={deleteText}
          onStartPresentation={() => setCurrentView('presentation')}
        />
      )}

      {currentView === 'presentation' && (
        <Presentation
          texts={texts}
          onGoHome={() => setCurrentView('dashboard')}
        />
      )}

      {isModalOpen && (
        <TextModal
          isOpen={isModalOpen}
          onClose={closeModal}
          onSave={saveText}
          initialData={editingIndex >= 0 ? texts[editingIndex] : null}
          isEditing={editingIndex >= 0}
        />
      )}
    </div>
  )
}

export default App
