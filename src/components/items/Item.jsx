import { Link } from 'react-router-dom'
import BotonCarrito from '../BotonCarrito'
import style from './Item.module.css'

function Item ({producto}){
    const { id, nombre, precio, imagen } = producto

    return(
        <div className={style.contenedor}>
            <Link to={`/producto/${id}`}>
                <img
                    src={imagen}
                    alt={nombre}
                    className={style.imagen}
                />
            </Link>

            <Link to={`/producto/${id}`}>
                <h3>{nombre}</h3>
            </Link>

            <h4>AR$ {precio}</h4>

            <BotonCarrito producto={producto}/>
        </div>
    )
}
export default Item