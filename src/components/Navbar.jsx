
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import logoMakePrints from '../assets/logo-makeprints.jpg'

function Navbar() {
  const { cantidadTotal } = useCart()

  return (
    <header className="navbar">
      <Link to="/" className="logo">
          <img
        src={logoMakePrints}
        alt="Logo Make Prints"
        className="navbar-logo"
        />
        MAKE<span>PRINTS.</span>
      </Link> 

    <nav>
        <Link to="/">Inicio</Link>
        <Link to="/#productos">Productos</Link>
        <Link to="/#categorias">Categorías</Link>
    </nav>

      <div className="navbar-actions">
        <Link to="/login" className="login-button">
          INICIAR SESIÓN
        </Link>

        <Link to="/carrito" className="cart-button">
          🛒 Carrito ({cantidadTotal})
        </Link>
      </div>
    </header>
  )
}

export default Navbar
