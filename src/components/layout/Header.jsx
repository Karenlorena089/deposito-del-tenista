import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Navbar, Nav, Container, Button } from 'react-bootstrap'
import { FaShoppingCart, FaUserShield } from 'react-icons/fa'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import styles from './Header.module.css'

function Header() {
  const { getCartQuantity } = useCart()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const totalItems = getCartQuantity()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <Navbar expand="lg" className={styles.header} sticky="top">
      <Container fluid>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <img
            src="/imagenes/logo.jpg"
            alt="Logo Depósito del Tenista"
            className={styles.logo}
          />
          <span className={styles.titulo}>DEPOSITO DEL TENISTA</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            <Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link>
            <Nav.Link as={NavLink} to="/productos">Productos</Nav.Link>
            <Nav.Link as={NavLink} to="/carrito">
              <FaShoppingCart aria-hidden="true" /> Carrito ({totalItems})
            </Nav.Link>

            {user?.rol === 'admin' && (
              <Nav.Link as={NavLink} to="/gestion">
                <FaUserShield aria-hidden="true" /> Gestión
              </Nav.Link>
            )}

            {user ? (
              <>
                <span className="text-white-50 small d-none d-lg-inline">¡Hola, {user.email}!</span>
                <Button variant="outline-light" size="sm" onClick={handleLogout}>
                  Cerrar sesión
                </Button>
              </>
            ) : (
              <Nav.Link as={NavLink} to="/login">Iniciar sesión</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header
