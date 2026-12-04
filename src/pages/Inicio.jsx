import { Link } from 'react-router-dom'
import styles from './Inicio.module.css'

const Inicio = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.contenidoHero}>
                <span className={styles.detalle}>
                    OBJETOS CON HISTORIA
                </span>

                <h1>Antigüedades con historia</h1>

                <p className={styles.subtitulo}>
                    Objetos únicos, recuerdos que perduran.
                </p>

                <p className={styles.descripcion}>
                    Descubrí nuestra colección de piezas antiguas,
                    decoración y objetos de colección.
                </p>

                <Link to="/productos" className={styles.boton}>
                    Explorar productos <span>→</span>
                </Link>
            </div>
        </section>
    )
}

export default Inicio