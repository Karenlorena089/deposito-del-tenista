import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import styles from './ItemDetail.module.css'

function ItemDetail() {
  const { id }                      = useParams()
  const [producto, setProducto]     = useState(null)
  const [cargando, setCargando]     = useState(true)
  const [cantidad, setCantidad]     = useState(1)
  const { addToCart }               = useCart()

  useEffect(() => {
    fetch('/data/productos.json')
      .then(res => res.json())
      .then(datos => {
        const encontrado = datos.find(p => p.id === parseInt(id))
        setProducto(encontrado || null)
      })
      .catch(err => console.error('Error al cargar producto:', err))
      .finally(() => setCargando(false))
  }, [id])

  const incrementar = () => setCantidad(prev => prev + 1)
  const decrementar = () => setCantidad(prev => (prev > 1 ? prev - 1 : 1))

  const handleAgregarAlCarrito = () => {
    addToCart(producto, cantidad)
    alert(`¡Agregaste ${cantidad} unidad(es) de ${producto.nombre} al carrito!`)
  }

  if (cargando)  return <p className={styles.mensaje}>Cargando producto...</p>
  if (!producto) return <p className={styles.mensaje}>Producto no encontrado.</p>

  return (
    <section className={styles.section}>
      <Link to="/productos" className={styles.volver}>← Volver a productos</Link>

      <div className={styles.contenido}>
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className={styles.imagen}
        />

        <div className={styles.info}>
          <p className={styles.categoria}>{producto.categoria.toUpperCase()}</p>
          <h2 className={styles.nombre}>{producto.nombre}</h2>
          <p className={styles.descripcion}>{producto.descripcion}</p>
          <p className={styles.precio}>${producto.precio.toLocaleString('es-AR')} ARS</p>

          <div className={styles.cantidadRow}>
            <button className={styles.btnCantidad} onClick={decrementar}>-</button>
            <span className={styles.cantidadNum}>{cantidad}</span>
            <button className={styles.btnCantidad} onClick={incrementar}>+</button>
          </div>

          <button className={styles.btnAgregar} onClick={handleAgregarAlCarrito}>
            Agregar al carrito
          </button>
        </div>
      </div>
    </section>
  )
}

export default ItemDetail
