import { useState, useEffect } from "react"
import TarjetaContacto from "./TarjetaContacto"
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../firebase/config'

function Directorio () {
    const [personas, setPersonas] = useState([])
    const [error, setError] = useState(null)
    const [cargando, setCargando] = useState(true)

    // useEffect(() => {
    //     fetch('/datos/nosotros.json')
    //         .then((respuesta) => {
    //             if(!respuesta.ok) {
    //                 throw new Error('No se pudo cargar la informacion de nosotros.')
    //             }
    //             return respuesta.json()
    //         })
    //         .then((datos) => {
    //             setPersonas(datos)
    //         })
    //         .catch((error) => {
    //             setError(error.message)
    //         })
    //         .finally(() => {
    //             setCargando(false)
    //         })
    // }, [])

    useEffect(() => {
        const obtenerPersonas = async () => {
            try {
                const consulta = collection(db, 'nosotros')
                const respuesta = await getDocs(consulta)

                const personasObtenidas = respuesta.docs.map((documento) => ({
                    id: documento.id,
                    ...documento.data()
                }))

                setPersonas(personasObtenidas)

            } catch (error) {
                console.error("Error al obtener el directorio de Firestore:", error)
                setError("No se pudieron cargar el directorio.")
            } finally {
                setCargando(false)
            }
        }

        obtenerPersonas()
    }, [])

    if(cargando) {
        return <p>Cargando...</p>
    }
    if(error) {
        return <p>Error: {error}</p>
    }

    return(
        <>
            {personas.map((persona) => (
                <TarjetaContacto key={persona.id} {...persona}/>
            ))}
        </>
    )
}

export default Directorio