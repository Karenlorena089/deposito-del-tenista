import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import styles from './Item.module.css'

function Item({ id, nombre, descripcion, precio, imagen, categoria }) {
  const { addToCart } = useCart()

  const handleComprar = () => {
    addToCart({ id, nombre, descripcion, precio, imagen, categoria }, 1)
    alert(`¡${nombre} agregado al carrito!`)
  }

  return (
    <article className={styles.producto}>
      <Link to={`/producto/${id}`}>
        <img src={imagen} alt={nombre} className={styles.imagen} />
      </Link>
      <h3 className={styles.nombre}>{nombre}</h3>
      <p className={styles.descripcion}>{descripcion}</p>
      <p className={styles.precio}>${precio.toLocaleString('es-AR')} ARS</p>
      <div className={styles.botones}>
        <button className={styles.btnComprar} onClick={handleComprar}>
          Comprar
        </button>
        <Link to={`/producto/${id}`} className={styles.btnDetalle}>
          Ver detalle
        </Link>
      </div>
    </article>
  )
}

export default Item
