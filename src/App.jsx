
import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/navbar.jsx'
import Footer from './components/footer.jsx'

import Home from './pages/Home.jsx'
import Allservice from './pages/Allservice.jsx'

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Allservice />} />
        </Routes>

        <Footer />

      </div>
    </BrowserRouter>
  )
}

export default App

