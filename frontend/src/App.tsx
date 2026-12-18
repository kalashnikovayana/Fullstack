import { Route, Routes } from 'react-router'
import './App.css'
import Main from './pages/Main/Main'
import Header from './components/Header/Header'

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Main />} />
        </Routes>
      </main>
    </>
  )
}

export default App
