
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

import {
  createProduct,
  updateProduct,
  deleteProduct,
  subscribeToProducts
} from '../services/productsService'

import './Admin.css'

function Admin() {
  const { cerrarSesion } = useAuth()
  const navigate = useNavigate()

  const [productos, setProductos] = useState([])
  const [formulario, setFormulario] = useState({
    title: '',
    category: '',
    price: '',
    description: '',
    image: '',
  })

  const [productoEditando, setProductoEditando] = useState(null)
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  // Escuchar productos en tiempo real
  useEffect(() => {
    const unsubscribe = subscribeToProducts(
      (data) => setProductos(data),
      (error) => {
        console.error('Error al cargar productos:', error)
        setError('No se pudieron cargar los productos.')
      }
    )

    return () => unsubscribe()
  }, [])

  async function manejarCerrarSesion() {
    try {
      await cerrarSesion()
      navigate('/login')
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    }
  }

  function manejarCambio(e) {
    const { name, value } = e.target

    setFormulario((actual) => ({
      ...actual,
      [name]: value,
    }))
  }

  function limpiarFormulario() {
    setFormulario({
      title: '',
      category: '',
      price: '',
      description: '',
      image: '',
    })

    setProductoEditando(null)
  }

  function editarProducto(producto) {
    setProductoEditando(producto.id)

    setFormulario({
      title: producto.title || '',
      category: producto.category || '',
      price: producto.price ?? '',
      description: producto.description || '',
      image: producto.image || '',
    })

    setMensaje('')
    setError('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  async function manejarEnvio(e) {
    e.preventDefault()

    setMensaje('')
    setError('')

    if (
      !formulario.title.trim() ||
      !formulario.category.trim() ||
      !formulario.price ||
      !formulario.description.trim()
    ) {
      setError('Completá todos los campos obligatorios.')
      return
    }

    if (Number(formulario.price) <= 0) {
      setError('El precio debe ser mayor a cero.')
      return
    }

    const producto = {
      title: formulario.title.trim(),
      category: formulario.category.trim(),
      price: Number(formulario.price),
      description: formulario.description.trim(),
      image: formulario.image.trim(),
    }

    try {
      setGuardando(true)

      if (productoEditando) {
        await updateProduct(productoEditando, producto)
        setMensaje('¡Producto actualizado correctamente!')
      } else {
        await createProduct(producto)
        setMensaje('¡Producto creado correctamente!')
      }

      limpiarFormulario()
    } catch (error) {
      console.error('Error al guardar el producto:', error)
      setError('No se pudo guardar el producto. Revisá los permisos de Firebase.')
    } finally {
      setGuardando(false)
    }
  }

  async function manejarEliminar(id) {
    const confirmar = window.confirm(
      '¿Estás seguro de que querés eliminar este producto?'
    )

    if (!confirmar) return

    setMensaje('')
    setError('')

    try {
      await deleteProduct(id)

      if (productoEditando === id) {
        limpiarFormulario()
      }

      setMensaje('Producto eliminado correctamente.')
    } catch (error) {
      console.error('Error al eliminar el producto:', error)
      setError('No se pudo eliminar el producto.')
    }
  }

  return (
    <main className="admin-container">
      <Link to="/" className="admin-volver">
        ← Volver a la tienda
      </Link>

      <button
        type="button"
        className="admin-logout"
        onClick={manejarCerrarSesion}
      >
        CERRAR SESIÓN
      </button>

      <div className="admin-heading">
        <span>MAKE PRINTS · ADMINISTRACIÓN</span>
        <h1>
          {productoEditando ? 'EDITAR PRODUCTO' : 'AGREGAR PRODUCTO'}
          <span>.</span>
        </h1>
        <p>
          {productoEditando
            ? 'Modificá los datos del producto seleccionado.'
            : 'Cargá un nuevo producto al catálogo de la tienda.'}
        </p>
      </div>

      <form className="admin-form" onSubmit={manejarEnvio}>
        <label>
          Nombre del producto *
          <input
            type="text"
            name="title"
            value={formulario.title}
            onChange={manejarCambio}
            placeholder="Ej: Figura de Luffy Gear 5"
            required
          />
        </label>

        <label>
          Categoría *
          <input
            type="text"
            name="category"
            value={formulario.category}
            onChange={manejarCambio}
            placeholder="Ej: Figuras Anime"
            required
          />
        </label>

        <label>
          Precio *
          <input
            type="number"
            name="price"
            value={formulario.price}
            onChange={manejarCambio}
            placeholder="Ej: 18500"
            min="1"
            required
          />
        </label>

        <label>
          Descripción *
          <textarea
            name="description"
            value={formulario.description}
            onChange={manejarCambio}
            placeholder="Describí el producto..."
            rows="5"
            required
          />
        </label>

        <label>
          URL de imagen (opcional)
          <input
            type="url"
            name="image"
            value={formulario.image}
            onChange={manejarCambio}
            placeholder="https://..."
          />
        </label>

        {mensaje && <p className="admin-exito">{mensaje}</p>}
        {error && <p className="admin-error">{error}</p>}

        <button type="submit" disabled={guardando}>
          {guardando
            ? 'GUARDANDO...'
            : productoEditando
              ? 'GUARDAR CAMBIOS'
              : 'CREAR PRODUCTO +'}
        </button>

        {productoEditando && (
          <button
            type="button"
            className="admin-cancelar"
            onClick={limpiarFormulario}
          >
            CANCELAR EDICIÓN
          </button>
        )}
      </form>

      <section className="admin-lista">
        <div className="admin-lista-heading">
          <div>
            <span>INVENTARIO</span>
            <h2>PRODUCTOS CARGADOS<span>.</span></h2>
          </div>

          <strong>{productos.length} productos</strong>
        </div>

        {productos.length === 0 ? (
          <p className="admin-sin-productos">
            Todavía no hay productos cargados.
          </p>
        ) : (
          <div className="admin-productos">
            {productos.map((producto) => (
              <article className="admin-producto" key={producto.id}>
                <div className="admin-producto-info">
                  <span>{producto.category || 'General'}</span>
                  <h3>{producto.title || 'Producto sin nombre'}</h3>
                  <strong>
                    ${Number(producto.price || 0).toLocaleString('es-AR')}
                  </strong>
                </div>

                <div className="admin-producto-acciones">
                  <button
                    type="button"
                    className="admin-editar"
                    onClick={() => editarProducto(producto)}
                  >
                    EDITAR
                  </button>

                  <button
                    type="button"
                    className="admin-eliminar"
                    onClick={() => manejarEliminar(producto.id)}
                  >
                    ELIMINAR
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Admin
