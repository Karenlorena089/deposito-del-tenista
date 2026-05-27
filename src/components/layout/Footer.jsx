import React from 'react'
import styles from './Footer.module.css'

const equipo = [
  {
    nombre: 'Ana García',
    rol: 'Product Owner',
    descripcion: 'Estrategia y visión del negocio.'
  },
  {
    nombre: 'Luis Martínez',
    rol: 'Desarrollador',
    descripcion: 'Tecnología y desarrollo web.'
  },
  {
    nombre: 'Sabrina López',
    rol: 'Diseñadora UX/UI',
    descripcion: 'Diseño y experiencia de usuario.'
  }
]

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.equipo}>
        <h3 className={styles.equipoTitulo}>Nuestro Equipo</h3>
        <div className={styles.equipoGrid}>
          {equipo.map(persona => (
            <div key={persona.nombre} className={styles.personaCard}>
              <p className={styles.personaNombre}>{persona.nombre}</p>
              <p className={styles.personaRol}>{persona.rol}</p>
              <p className={styles.personaDesc}>{persona.descripcion}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.copyright}>
        <p id="footer--texto">
          Depósito del Tenista — Todos los derechos reservados 2025
        </p>
      </div>
    </footer>
  )
}

export default Footer
