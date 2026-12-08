import './App.css'
import { StudentValidation } from './Components/StudentValidation'

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Portal</h1>
        <p>Please verify your details below</p>
      </header>

      <main className="app-main">
        <StudentValidation />
      </main>
    </div>
  )
}

export default App
