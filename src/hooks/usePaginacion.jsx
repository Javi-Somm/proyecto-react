import { useState, useMemo } from 'react'

export const usePaginacion = ({
    datos = [],
    tamanoPagina = 4,
    busqueda = '',
    campoBusqueda = 'nombre',
    idCategoria = null,
    campoCategoria = 'categoria',
    campoOrden = null,
    direccionOrden = 'asc',
}) => {
    const [paginaGuardada, setPaginaGuardada] = useState(1)
    const [filtrosDePagina, setFiltrosDePagina] = useState({
        busqueda,
        idCategoria,
    })

    const elementosFiltrados = useMemo(() => {
        const textoBusqueda = busqueda.trim().toLowerCase()
        const categoriaSeleccionada = idCategoria?.toLowerCase()

        let resultado = datos.filter((elemento) => {
            const valorBusqueda = elemento[campoBusqueda]

            const coincideBusqueda = !textoBusqueda ||
                String(valorBusqueda ?? '')
                    .toLowerCase()
                    .includes(textoBusqueda)

            const valorCategoria = elemento[campoCategoria]

            const coincideCategoria = !categoriaSeleccionada ||
                String(valorCategoria ?? '').toLowerCase() === categoriaSeleccionada

            return coincideBusqueda && coincideCategoria
        })

        if (campoOrden) {
            resultado = [...resultado].sort((a, b) => {
                const valorA = a[campoOrden] ?? ''
                const valorB = b[campoOrden] ?? ''

                const comparacion = String(valorA).localeCompare(
                    String(valorB),
                    undefined,
                    { numeric: true, sensitivity: 'base' }
                )

                return direccionOrden === 'desc'
                    ? -comparacion
                    : comparacion
            })
        }

        return resultado
    }, [
        datos,
        busqueda,
        campoBusqueda,
        idCategoria,
        campoCategoria,
        campoOrden,
        direccionOrden,
    ])

    const totalPaginas = Math.max(
        1,
        Math.ceil(elementosFiltrados.length / tamanoPagina)
    )

    const filtrosCambiaron =
        filtrosDePagina.busqueda !== busqueda ||
        filtrosDePagina.idCategoria !== idCategoria

    const paginaSolicitada = filtrosCambiaron ? 1 : paginaGuardada

    const paginaActual = Math.min(paginaSolicitada, totalPaginas)

    const elementos = useMemo(() => {
        const inicio = (paginaActual - 1) * tamanoPagina

        return elementosFiltrados.slice(
            inicio,
            inicio + tamanoPagina
        )
    }, [elementosFiltrados, paginaActual, tamanoPagina])

    const irAPagina = (numeroPagina) => {
        if (numeroPagina >= 1 && numeroPagina <= totalPaginas) {
            setPaginaGuardada(numeroPagina)
            setFiltrosDePagina({ busqueda, idCategoria })
        }
    }

    const paginaSiguiente = () => irAPagina(paginaActual + 1)
    const paginaAnterior = () => irAPagina(paginaActual - 1)

    return {
        elementos,
        elementosFiltrados,
        totalResultados: elementosFiltrados.length,
        paginaActual,
        totalPaginas,
        irAPagina,
        paginaSiguiente,
        paginaAnterior,
    }
}