import React from 'react'
import { Helmet } from 'react-helmet-async'
import styles from './Inicio.module.css'

const comentarios = [
  {
    estrellas: '★★★★★',
    texto: '"Excelente calidad en raquetas, buen servicio."',
    autor: '- Juan Pérez'
  },
  {
    estrellas: '★★★★☆',
    texto: '"Muy buena atención y precios accesibles. Recomiendo."',
    autor: '- María García'
  },
  {
    estrellas: '★★★★★',
    texto: '"Variedad de zapatillas de tenis."',
    autor: '- Carlos López'
  }
]

function Inicio() {
  return (
    <>
      <Helmet>
        <title>Depósito del Tenista | Inicio</title>
        <meta name="description" content="Tienda de raquetas, bolsos y zapatillas de tenis." />
      </Helmet>

      {/* Hero image */}
      <section className={styles.heroSection}>
        <div className={styles.heroContainer}>
          <img
            src="/imagenes/encabezado.jpeg"
            alt="Imagen principal Tenis"
            className={styles.heroImagen}
          />
        </div>
      </section>

      {/* Comentarios */}
      <section id="comentarios" className={styles.comentariosSection}>
        <h2>Comentarios</h2>
        <div className={styles.comentariosContainer}>
          {comentarios.map((c, index) => (
            <article key={index} className={styles.comentario}>
              <p className={styles.estrellas}>{c.estrellas}</p>
              <p className={styles.textoComentario}>{c.texto}</p>
              <p className={styles.autorComentario}>{c.autor}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Contacto */}
      <section id="Contacto" className={styles.contactoSection}>
        <h2>Contacto</h2>
        <div className={styles.contactoInner}>
          <form
            action="https://formspree.io/f/xrbynwzl"
            method="post"
            className={styles.formulario}
            onSubmit={(e) => {
              let valido = true
              const campos = ['nombre', 'email', 'celular', 'mensaje']
              campos.forEach(id => {
                const el = e.target.elements[id]
                if (!el || el.value.trim() === '') {
                  valido = false
                }
              })
              if (!valido) {
                e.preventDefault()
                alert('Por favor completá todos los campos obligatorios.')
              }
            }}
          >
            <fieldset className={styles.fieldset}>
              <div className={styles.campo}>
                <label htmlFor="nombre">Nombre:</label>
                <input type="text" id="nombre" name="nombre" />
              </div>
              <div className={styles.campo}>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" />
              </div>
              <div className={styles.campo}>
                <label htmlFor="celular">Celular:</label>
                <input type="tel" id="celular" name="celular" />
              </div>
              <div className={styles.campo}>
                <label htmlFor="mensaje">Motivo del mensaje:</label>
                <textarea id="mensaje" name="mensaje" rows="5" cols="40" />
              </div>
              <button type="submit" className={styles.btnEnviar}>Enviar</button>
            </fieldset>
          </form>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d18581.208688215956!2d-58.58882315150731!3d-34.58583271716582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses-419!2sar!4v1761160619608!5m2!1ses-419!2sar"
            className={styles.mapa}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa Depósito del Tenista"
          />
        </div>
      </section>
    </>
  )
}

export default Inicio
