
import './App.css'

import { Routes, Route, Link } from 'react-router-dom'

import Carrito from './pages/Carrito'
import ProductoDetalle from './pages/ProductoDetalle'
import Admin from './pages/Admin'
import Login from './pages/Login'

import ProtectedRoute from './components/ProtectedRoute'
import ItemListContainer from './components/ItemListContainer'

import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'
import logoMakePrints from './assets/logo-makeprints.jpg'

function Inicio() {
  return (
    <div className="app">
      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="eyebrow">
              IMPRESIÓN 3D · FIGURAS · PROPS
            </span>

            <h1>
              TU ANIME.
              <br />
              TU COLECCIÓN.
              <br />
              <span>MAKE IT REAL.</span>
            </h1>

            <p>
              Llevá tus personajes favoritos a la realidad.
              Descubrí figuras, réplicas y accesorios
              inspirados en el mundo del anime.
            </p>

            <a href="#productos" className="primary-button">
              EXPLORAR PRODUCTOS →
            </a>
          </div>

<div className="hero-art">
    <div className="hero-circle"></div>

    <img
        src={logoMakePrints}
        alt="Make Prints"
        className="hero-logo"
      />

        <span className="hero-caption">
          MADE WITH PASSION
        </span>
        </div>

          <div className="hero-number">01 / MAKE PRINTS</div>
        </section>

        <section className="categories" id="categorias">
          <div>
            <span className="section-tag">EXPLORÁ LA TIENDA</span>
            <h2>¿QUÉ ESTÁS BUSCANDO?</h2>
          </div>

          <div className="category-list">
            <a href="#productos">FIGURAS ↗</a>
            <a href="#productos">PROPS DE ANIME ↗</a>
            <a href="#productos">PERSONALIZADOS ↗</a>
          </div>
        </section>

        <ItemListContainer />

        <section className="banner">
          <span>MAKE PRINTS · IMPRESIÓN 3D</span>
          <h2>COLECCIONÁ LO QUE AMÁS.</h2>
          <p>Tu pasión merece un lugar en tu colección.</p>
        </section>
      </main>

      <footer>
        <Link to="/" className="logo">
          MAKE<span>PRINTS.</span>
        </Link>
        <p>Figuras y props hechos para fans.</p>
        <span>© 2026 Make Prints</span>
      </footer>
    </div>
  )
}

function App() {
  return (
    <Routes>
      {/* Páginas públicas */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Panel administrativo */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route
          index
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  )
}

export default App
