import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import { useSearch } from "../../context/SearchContext"
import { useCarrito } from '../../context/CarritoContext'
import styles from "./Nav.module.css"

function Nav (){

    const { user, logout } = useAuth();
    const { busqueda, setBusqueda } = useSearch();
    const { itemsEnCarrito } = useCarrito();
    const totalItems = itemsEnCarrito();
    const navigate = useNavigate();
    const location = useLocation();

    const manejarCambio = (evento) => {
        const valor = evento.target.value;
        setBusqueda(valor);

        if (location.pathname !== "/productos") {
            navigate("/productos");
        }
    }
    return(
        <nav>
            <ul>
                <li>
                    <Link to= "/">
                        Inicio
                    </Link>
                </li>
                <li>
                    <Link to= "/productos">
                        Productos
                    </Link>
                </li>
                <li className={styles.itemDesplegable}>
                    <button type="button" className={styles.botonCategorias}>
                        Categorías ▾
                    </button>

                    <ul className={styles.menuDesplegable}>
                        <li>
                            <Link to="/categoria/Coleccionismo">
                                Coleccionismo
                            </Link>
                        </li>
                        <li>
                            <Link to="/categoria/Decoración">
                                Decoración
                            </Link>
                        </li>
                        <li>
                            <Link to="/categoria/Vajilla">
                                Vajilla
                            </Link>
                        </li>
                        <li>
                            <Link to="/categoria/Cristalería">
                                Cristalería
                            </Link>
                        </li>
                        <li>
                            <Link to="/categoria/Muebles">
                                Muebles
                            </Link>
                        </li>
                        <li>
                            <Link to="/categoria/Cubertería">
                                Cubertería
                            </Link>
                        </li>
                    </ul>
                </li>
                <li>
                    <form
                        className={styles.buscador}
                        onSubmit={(evento) => evento.preventDefault()}
                    >
                        <input
                            type="text"
                            className={styles.inputBusqueda}
                            placeholder="Buscar productos..."
                            value={busqueda}
                            onChange={manejarCambio}
                        />

                        {busqueda && (
                            <button
                                type="button"
                                className={styles.botonLimpiar}
                                onClick={() => setBusqueda("")}
                                aria-label="Limpiar búsqueda"
                            >
                                ✕
                            </button>
                        )}
                    </form>
                </li>
                <li>
                    <Link to= "/carrito">
                        Carrito {totalItems > 0 && <span>{totalItems}</span>}
                    </Link>
                </li>
                <li>
                    <div className={styles.usuario}>
                        {user ? (
                            <>
                                {user.rol === "admin" && (
                                    <Link to="/panel">
                                        Panel
                                    </Link>
                                )}

                                <span>¡Hola, {user.email}!</span>

                                <button
                                    className={styles.botonLogout}
                                    onClick={logout}
                                >
                                    Cerrar Sesión
                                </button>
                            </>
                        ) : (
                            <Link to="/login">Login</Link>
                        )}
                    </div>
                </li>
            </ul>
        </nav>
    )
}

export default Nav