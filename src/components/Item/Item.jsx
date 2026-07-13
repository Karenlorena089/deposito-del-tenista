import React from 'react'
import { Link } from 'react-router-dom'
import { Card, Button } from 'react-bootstrap'
import { FaShoppingCart } from 'react-icons/fa'
import { useCart } from '../../context/CartContext'

function Item({ id, nombre, descripcion, precio, imagen, categoria }) {
  const { addToCart } = useCart()

  const handleComprar = () => {
    addToCart({ id, nombre, descripcion, precio, imagen, categoria }, 1)
  }

  return (
    <Card className="h-100 shadow-sm">
      <Link to={`/producto/${id}`}>
        <Card.Img variant="top" src={imagen} alt={nombre} style={{ objectFit: 'cover', height: '220px' }} />
      </Link>
      <Card.Body className="d-flex flex-column">
        <Card.Title as="h3" style={{ fontSize: '1.1rem' }}>{nombre}</Card.Title>
        <Card.Text className="text-muted flex-grow-1">{descripcion}</Card.Text>
        <Card.Text className="fw-bold">${precio?.toLocaleString('es-AR')} ARS</Card.Text>
        <div className="d-flex gap-2 mt-auto">
          <Button variant="dark" size="sm" onClick={handleComprar} aria-label={`Agregar ${nombre} al carrito`}>
            <FaShoppingCart className="me-1" /> Comprar
          </Button>
          <Button as={Link} to={`/producto/${id}`} variant="outline-dark" size="sm">
            Ver detalle
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default Item
