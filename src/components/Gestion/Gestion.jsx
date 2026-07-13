import React, { useState, useEffect } from 'react'
import { Container, Alert, Spinner, Modal, Button } from 'react-bootstrap'
import { Helmet } from 'react-helmet-async'
import styled from 'styled-components'
import { FaEdit, FaTrash, FaCloudUploadAlt } from 'react-icons/fa'
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore'
import { db } from '../../firebase/config'
import FormularioProducto from './FormularioProducto'
import productosIniciales from '../../data/productosIniciales'

const estadoInicialForm = {
  nombre: '',
  descripcion: '',
  categoria: '',
  precio: '',
  stock: '',
  imagen: '',
}

const BotonAccion = styled.button`
  background-color: transparent;
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 5px 10px;
  cursor: pointer;
  margin-left: 8px;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);
  }
`

const BotonEditar = styled(BotonAccion)`
  border-color: #ffc107;
  color: #b38600;

  &:hover {
    background-color: #ffc107;
    color: white;
  }
`

const BotonEliminar = styled(BotonAccion)`
  border-color: #dc3545;
  color: #dc3545;

  &:hover {
    background-color: #dc3545;
    color: white;
  }
`

const ProductoItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #e0e0e0;
  background-color: #fff;

  &:hover {
    background-color: #f8f9fa;
  }
`

const COLECCION = 'productos'

function Gestion() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [guardando, setGuardando] = useState(false)
  const [migrando, setMigrando] = useState(false)

  const [datosForm, setDatosForm] = useState(estadoInicialForm)
  const [productoAEditar, setProductoAEditar] = useState(null)

  const [productoAEliminar, setProductoAEliminar] = useState(null)
  const [mostrarModal, setMostrarModal] = useState(false)

  const obtenerProductos = async () => {
    setCargando(true)
    setError(null)
    try {
      const productosRef = collection(db, COLECCION)
      const resp = await getDocs(productosRef)
      setProductos(resp.docs.map((d) => ({ ...d.data(), id: d.id })))
    } catch (err) {
      console.error('Error al obtener productos:', err)
      setError('No se pudieron cargar los productos. Revisá tu conexión a Firebase.')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    obtenerProductos()
  }, [])

  useEffect(() => {
    setDatosForm(productoAEditar ? productoAEditar : estadoInicialForm)
  }, [productoAEditar])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!datosForm.nombre.trim()) {
      alert('El nombre es obligatorio.')
      return
    }
    if (!datosForm.categoria) {
      alert('Seleccioná una categoría.')
      return
    }
    if (!datosForm.precio || Number(datosForm.precio) <= 0) {
      alert('El precio debe ser mayor a cero.')
      return
    }
    if (datosForm.stock === '' || Number(datosForm.stock) < 0) {
      alert('El stock no puede ser negativo.')
      return
    }
    if (!datosForm.imagen.trim()) {
      alert('La imagen es obligatoria.')
      return
    }

    setGuardando(true)
    try {
      const productoFinal = {
        nombre: datosForm.nombre.trim(),
        descripcion: datosForm.descripcion.trim(),
        categoria: datosForm.categoria,
        precio: Number(datosForm.precio),
        stock: Number(datosForm.stock),
        imagen: datosForm.imagen.trim(),
      }

      if (productoAEditar) {
        const docRef = doc(db, COLECCION, productoAEditar.id)
        await updateDoc(docRef, productoFinal)
      } else {
        await addDoc(collection(db, COLECCION), productoFinal)
      }

      setProductoAEditar(null)
      setDatosForm(estadoInicialForm)
      await obtenerProductos()
    } catch (err) {
      console.error('Error al guardar producto:', err)
      alert('Ocurrió un error al guardar el producto. Intentá de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  const confirmarEliminar = (producto) => {
    setProductoAEliminar(producto)
    setMostrarModal(true)
  }

  const handleDelete = async () => {
    if (!productoAEliminar) return
    try {
      await deleteDoc(doc(db, COLECCION, productoAEliminar.id))
      setProductos((prev) => prev.filter((p) => p.id !== productoAEliminar.id))
    } catch (err) {
      console.error('Error al eliminar producto:', err)
      alert('No se pudo eliminar el producto.')
    } finally {
      setMostrarModal(false)
      setProductoAEliminar(null)
    }
  }

  // Botón de un solo uso para migrar los 9 productos originales del JSON a Firestore.
  const migrarProductosIniciales = async () => {
    if (
      !window.confirm(
        `Esto va a cargar ${productosIniciales.length} productos base en Firestore. ¿Continuar?`
      )
    ) {
      return
    }
    setMigrando(true)
    try {
      const coleccion = collection(db, COLECCION)
      for (const producto of productosIniciales) {
        const { id, ...resto } = producto
        await addDoc(coleccion, { ...resto, stock: resto.stock ?? 10 })
      }
      await obtenerProductos()
      alert('Productos migrados con éxito.')
    } catch (err) {
      console.error('Error al migrar productos:', err)
      alert('Ocurrió un error durante la migración.')
    } finally {
      setMigrando(false)
    }
  }

  return (
    <Container className="my-4">
      <Helmet>
        <title>Depósito del Tenista | Gestión de productos</title>
      </Helmet>

      <h2 className="mb-4">Gestión de productos</h2>

      {productos.length === 0 && !cargando && (
        <Alert variant="info" className="d-flex justify-content-between align-items-center">
          <span>Todavía no hay productos cargados en Firestore.</span>
          <Button variant="dark" size="sm" onClick={migrarProductosIniciales} disabled={migrando}>
            <FaCloudUploadAlt className="me-1" />
            {migrando ? 'Migrando...' : 'Cargar productos base'}
          </Button>
        </Alert>
      )}

      <FormularioProducto
        datosForm={datosForm}
        onChange={setDatosForm}
        onSubmit={handleSubmit}
        modoEdicion={!!productoAEditar}
        onCancelar={() => setProductoAEditar(null)}
        guardando={guardando}
      />

      {error && <Alert variant="danger">{error}</Alert>}

      {cargando ? (
        <div className="d-flex justify-content-center my-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Cargando...</span>
          </Spinner>
        </div>
      ) : (
        <>
          <h4>Productos cargados ({productos.length})</h4>
          <ul className="list-unstyled">
            {productos.map((prod) => (
              <ProductoItem key={prod.id}>
                <span>
                  <strong>{prod.nombre}</strong> — {prod.categoria} — ${prod.precio?.toLocaleString('es-AR')} — stock: {prod.stock}
                </span>
                <div>
                  <BotonEditar type="button" onClick={() => setProductoAEditar(prod)}>
                    <FaEdit style={{ marginRight: 5 }} /> Editar
                  </BotonEditar>
                  <BotonEliminar type="button" onClick={() => confirmarEliminar(prod)}>
                    <FaTrash style={{ marginRight: 5 }} /> Eliminar
                  </BotonEliminar>
                </div>
              </ProductoItem>
            ))}
          </ul>
        </>
      )}

      <Modal show={mostrarModal} onHide={() => setMostrarModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar eliminación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Seguro que querés eliminar <strong>{productoAEliminar?.nombre}</strong>? Esta acción no se puede deshacer.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setMostrarModal(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  )
}

export default Gestion
