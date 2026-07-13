// Copia de public/data/productos.json en formato JS, usada únicamente
// por el botón "Cargar productos base" del panel de Gestión para
// poblar Firestore la primera vez. No se usa para renderizar la tienda.
const productosIniciales = [
  { nombre: 'Wilson Pro Staff', descripcion: 'Raqueta para mayor golpe', precio: 350000, imagen: '/imagenes/raqueta 1.png', categoria: 'raquetas', stock: 8 },
  { nombre: 'Babolat Spin', descripcion: 'Raqueta para mayor control', precio: 350000, imagen: '/imagenes/raqueta 2.png', categoria: 'raquetas', stock: 8 },
  { nombre: 'Babolat Strike', descripcion: 'Raqueta para mayor efecto', precio: 300000, imagen: '/imagenes/raqueta 3.png', categoria: 'raquetas', stock: 8 },
  { nombre: 'Babolat Mochila', descripcion: 'Mochila para 2 raquetas', precio: 130000, imagen: '/imagenes/bolso 1.png', categoria: 'bolsos', stock: 12 },
  { nombre: 'Wilson Bolso', descripcion: 'Raquetero para 6 raquetas', precio: 320000, imagen: '/imagenes/bolso 2.png', categoria: 'bolsos', stock: 6 },
  { nombre: 'Head Bolso', descripcion: 'Raquetero para 3 raquetas', precio: 250000, imagen: '/imagenes/bolso 3.png', categoria: 'bolsos', stock: 10 },
  { nombre: 'Asics Gel Resolution', descripcion: 'Zapatillas de tenis polvo de ladrillo', precio: 280000, imagen: '/imagenes/zapas 1.png', categoria: 'zapatillas', stock: 15 },
  { nombre: 'Nike Gravity', descripcion: 'Zapatilla de tenis polvo y cemento', precio: 320000, imagen: '/imagenes/zapas 2.png', categoria: 'zapatillas', stock: 15 },
  { nombre: 'Adidas Barricade', descripcion: 'Zapatilla de tenis polvo de ladrillo', precio: 300000, imagen: '/imagenes/zapas 3.png', categoria: 'zapatillas', stock: 15 },
]

export default productosIniciales
