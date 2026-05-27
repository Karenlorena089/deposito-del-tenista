import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import styles from './Cart.module.css'

function Cart() {
  const { cart, modifyQuantity, removeFromCart, clearCart, getCartTotal } = useCart()

  if (cart.length === 0) {
    return (
      <section className={styles.section}>
        <h2 className={styles.titulo}>Mi Carrito</h2>
        <div id="carrito-container" className={styles.contenedor}>
          <p className={styles.carritoVacio}>El carrito está vacío</p>
          <Link to="/productos" className={styles.btnSeguir}>
            Ver productos
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.titulo}>Mi Carrito</h2>
      <div id="carrito-container" className={styles.contenedor}>

        <div id="carrito-items" className={styles.items}>
          {cart.map(item => (
            <div key={item.id} className={styles.item}>
              <img src={item.imagen} alt={item.nombre} className={styles.itemImg} />

              <div className={styles.itemInfo}>
                <p><strong>{item.nombre}</strong></p>
                <p className={styles.itemPrecio}>
                  ${item.precio.toLocaleString('es-AR')} x {item.quantity}
                </p>
              </div>

              <div className={styles.itemAcciones}>
                <button
                  className={styles.btnPeq}
                  onClick={() => modifyQuantity(item.id, -1)}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  className={styles.btnPeq}
                  onClick={() => modifyQuantity(item.id, 1)}
                >
                  +
                </button>
                <button
                  className={styles.btnEliminar}
                  onClick={() => removeFromCart(item.id)}
                >
                  🗑
                </button>
              </div>
            </div>
          ))}
        </div>

        <div id="carrito-total" className={styles.total}>
          <p>
            <strong>Total: ${getCartTotal().toLocaleString('es-AR')}</strong>
          </p>
          <button
            id="btn-vaciar-carrito"
            className={styles.btnVaciar}
            onClick={clearCart}
          >
            Vaciar carrito
          </button>
        </div>

      </div>
    </section>
  )
}

export default Cart
