import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container, Form, Button, Alert, Spinner } from 'react-bootstrap'
import { Helmet } from 'react-helmet-async'
import { useAuth } from '../../context/AuthContext'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [cargando, setCargando] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setCargando(true)
    try {
      await login(email, password)
      navigate('/')
    } catch (err) {
      console.error('Error en login:', err)
      setError('Correo o contraseña incorrectos. Intentá de nuevo.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <Container className="my-5" style={{ maxWidth: '420px' }}>
      <Helmet>
        <title>Depósito del Tenista | Iniciar sesión</title>
      </Helmet>
      <h2 className="mb-4">Iniciar sesión</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Correo electrónico</Form.Label>
          <Form.Control
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Form.Group>

        <Button type="submit" variant="dark" className="w-100" disabled={cargando}>
          {cargando ? <Spinner as="span" animation="border" size="sm" /> : 'Ingresar'}
        </Button>
      </Form>

      <p className="mt-3 text-center">
        ¿No tenés una cuenta? <Link to="/registro">Registrate aquí</Link>
      </p>
    </Container>
  )
}

export default Login
