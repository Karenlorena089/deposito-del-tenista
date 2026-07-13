import React from 'react'
import { Navigate } from 'react-router-dom'
import { Spinner } from 'react-bootstrap'
import { useAuth } from '../../context/AuthContext'

// rolesPermitidos: array opcional, ej. ['admin']. Si no se pasa, alcanza con estar logueado.
function ProtectedRoute({ children, rolesPermitidos }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </Spinner>
      </div>
    )
  }

  if (!user || (rolesPermitidos && !rolesPermitidos.includes(user.rol))) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
