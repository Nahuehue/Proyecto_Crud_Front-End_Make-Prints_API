
import './App.css'

import { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'

import { useCart } from './context/CartContext'
import Carrito from './pages/Carrito'
import { subscribeToProducts } from './services/productsService'

import ProductoDetalle from './pages/ProductoDetalle'

import Admin from './pages/Admin'

import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'


// Adapta los nombres de Firestore a los que usa nuestro carrito
const adaptarProducto = (producto) => {
  let imagen = producto.image || producto.imagen || ''

  // Corrige URLs que fueron guardadas con formato Markdown
  const imagenMarkdown = imagen.match(/^\[(.*?)\]\((.*?)\)$/)
  if (imagenMarkdown) {
    imagen = imagenMarkdown[2]
  }

  return {
    ...producto,
    nombre: producto.title || producto.name || producto.nombre || 'Producto sin nombre',
    categoria: producto.category || producto.categoria || 'General',
    precio: Number(producto.price ?? producto.precio ?? 0),
    imagen,
  }
}

function Inicio() {
  const { agregarAlCarrito, cantidadTotal } = useCart()

  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Escuchar los productos de Firestore en tiempo real
  useEffect(() => {
    const unsubscribe = subscribeToProducts(
      (data) => {
        setProductos(data.map(adaptarProducto))
        setLoading(false)
        setError(null)
      },
      (error) => {
        console.error('Error al escuchar productos:', error)
        setError('No se pudieron cargar los productos.')
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  return (
    <div className="app">
      <header className="navbar">
        <Link to="/" className="logo">
          MAKE<span>PRINTS.</span>
        </Link>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#productos">Productos</a>
          <a href="#categorias">Categorías</a>
        </nav>

        <Link to="/carrito" className="cart-button">
          🛒 Carrito ({cantidadTotal})
        </Link>
      </header>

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
            <span className="hero-emoji">⚔️</span>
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

        <section className="products-section" id="productos">
          <div className="section-heading">
            <div>
              <span className="section-tag">NUESTROS PRODUCTOS</span>
              <h2>DESTACADOS<span>.</span></h2>
            </div>
            <p>Encontrá tu próxima pieza favorita.</p>
          </div>

          {loading ? (
            <p>Cargando productos...</p>
          ) : error ? (
            <p>{error}</p>
          ) : productos.length === 0 ? (
            <p>Por ahora no hay productos disponibles.</p>
          ) : (
            <div className="product-grid">
              {productos.map((producto, index) => (
                <article className="product-card" key={producto.id}>
                  <div className={`product-image product-${index + 1}`}>
                    {index === 0 && (
                      <span className="product-tag">DESTACADO</span>
                    )}

                    {producto.imagen ? (
                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    ) : (
                      <span className="product-emoji">🎨</span>
                    )}
                  </div>

                  <div className="product-info">
                    <span className="product-category">
                      {producto.categoria}
                    </span>

                  <Link
                    to={`/producto/${producto.id}`}
                    className="product-title-link"
                  >
                  <h3>{producto.nombre}</h3>
                  </Link>

                    <div className="product-bottom">
                      <strong>
                        ${producto.precio.toLocaleString('es-AR')}
                      </strong>

                      <button
                        onClick={() => agregarAlCarrito(producto)}
                        aria-label={`Agregar ${producto.nombre} al carrito`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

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
      <Route path="/" element={<Inicio />} />
      <Route path="/carrito" element={<Carrito />} />
      <Route path="/producto/:id" element={<ProductoDetalle />} />

      <Route path="/login" element={<Login />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
