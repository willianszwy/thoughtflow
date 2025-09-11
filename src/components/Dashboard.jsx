import PropTypes from 'prop-types'
import './Dashboard.css'

const Dashboard = ({ texts, onAddText, onEditText, onDeleteText, onStartPresentation }) => {
  const handleDelete = (index) => {
    if (window.confirm('Tem certeza que deseja excluir esta frase?')) {
      onDeleteText(index)
    }
  }

  return (
    <main className="dashboard">
      <header className="header">
        <h1 className="logo">FocusFlow</h1>
        <p className="tagline">mantenha o foco, crie sua realidade</p>
      </header>

      <section className="content">
        <div className="add-text-section">
          <button onClick={onAddText} className="btn-primary">
            + Cadastrar Nova Frase
          </button>
        </div>

        <div className="texts-grid">
          {texts.length === 0 ? (
            <div className="empty-state">
              <p>Nenhuma frase cadastrada ainda.</p>
              <p>Clique em "Cadastrar Nova Frase" para começar!</p>
            </div>
          ) : (
            texts.map((textData, index) => (
              <div key={index} className="text-card-item">
                <div className="text-content">
                  {typeof textData === 'string' ? textData : textData.text}
                </div>
                <div className="text-duration">
                  {typeof textData === 'object' && textData.duration && (
                    <span className="duration-display">⏱ {textData.duration}s</span>
                  )}
                </div>
                <div className="text-actions">
                  <button 
                    onClick={() => onEditText(index)} 
                    className="btn-small btn-edit"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(index)} 
                    className="btn-small btn-delete"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="presentation-controls">
          <button 
            onClick={onStartPresentation}
            className="btn-presentation"
            disabled={texts.length === 0}
          >
            Iniciar Apresentação
          </button>
        </div>
      </section>

      <footer className="footer">
        <button className="btn-secondary history-btn">Histórico</button>
      </footer>
    </main>
  )
}

Dashboard.propTypes = {
  texts: PropTypes.array.isRequired,
  onAddText: PropTypes.func.isRequired,
  onEditText: PropTypes.func.isRequired,
  onDeleteText: PropTypes.func.isRequired,
  onStartPresentation: PropTypes.func.isRequired,
}

export default Dashboard