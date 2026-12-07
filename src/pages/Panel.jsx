import { useState, useEffect } from 'react'
import { db } from '../firebase/config'
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore'
import FormProductoContainer from '../components/items/FormProductoContainer'
import Paginacion from '../components/Paginacion'
import { usePaginacion } from '../hooks/usePaginacion'
import styles from './Panel.module.css'

const Panel = () => {
    const [productos, setProductos] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)
    const [actualizar, setActualizar] = useState(0)

    const [productoAEditar, setProductoAEditar] = useState(null)
    const [modalAbierto, setModalAbierto] = useState(false)

    useEffect(() => {
        let activo = true

        const obtenerProductos = async () => {
            setCargando(true)
            setError(null)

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
    }, [actualizar])

    const {
        elementos: productosPagina,
        totalResultados,
        paginaActual,
        totalPaginas,
        irAPagina,
    } = usePaginacion({
        datos: productos,
        tamanoPagina: 4,
        campoOrden: 'nombre',
        direccionOrden: 'asc',
    })

    const recargar = () => {
        setActualizar(prev => prev + 1)
    }

    const eliminarProducto = async (id) => {
        if (!window.confirm("¿Está seguro de que desea eliminar este producto?")) {
            return
        }

        try {
            await deleteDoc(doc(db, 'productos', id))
            recargar()
        } catch (error) {
            console.error('Error al eliminar el producto:', error)
            alert('Hubo un error al intentar eliminar el producto.')
        }
    }

    const abrirModalAgregar = () => {
        setProductoAEditar(null)
        setModalAbierto(true)
    }

    const abrirModalEditar = (producto) => {
        setProductoAEditar(producto)
        setModalAbierto(true)
    }

    const cerrarModal = () => {
        setProductoAEditar(null)
        setModalAbierto(false)
    }

    const handleProductoGuardado = (productoGuardado, esEdicion) => {
        if (esEdicion) {
            setProductos(prev =>
                prev.map(producto =>
                    producto.id === productoGuardado.id
                        ? productoGuardado
                        : producto
                )
            )
        } else {
            recargar()
        }

        cerrarModal()
    }

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Panel de Administración</h2>

            <section>
                <div className={styles.sectionHeader}>
                    <h3 className={styles.sectionTitle}>Listado de Productos</h3>

                    <button
                        className={styles.btnPrimary}
                        onClick={abrirModalAgregar}
                    >
                        <span>+</span> Agregar Producto
                    </button>
                </div>

                {cargando ? (
                    <p className={styles.emptyText}>Cargando productos...</p>
                ) : error ? (
                    <p className={styles.emptyText}>{error}</p>
                ) : totalResultados === 0 ? (
                    <p className={styles.emptyText}>
                        No hay productos cargados todavía.
                    </p>
                ) : (
                    <>
                        <div className={styles.tableContainer}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Imagen</th>
                                        <th>Nombre</th>
                                        <th>Categoría</th>
                                        <th>Precio</th>
                                        <th style={{ textAlign: 'right' }}>Acciones</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {productosPagina.map(prod => (
                                        <tr key={prod.id}>
                                            <td>
                                                <img
                                                    src={prod.imagen || 'https://via.placeholder.com/50'}
                                                    alt={prod.nombre}
                                                    className={styles.productImg}
                                                />
                                            </td>

                                            <td data-label="Nombre">
                                                <strong>{prod.nombre}</strong>
                                            </td>

                                            <td data-label="Categoría">
                                                {prod.categoria || '-'}
                                            </td>

                                            <td data-label="Precio">
                                                ${prod.precio}
                                            </td>

                                            <td data-label="Acciones" style={{ textAlign: 'right' }}>
                                                <button
                                                    className={styles.btnOutline}
                                                    onClick={() => abrirModalEditar(prod)}
                                                >
                                                    Editar
                                                </button>

                                                <button
                                                    className={styles.btnDanger}
                                                    onClick={() => eliminarProducto(prod.id)}
                                                >
                                                    Eliminar
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <Paginacion
                            paginaActual={paginaActual}
                            totalPaginas={totalPaginas}
                            alCambiarPagina={irAPagina}
                            deshabilitado={cargando}
                        />
                    </>
                )}
            </section>

            {modalAbierto && (
                <div
                    className={styles.modalOverlay}
                    onClick={cerrarModal}
                >
                    <div
                        className={styles.modalContent}
                        onClick={evento => evento.stopPropagation()}
                    >
                        <div className={styles.modalHeader}>
                            <h3 className={styles.sectionTitle}>
                                {productoAEditar
                                    ? 'Editar Producto'
                                    : 'Agregar Nuevo Producto'}
                            </h3>

                            <button
                                className={styles.btnClose}
                                onClick={cerrarModal}
                            >
                                ✕
                            </button>
                        </div>

                        <FormProductoContainer
                            productoAEditar={productoAEditar}
                            onProductoAgregado={handleProductoGuardado}
                        />
                    </div>
                </div>
            )}
        </div>
    )
}

export default Panel