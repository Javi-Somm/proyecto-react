import { useCarrito } from '../context/CarritoContext'

function Carrito(){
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
            <div>
                <h1>El carrito está vacío</h1>
                <p>Agrega productos para continuar la compra.</p>
            </div>
        )
    }
    return(
        <div>
            <h1>Carrito de compras</h1>
            {carrito.map(item => (
                <div key={item.id} className="carrito-item">
                    <img src= {item.imagen} alt= {item.nombre} width= "100px" />
                    <div>
                        <h4>{item.nombre}</h4>
                        <p>Precio unitario: ${item.precio}</p>
                        <p>Subtotal: ${(item.precio * item.cantidad).toFixed(2)}</p>
                    </div>

                    <div>
                        <button onClick={() => decrementarCantidad(item.id)}>-</button>
                        <span>{item.cantidad}</span>
                        <button onClick={() => incrementarCantidad(item.id)}>+</button>
                    </div>

                    <button onClick={() => eliminarDelCarrito(item.id)}>X</button>
                </div>
            ))}

            <hr/>
            <h3>Total a pagar: ${cobroTotal().toFixed(2)}</h3>
            <button onClick={vaciarCarrito}>Vaciar Carrito</button>
        </div>
    )
}

export default Carrito