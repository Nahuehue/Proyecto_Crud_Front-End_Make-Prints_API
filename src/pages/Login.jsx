
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Login.css'
import Navbar from '../components/Navbar'

function Login() {
  const { iniciarSesion, cerrarSesion } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  async function manejarEnvio(e) {
    e.preventDefault()
    setError('')
    setCargando(true)

    try {
        await iniciarSesion(email, password)

        if (email === 'admin@admin.com') { 
          navigate('/admin')
        } else {
            await cerrarSesion()
            setError('Esta cuenta no tiene acceso al panel.')
    }
    } catch (error) {
      console.error(error)
      setError('Correo o contraseña incorrectos.')
    } finally {
      setCargando(false)
    }
  }

  return (
  <>
    <Navbar />

    <main className="login-container">
      <Link to="/" className="login-volver">
        ← Volver a la tienda
      </Link>

      <form className="login-form" onSubmit={manejarEnvio}>
        <span>MAKE PRINTS · ADMINISTRACIÓN</span>
        <h1>INICIAR SESIÓN<span>.</span></h1>

        <label>
          Correo electrónico
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && <p className="login-error">{error}</p>}

        <button type="submit" disabled={cargando}>
          {cargando ? 'INGRESANDO...' : 'INGRESAR'}
        </button>
      </form>
    </main>
    </>
  )
}

export default Login
