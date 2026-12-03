
import './ProductoDetalle.css'

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getProductById } from '../services/productsService'

import Navbar from '../components/Navbar'

function adaptarProducto(producto) {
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
    descripcion: producto.description || producto.descripcion || 'Un producto especial de Make Prints.',
    imagen,
  }
}

function ProductoDetalle() {
  const { id } = useParams()
  const { agregarAlCarrito } = useCart()

  const [producto, setProducto] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function cargarProducto() {
      try {
        setLoading(true)
        setError(null)

        const data = await getProductById(id)

        if (!data) {
          setError('No encontramos este producto.')
          return
        }

        setProducto(adaptarProducto(data))
      } catch (error) {
        console.error('Error al cargar el producto:', error)
        setError('No se pudo cargar el producto.')
      } finally {
        setLoading(false)
      }
    }

    cargarProducto()
  }, [id])

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="detalle-mensaje">Cargando producto...</div>
            </>
        )
    }

    if (error) {
        return (
            <>
             <Navbar />
             <div className="detalle-mensaje">
                <p>{error}</p>
                <Link to="/">Volver a la tienda</Link>
             </div>
        </>
    )
    }

 return (
  <>
    <Navbar />

    <main className="detalle-container">
      <Link to="/" className="detalle-volver">
        ← Volver a la tienda
      </Link>

      <section className="detalle-producto">
        <div className="detalle-imagen">
          {producto.imagen ? (
            <img src={producto.imagen} alt={producto.nombre} />
          ) : (
            <span>🎨</span>
          )}
        </div>

        <div className="detalle-info">
          <span className="detalle-categoria">
            {producto.categoria}
          </span>

          <h1>{producto.nombre}</h1>

          <p className="detalle-descripcion">
            {producto.descripcion}
          </p>

          <strong className="detalle-precio">
            ${producto.precio.toLocaleString('es-AR')}
          </strong>

          <button
            className="detalle-agregar"
            onClick={() => agregarAlCarrito(producto)}
          >
            AGREGAR AL CARRITO +
          </button>
        </div>
      </section>
    </main>
    </>
  )
}

export default ProductoDetalle
