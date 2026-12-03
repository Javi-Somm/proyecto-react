import { useState, useEffect } from "react"
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { useSearch } from "../../context/SearchContext"
import Paginacion from '../Paginacion'
import { usePaginacion } from '../../hooks/usePaginacion'
import ItemList from './ItemList'

function ItemListContainer() {
    const [productos, setProductos] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)

    const { busqueda } = useSearch()

    // Obtener todos los productos de Firestore
    useEffect(() => {
        let activo = true

        const obtenerProductos = async () => {
            try {
                const consulta = collection(db, 'productos')
                const respuesta = await getDocs(consulta)

                const productosObtenidos = respuesta.docs.map(documento => ({
                    id: documento.id,
                    ...documento.data()
                }))

                if (activo) {
                    setProductos(productosObtenidos)
                }

            } catch (error) {
                console.error("Error al obtener productos de Firestore:", error)

                if (activo) {
                    setError("No se pudieron cargar los productos.")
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

    // Aplicar búsqueda y paginación
    const {
        elementos: productosPagina,
        totalResultados,
        paginaActual,
        totalPaginas,
        irAPagina,
    } = usePaginacion({
        datos: productos,
        tamanoPagina: 4,
        busqueda,
        campoBusqueda: 'nombre',
        campoOrden: 'nombre',
        direccionOrden: 'asc',
    })

    if (cargando) {
        return <div>Cargando productos...</div>
    }

    if (error) {
        return <div>Error: {error}</div>
    }

    return (
        <section>
            <h1>Productos</h1>

            {totalResultados === 0 ? (
                <div>
                    {busqueda
                        ? `No se encontraron productos que coincidan con "${busqueda}".`
                        : "No hay productos disponibles."}
                </div>
            ) : (
                <>
                    <ItemList productos={productosPagina} />

                    <p>
                        Mostrando {productosPagina.length} de {totalResultados} productos.
                    </p>
                </>
            )}

            {totalResultados > 0 && (
                <Paginacion
                    paginaActual={paginaActual}
                    totalPaginas={totalPaginas}
                    alCambiarPagina={irAPagina}
                    deshabilitado={cargando}
                />
            )}
        </section>
    )
}

export default ItemListContainer


// import { useState, useEffect } from "react"
// import { collection, getDocs } from 'firebase/firestore'
// import { db } from '../../firebase/config'
// import { useSearch } from "../../context/SearchContext"
// import Paginacion from '../Paginacion'
// import { usePaginacion } from '../../hooks/usePaginacion'
// import ItemList from './ItemList'

// function ItemListContainer (){
//     //const [productos, setProductos] = useState([])
//     const [error, setError] = useState(null)
//     //const [cargando, setCargando] = useState(true)
//     const { busqueda } = useSearch()

//     const {
//         elementos: productos,
//         setElementos: setProductos,
//         paginaActual,
//         totalPaginas,
//         cargando,
//         setCargando,
//         irAPagina,
//     } = usePaginacion({
//         db,
//         nombreColeccion: "productos",
//         tamanoPagina: 4,
//         campoOrden: "nombre",
//         direccionOrden: "asc",
//     })
    
//     // useEffect(() => {
//     //     fetch('/datos/productos.json')
//     //         .then((respuesta) => {
//     //             if(!respuesta.ok) {
//     //                 throw new Error('No se pudo cargar los productos.')
//     //             }
//     //             return respuesta.json()
//     //         })
//     //         .then((datos) => {
//     //             setProductos(datos)
//     //         })
//     //         .catch((error) => {
//     //             setError(error.message)
//     //         })
//     //         .finally(() => {
//     //             setCargando(false)
//     //         })
//     // }, [])

//     useEffect(() => {
//         const obtenerProductos = async () => {
//             try {
//                 const consulta = collection(db, 'productos')
//                 const respuesta = await getDocs(consulta)

//                 const productosObtenidos = respuesta.docs.map((documento) => ({
//                     id: documento.id,
//                     ...documento.data()
//                 }))

//                 setProductos(productosObtenidos)

//             } catch (error) {
//                 console.error("Error al obtener productos de Firestore:", error)
//                 setError("No se pudieron cargar los productos.")
//             } finally {
//                 setCargando(false)
//             }
//         }

//         obtenerProductos()
//     }, [])

//     const productosFiltrados = productos.filter(prod =>
//     prod.nombre?.toLowerCase().includes(busqueda.toLowerCase())
//     )

//     if (cargando) {
//         return <div>Cargando productos...</div>;
//     }

//     if (error) {
//         return <div>Error: {error}</div>;
//     }

//     return (
//         <section>
//             <h1>Productos</h1>
//             {productosFiltrados.length === 0 ? (
//             <div>
//                 {busqueda
//                     ? `No se encontraron productos que coincidan con "${busqueda}".`
//                     : "No hay productos disponibles."}
//             </div>
//             ) : (
//                 <ItemList productos={productosFiltrados} />
//             )}
//             <Paginacion
//                 paginaActual={paginaActual}
//                 totalPaginas={totalPaginas}
//                 alCambiarPagina={irAPagina}
//                 deshabilitado={cargando}
//             />
//         </section>
//     )
// }

// export default ItemListContainer