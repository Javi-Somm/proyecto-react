import { useState, useEffect } from "react"
import TarjetaContacto from "./TarjetaContacto"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../../firebase/config"
import style from "./Directorio.module.css"

function Directorio() {
    const [personas, setPersonas] = useState([])
    const [error, setError] = useState(null)
    const [cargando, setCargando] = useState(true)

    useEffect(() => {
        const obtenerPersonas = async () => {
            try {
                const consulta = collection(db, "nosotros")
                const respuesta = await getDocs(consulta)

                const personasObtenidas = respuesta.docs.map((documento) => ({
                    id: documento.id,
                    ...documento.data()
                }))

                setPersonas(personasObtenidas)

            } catch (error) {
                console.error("Error al obtener el directorio de Firestore:", error)
                setError("No se pudieron cargar los integrantes.")
            } finally {
                setCargando(false)
            }
        }

        obtenerPersonas()
    }, [])

    if (cargando) {
        return (
            <p className={style.mensajeEstado}>
                Cargando integrantes...
            </p>
        )
    }

    if (error) {
        return (
            <p className={style.mensajeEstado}>
                {error}
            </p>
        )
    }

    return (
        <section className={style.paginaNosotros}>
            <div className={style.encabezado}>
                <h1>Sobre Nosotros</h1>
                <p>
                    Conocé a las personas detrás de nuestra pasión
                    por las antigüedades y los objetos con historia.
                </p>
            </div>

            {personas.length > 0 ? (
                <div className={style.directorio}>
                    {personas.map((persona) => (
                        <TarjetaContacto
                            key={persona.id}
                            {...persona}
                        />
                    ))}
                </div>
            ) : (
                <p className={style.mensajeEstado}>
                    No hay integrantes para mostrar.
                </p>
            )}
        </section>
    )
}

export default Directorio
