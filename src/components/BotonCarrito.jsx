import { useCarrito } from '../context/CarritoContext'
import { FaShoppingCart } from 'react-icons/fa'
import style from './BotonCarrito.module.css'

function BotonCarrito({ producto, grande = false }) {
    const { carrito, agregarACarrito } = useCarrito()

    const itemEnCarrito = carrito.find(
        item => item.id === producto.id
    )

    const cantidad = itemEnCarrito ? itemEnCarrito.cantidad : 0

    const limiteAlcanzado = cantidad >= producto.stock

    const agregado = cantidad > 0

    const manejarAgregar = () => {
        agregarACarrito({ producto })
    }

    return (
        <button
            onClick={manejarAgregar}
            disabled={limiteAlcanzado || producto.stock <= 0}
            className={`${style.botonAgregar} ${grande ? style.botonGrande : ''} ${agregado ? style.botonAgregado : ''}`}
            title={limiteAlcanzado ? 'Stock máximo alcanzado' : 'Agregar al carrito'}
            aria-label={limiteAlcanzado ? 'Stock máximo alcanzado' : 'Agregar al carrito'}
        >
            <FaShoppingCart />
        </button>
    )
}

export default BotonCarrito
