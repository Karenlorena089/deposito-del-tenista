import React, { useState, useEffect } from 'react'
import { Container, Row, Col, Spinner, Alert, Form, InputGroup, Button } from 'react-bootstrap'
import { Helmet } from 'react-helmet-async'
import { FaSearch } from 'react-icons/fa'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../firebase/config'
import Item from '../Item/Item'
import styles from './ItemListContainer.module.css'

const PRODUCTOS_POR_PAGINA = 6

function ItemListContainer() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [paginaActual, setPaginaActual] = useState(1)

  useEffect(() => {
    const obtenerProductos = async () => {
      setCargando(true)
      setError(null)
      try {
        const productosRef = collection(db, 'productos')
        const resp = await getDocs(productosRef)
        setProductos(resp.docs.map((d) => ({ ...d.data(), id: d.id })))
      } catch (err) {
        console.error('Error al obtener productos:', err)
        setError('No se pudieron cargar los productos. Intentá nuevamente en unos minutos.')
      } finally {
        setCargando(false)
      }
    }
    obtenerProductos()
  }, [])

  useEffect(() => {
    setPaginaActual(1)
  }, [searchTerm])

  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalPaginas = Math.max(1, Math.ceil(productosFiltrados.length / PRODUCTOS_POR_PAGINA))
  const inicio = (paginaActual - 1) * PRODUCTOS_POR_PAGINA
  const productosPagina = productosFiltrados.slice(inicio, inicio + PRODUCTOS_POR_PAGINA)

  return (
    <Container id="Productos" className={`${styles.section} my-4`}>
      <Helmet>
        <title>Depósito del Tenista | Productos</title>
        <meta name="description" content="Catálogo de raquetas, bolsos y zapatillas de tenis." />
      </Helmet>

      <h2 className={`${styles.titulo} mb-3`}>Productos</h2>

      <InputGroup className="mb-4" style={{ maxWidth: '400px' }}>
        <InputGroup.Text><FaSearch /></InputGroup.Text>
        <Form.Control
          type="text"
          placeholder="Buscar productos por nombre..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Buscar productos"
        />
      </InputGroup>

      {error && <Alert variant="danger">{error}</Alert>}

      {cargando ? (
        <div className="d-flex justify-content-center my-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Cargando...</span>
          </Spinner>
        </div>
      ) : productosFiltrados.length === 0 ? (
        <Alert variant="light" className="border">No se encontraron productos.</Alert>
      ) : (
        <>
          <Row>
            {productosPagina.map((producto) => (
              <Col key={producto.id} xs={12} sm={6} lg={4} className="mb-4">
                <Item {...producto} />
              </Col>
            ))}
          </Row>

          {totalPaginas > 1 && (
            <div className="d-flex justify-content-center align-items-center gap-3 mt-4" aria-label="Paginación de productos">
              <Button
                variant="outline-dark"
                size="sm"
                disabled={paginaActual === 1}
                onClick={() => setPaginaActual((p) => p - 1)}
              >
                ← Anterior
              </Button>
              <span>Página {paginaActual} de {totalPaginas}</span>
              <Button
                variant="outline-dark"
                size="sm"
                disabled={paginaActual === totalPaginas}
                onClick={() => setPaginaActual((p) => p + 1)}
              >
                Siguiente →
              </Button>
            </div>
          )}
        </>
      )}
    </Container>
  )
}

export default ItemListContainer
