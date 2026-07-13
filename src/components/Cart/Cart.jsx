import React from 'react'
import { Link } from 'react-router-dom'
import { Container, Button } from 'react-bootstrap'
import { Helmet } from 'react-helmet-async'
import { FaTrash } from 'react-icons/fa'
import { useCart } from '../../context/CartContext'
import styles from './Cart.module.css'

function Cart() {
  const { cart, modifyQuantity, removeFromCart, clearCart, getCartTotal } = useCart()

  return (
    <Container className={styles.section}>
      <Helmet>
        <title>Depósito del Tenista | Carrito</title>
      </Helmet>

      <h2 className={styles.titulo}>Mi Carrito</h2>

      {cart.length === 0 ? (
        <div id="carrito-container" className={styles.contenedor}>
          <p className={styles.carritoVacio}>El carrito está vacío</p>
          <Button as={Link} to="/productos" variant="dark">
            Ver productos
          </Button>
        </div>
      ) : (
        <div id="carrito-container" className={styles.contenedor}>
          <div id="carrito-items" className={styles.items}>
            {cart.map((item) => (
              <div key={item.id} className={styles.item}>
                <img src={item.imagen} alt={item.nombre} className={styles.itemImg} />

                <div className={styles.itemInfo}>
                  <p><strong>{item.nombre}</strong></p>
                  <p className={styles.itemPrecio}>
                    ${item.precio.toLocaleString('es-AR')} x {item.quantity}
                  </p>
                </div>

                <div className={styles.itemAcciones}>
                  <Button variant="outline-dark" size="sm" onClick={() => modifyQuantity(item.id, -1)}>-</Button>
                  <span className="mx-2">{item.quantity}</span>
                  <Button variant="outline-dark" size="sm" onClick={() => modifyQuantity(item.id, 1)}>+</Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    className="ms-2"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Eliminar ${item.nombre} del carrito`}
                  >
                    <FaTrash />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div id="carrito-total" className={styles.total}>
            <p>
              <strong>Total: ${getCartTotal().toLocaleString('es-AR')}</strong>
            </p>
            <Button id="btn-vaciar-carrito" variant="dark" onClick={clearCart}>
              Vaciar carrito
            </Button>
          </div>
        </div>
      )}
    </Container>
  )
}

export default Cart
