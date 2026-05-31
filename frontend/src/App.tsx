import EstudianteForm from './components/EstudianteForm'

function App() {
  return (
    <>
      <header className="epn-header">
        <h1>Escuela Politécnica Nacional</h1>
        <div className="subtitle">Sistema de Gestión de Estudiantes</div>
      </header>
      <main className="container">
        <EstudianteForm />
      </main>
    </>
  )
}

export default App
