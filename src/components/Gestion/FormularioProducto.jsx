import React from 'react'
import { Form, Button, Row, Col } from 'react-bootstrap'

const CATEGORIAS = ['raquetas', 'bolsos', 'zapatillas']

function FormularioProducto({ datosForm, onChange, onSubmit, modoEdicion, onCancelar, guardando }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    onChange({
      ...datosForm,
      [name]: name === 'precio' || name === 'stock' ? Number(value) : value,
    })
  }

  return (
    <Form onSubmit={onSubmit} className="p-3 border rounded mb-4 bg-light">
      <h4>{modoEdicion ? 'Editar producto' : 'Agregar nuevo producto'}</h4>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Nombre *</Form.Label>
            <Form.Control
              type="text"
              name="nombre"
              value={datosForm.nombre}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Categoría *</Form.Label>
            <Form.Select name="categoria" value={datosForm.categoria} onChange={handleChange} required>
              <option value="">Seleccioná una categoría</option>
              {CATEGORIAS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3">
        <Form.Label>Descripción</Form.Label>
        <Form.Control
          as="textarea"
          rows={2}
          name="descripcion"
          value={datosForm.descripcion}
          onChange={handleChange}
        />
      </Form.Group>

      <Row>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>Precio (ARS) *</Form.Label>
            <Form.Control
              type="number"
              name="precio"
              min="1"
              value={datosForm.precio}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>Stock *</Form.Label>
            <Form.Control
              type="number"
              name="stock"
              min="0"
              value={datosForm.stock}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>Imagen (URL) *</Form.Label>
            <Form.Control
              type="text"
              name="imagen"
              placeholder="/imagenes/raqueta 1.png"
              value={datosForm.imagen}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="d-flex gap-2">
        <Button type="submit" variant="dark" disabled={guardando}>
          {guardando ? 'Guardando...' : modoEdicion ? 'Actualizar producto' : 'Guardar producto'}
        </Button>
        {modoEdicion && (
          <Button type="button" variant="secondary" onClick={onCancelar}>
            Cancelar edición
          </Button>
        )}
      </div>
    </Form>
  )
}

export default FormularioProducto
