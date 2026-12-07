import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { FaArrowLeft } from 'react-icons/fa'
import { db } from '../../firebase/config'
import BotonCarrito from '../BotonCarrito'
import style from './DetalleProducto.module.css'

function DetalleProducto(){
    const { id } = useParams()
    const [producto, setProducto] = useState(null)
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const obtenerProducto = async () => {
            setCargando(true)
            setError(null)

            try {
                const docRef = doc(db, "productos", id)
                const docSnap = await getDoc(docRef)

                if (docSnap.exists()) {
                    setProducto({ id: docSnap.id, ...docSnap.data() })
                } else {
                    setError("El producto no existe")
                }
            } catch (error) {
                console.error("Error al obtener producto:", error)
                setError("Error al cargar el producto")
            } finally {
                setCargando(false)
            }
        }

        obtenerProducto()
    }, [id])

    if(cargando) {
        return <p className={style.mensajeEstado}>Cargando producto...</p>
    }

    if(error) {
        return (
            <div className={style.mensajeEstado}>
                <p>{error}</p>
                <Link to="/productos" className={style.volver}>
                    <FaArrowLeft /> Volver a productos
                </Link>
            </div>
        )
    }

    if (!producto) {
        return <p className={style.mensajeEstado}>Producto no encontrado.</p>
    }

    return(
        <div className={style.paginaDetalle}>

            <Link to="/productos" className={style.volver}>
                <FaArrowLeft /> Volver a productos
            </Link>

            <section className={style.contenedorDetalle}>

                <div className={style.contenedorImagen}>
                    <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className={style.imagen}
                    />
                </div>

                <div className={style.infoProducto}>
                    <h1>{producto.nombre}</h1>

                    <p className={style.precio}>
                        AR$ {producto.precio}
                    </p>

                    <div className={style.separador}></div>

                    <h3>Descripción</h3>

                    <p className={style.descripcion}>
                        {producto.descripcion}
                    </p>

                    <div className={style.acciones}>
                        <BotonCarrito producto={producto} grande/>
                    </div>
                </div>

            </section>
        </div>
    )
}

export default DetalleProducto
