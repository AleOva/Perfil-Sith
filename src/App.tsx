import './App.css'
import Sith from './Sith.jpg'

function App() {
  return (
    <div className="App">
      <div className="sith-content">
        <h1>Perfil Sith</h1>
        <p>Usuario Sith: Alejandra Ovalle</p>
        <p>CIF: 2239401860901</p>
        <p>Hola mundo, la fuerza esté con ustedes</p>
        <div className="image-container">
          <img src={Sith} alt="Sith Image" className="sith-image" />
        </div>
      </div>
      <img src={Sith} alt="Sith Background" style={{ display: 'none' }} /> {/* Uso oculto para evitar error */}
    </div>
  )
}

export default App