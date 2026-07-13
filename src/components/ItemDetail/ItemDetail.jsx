import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Container, Row, Col, Button, Spinner, Alert } from 'react-bootstrap'
import { Helmet } from 'react-helmet-async'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { useCart } from '../../context/CartContext'
import styles from './ItemDetail.module.css'

function ItemDetail() {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [cantidad, setCantidad] = useState(1)
  const { addToCart } = useCart()

  useEffect(() => {
    const obtenerProducto = async () => {
      setCargando(true)
      setError(null)
      try {
        const docRef = doc(db, 'productos', id)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
          setProducto({ ...docSnap.data(), id: docSnap.id })
        } else {
          setProducto(null)
        }
      } catch (err) {
        console.error('Error al cargar producto:', err)
        setError('No se pudo cargar el producto.')
      } finally {
        setCargando(false)
      }
    }
    obtenerProducto()
  }, [id])

  const incrementar = () => setCantidad((prev) => prev + 1)
  const decrementar = () => setCantidad((prev) => (prev > 1 ? prev - 1 : 1))

  const handleAgregarAlCarrito = () => {
    addToCart(producto, cantidad)
  }

  if (cargando) {
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </Spinner>
      </div>
    )
  }

  if (error) return <Container className="my-5"><Alert variant="danger">{error}</Alert></Container>
  if (!producto) return <Container className="my-5"><Alert variant="warning">Producto no encontrado.</Alert></Container>

  return (
    <Container className={`${styles.section} my-4`}>
      <Helmet>
        <title>Depósito del Tenista | {producto.nombre}</title>
        <meta name="description" content={`Detalles y precio de ${producto.nombre}.`} />
      </Helmet>

      <Link to="/productos" className={styles.volver}>← Volver a productos</Link>

      <Row className="mt-3">
        <Col md={6}>
          <img src={producto.imagen} alt={producto.nombre} className="img-fluid rounded" />
        </Col>
        <Col md={6}>
          <p className="text-muted text-uppercase mb-1">{producto.categoria}</p>
          <h2>{producto.nombre}</h2>
          <p>{producto.descripcion}</p>
          <p className="fs-4 fw-bold">${producto.precio?.toLocaleString('es-AR')} ARS</p>
          <p className="text-muted">Stock disponible: {producto.stock ?? '—'}</p>

          <div className="d-flex align-items-center gap-3 mb-3">
            <Button variant="outline-dark" onClick={decrementar}>-</Button>
            <span className="fs-5">{cantidad}</span>
            <Button variant="outline-dark" onClick={incrementar}>+</Button>
          </div>

          <Button variant="dark" onClick={handleAgregarAlCarrito}>
            Agregar al carrito
          </Button>
        </Col>
      </Row>
    </Container>
  )
}

export default ItemDetail
