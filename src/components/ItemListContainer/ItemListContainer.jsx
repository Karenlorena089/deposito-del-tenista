import React, { useState, useEffect } from 'react'
import Item from '../Item/Item'
import styles from './ItemListContainer.module.css'

function ItemListContainer() {
  const [productos, setProductos]   = useState([])
  const [cargando, setCargando]     = useState(true)
  const [error, setError]           = useState(null)

  useEffect(() => {
    fetch('/data/productos.json')
      .then(respuesta => {
        if (!respuesta.ok) {
          throw new Error('No se pudo cargar los productos')
        }
        return respuesta.json()
      })
      .then(datos => {
        setProductos(datos)
      })
      .catch(err => {
        setError(err.message)
      })
      .finally(() => {
        setCargando(false)
      })
  }, [])

  if (cargando) return <p className={styles.mensaje}>Cargando productos...</p>
  if (error)    return <p className={styles.mensaje}>Error: {error}</p>

  return (
    <section id="Productos" className={styles.section}>
      <h2 className={styles.titulo}>Productos</h2>
      <div className={styles.grid}>
        {productos.map(producto => (
          <Item key={producto.id} {...producto} />
        ))}
      </div>
    </section>
  )
}

export default ItemListContainer
