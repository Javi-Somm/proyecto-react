import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'
import Paginacion from '../components/Paginacion'
import { usePaginacion } from '../hooks/usePaginacion'
import ItemList from '../components/items/ItemList'

const Categorias = () => {
    const { idCategoria } = useParams()

    const [productos, setProductos] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        let activo = true

        const obtenerProductos = async () => {
            setCargando(true)
            setError(null)

            try {
                const consulta = collection(db, 'productos')
                const respuesta = await getDocs(consulta)

                const productosObtenidos = respuesta.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }))

                if (activo) {
                    setProductos(productosObtenidos)
                }
            } catch (error) {
                console.error('Error al obtener los productos:', error)

                if (activo) {
                    setError('No se pudieron cargar los productos.')
                }
            } finally {
                if (activo) {
                    setCargando(false)
                }
            }
        }

        obtenerProductos()

        return () => {
            activo = false
        }
    }, [])

    const {
        elementos: productosPagina,
        totalResultados,
        paginaActual,
        totalPaginas,
        irAPagina,
    } = usePaginacion({
        datos: productos,
        tamanoPagina: 4,
        idCategoria,
        campoCategoria: 'categoria',
        campoOrden: 'nombre',
        direccionOrden: 'asc',
    })

    if (cargando) {
        return <p>Cargando productos...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <section>
            <h1>{idCategoria}</h1>

            {totalResultados === 0 ? (
                <p>No hay productos en esta categoría.</p>
            ) : (
                <>
                    <ItemList productos={productosPagina} />

                    <p>
                        Mostrando {productosPagina.length} de {totalResultados} productos.
                    </p>

                    <Paginacion
                        paginaActual={paginaActual}
                        totalPaginas={totalPaginas}
                        alCambiarPagina={irAPagina}
                        deshabilitado={cargando}
                    />
                </>
            )}
        </section>
    )
}

export default Categorias