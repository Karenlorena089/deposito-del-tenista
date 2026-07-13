import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container, Form, Button, Alert, Spinner } from 'react-bootstrap'
import { Helmet } from 'react-helmet-async'
import { useAuth } from '../../context/AuthContext'

function Registro() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [cargando, setCargando] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setCargando(true)
    try {
      await signup(email, password)
      navigate('/')
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        const quiereLoguearse = window.confirm(
          'Este correo ya está registrado. ¿Querés ir a iniciar sesión?'
        )
        if (quiereLoguearse) navigate('/login')
      } else if (err.code === 'auth/weak-password') {
        setError('La contraseña debe tener al menos 6 caracteres.')
      } else {
        setError('Ocurrió un error al registrarte. Verificá los datos e intentá de nuevo.')
        console.error('Error en registro:', err)
      }
    } finally {
      setCargando(false)
    }
  }

  return (
    <Container className="my-5" style={{ maxWidth: '420px' }}>
      <Helmet>
        <title>Depósito del Tenista | Crear cuenta</title>
      </Helmet>
      <h2 className="mb-4">Crear una cuenta</h2>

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
            minLength={6}
            placeholder="Mínimo 6 caracteres"
          />
        </Form.Group>

        <Button type="submit" variant="dark" className="w-100" disabled={cargando}>
          {cargando ? <Spinner as="span" animation="border" size="sm" /> : 'Registrarse'}
        </Button>
      </Form>

      <p className="mt-3 text-center">
        ¿Ya tenés una cuenta? <Link to="/login">Iniciá sesión aquí</Link>
      </p>
    </Container>
  )
}

export default Registro
