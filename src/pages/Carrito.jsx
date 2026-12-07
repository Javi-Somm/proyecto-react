
import { Link } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext'
import {
    FaTrash,
    FaPlus,
    FaMinus,
    FaShoppingCart,
    FaArrowLeft
} from 'react-icons/fa'
import style from './Carrito.module.css'

function Carrito() {
    const {
        carrito,
        vaciarCarrito,
        eliminarDelCarrito,
        incrementarCantidad,
        decrementarCantidad,
        cobroTotal
    } = useCarrito()

    if (carrito.length === 0) {
        return (
            <section className={style.carritoVacio}>
                <FaShoppingCart className={style.iconoVacio} />

                <h1>Tu carrito está vacío</h1>

                <p>
                    Todavía no agregaste productos.
                    ¡Descubrí nuestros objetos y encontrá algo especial!
                </p>

                <Link to="/productos" className={style.botonVolver}>
                    <FaArrowLeft />
                    Seguir comprando
                </Link>
            </section>
        )
    }

    return (
        <section className={style.contenedorCarrito}>
            <h1>Carrito de compras</h1>

            <div className={style.listaProductos}>
                {carrito.map(item => (
                    <article className={style.productoCarrito} key={item.id}>
                        <img
                            src={item.imagen}
                            alt={item.nombre}
                            className={style.imagenProducto}
                        />

                        <div className={style.infoProducto}>
                            <h2>{item.nombre}</h2>

                            <p>
                                Precio unitario: ${item.precio}
                            </p>

                            <p className={style.subtotal}>
                                Subtotal: ${(item.precio * item.cantidad).toFixed(2)}
                            </p>
                        </div>

                        <div className={style.controlesCantidad}>
                            <button
                                onClick={() => decrementarCantidad(item.id)}
                                aria-label={`Disminuir cantidad de ${item.nombre}`}
                                title="Disminuir cantidad"
                            >
                                <FaMinus />
                            </button>

                            <span>{item.cantidad}</span>

                            <button
                                onClick={() => incrementarCantidad(item.id)}
                                aria-label={`Aumentar cantidad de ${item.nombre}`}
                                title="Aumentar cantidad"
                            >
                                <FaPlus />
                            </button>
                        </div>

                        <button
                            className={style.botonEliminar}
                            onClick={() => eliminarDelCarrito(item.id)}
                            aria-label={`Eliminar ${item.nombre} del carrito`}
                            title="Eliminar producto"
                        >
                            <FaTrash />
                        </button>
                    </article>
                ))}
            </div>

            <div className={style.resumenCarrito}>
                <h2>
                    Total a pagar: ${cobroTotal().toFixed(2)}
                </h2>

                <button
                    className={style.botonVaciar}
                    onClick={vaciarCarrito}
                >
                    <FaTrash />
                    Vaciar carrito
                </button>
            </div>

            <Link to="/productos" className={style.botonVolver}>
                <FaArrowLeft />
                Seguir comprando
            </Link>
        </section>
    )
}

export default Carrito
