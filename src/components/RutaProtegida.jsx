import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'

const RutaProtegida = ({ children, rolesPermitidos }) => {
  const { user, loading } = useAuth()

  if (loading) 
    return <div>Cargando...</div>

  if (!user || (rolesPermitidos && !rolesPermitidos.includes(user.rol))) 
    return <Navigate to="/login" />

  return <>{children}</>
}

export default RutaProtegida