import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './styles.css'
import Products from './pages/Products'
import Dashboard from './pages/Dashboard'
import Imports from './pages/Imports'

function App(){
  return (
    <BrowserRouter>
      <div className="app">
        <aside className="sidebar">
          <h2>FashionTrend CRM</h2>
          <nav>
            <Link to="/">Dashboard</Link>
            <Link to="/products">Products</Link>
            <Link to="/imports">Imports</Link>
          </nav>
        </aside>
        <main className="main">
          <Routes>
            <Route path="/" element={<Dashboard/>} />
            <Route path="/products" element={<Products/>} />
            <Route path="/imports" element={<Imports/>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
