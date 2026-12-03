
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { subscribeToProducts } from '../services/productsService'

// Adapta los nombres de Firestore a los que usa nuestro carrito
const adaptarProducto = (producto) => {
  let imagen = producto.image || producto.imagen || ''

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

function ItemListContainer() {
  const { agregarAlCarrito } = useCart()

  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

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
                      objectFit: 'contain',
                      transform: 'scale(1.25)',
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
  )
}

export default ItemListContainer
