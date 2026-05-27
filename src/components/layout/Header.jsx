import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import styles from './Header.module.css'

function Header() {
  const { getCartQuantity } = useCart()
  const totalItems = getCartQuantity()

  return (
    <header className={styles.header}>
      <div className={styles.logoRow}>
        <Link to="/">
          <img
            src="/imagenes/logo.jpg"
            alt="Logo Depósito del Tenista"
            className={styles.logo}
          />
        </Link>
        <h1 className={styles.titulo}>DEPOSITO DEL TENISTA</h1>
      </div>

      <nav>
        <ul className={styles.navList}>
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/productos"
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              Productos
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/carrito"
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              🛒 Carrito ({totalItems})
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
