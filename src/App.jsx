import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from 'react'
import './App.css'
import Home from './Components/Home'
import Menu from './Components/Menu'
import Dashboard from './Admin/dashboard'
import About from './Pages/About'
import Contact from './Pages/Contact'




function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Routes>
        {/* Homepage */}

        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact  />} />









        {/* Add more pages later like */}

      </Routes>
    </Router>
  )
}

export default App
