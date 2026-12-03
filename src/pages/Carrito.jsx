
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import '../App.css'

function Carrito() {
  const {
    carrito,
    quitarDelCarrito,
    cambiarCantidad,
    vaciarCarrito,
    precioTotal,
  } = useCart()

  return (
    <div className="cart-page">
      <header className="cart-header">
        <Link to="/" className="logo">
          MAKE<span>PRINTS.</span>
        </Link>

        <Link to="/" className="back-link">
          ← Seguir comprando
        </Link>
      </header>

      <main className="cart-content">
        <span className="section-tag">TU SELECCIÓN</span>
        <h1>MI CARRITO<span>.</span></h1>

        {carrito.length === 0 ? (
          <div className="empty-cart">
            <span>🛒</span>
            <h2>Tu carrito está vacío</h2>
            <p>¡Todavía hay muchas cosas para descubrir!</p>
            <Link to="/" className="primary-button">
              EXPLORAR PRODUCTOS →
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {carrito.map((producto) => (
                <article className="cart-item" key={producto.id}>
              <div className="cart-product-image">
                {producto.imagen ? (
                    <img src={producto.imagen} alt={producto.nombre} />
                ) : (
                    producto.emoji || '📦'
                )}
            </div>

                  <div className="cart-product-info">
                    <span>{producto.categoria}</span>
                    <h3>{producto.nombre}</h3>
                    <strong>
                      ${(Number(producto.precio ?? producto.price ?? 0)).toLocaleString('es-AR')}
                    </strong>
                  </div>

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        cambiarCantidad(
                          producto.id,
                          producto.cantidad - 1
                        )
                      }
                    >
                      −
                    </button>

                    <span>{producto.cantidad}</span>

                    <button
                      onClick={() =>
                        cambiarCantidad(
                          producto.id,
                          producto.cantidad + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => quitarDelCarrito(producto.id)}
                  >
                    Eliminar
                  </button>
                </article>
              ))}
            </div>

            <div className="cart-summary">
              <button className="clear-cart" onClick={vaciarCarrito}>
                Vaciar carrito
              </button>

              <div>
                <span>Total de la compra</span>
                <h2>${precioTotal.toLocaleString('es-AR')}</h2>
                <p>Importes expresados en pesos argentinos</p>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default Carrito
