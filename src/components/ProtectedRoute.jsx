
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children }) {
  const { usuario, cargando } = useAuth()

  if (cargando) {
    return <p>Cargando sesión...</p>
  }

  if (!usuario || usuario.email !== 'admin@admin.com') {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
