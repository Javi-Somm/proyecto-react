import style from "./TarjetaContacto.module.css"

function TarjetaContacto({ foto, nombre, puesto, email }) {
    return (
        <article className={style.tarjetaContacto}>
            <div className={style.contenedorImagen}>
                <img src={foto} alt={nombre} />
            </div>

            <div className={style.informacion}>
                <h3>{nombre}</h3>
                <p className={style.puesto}>{puesto}</p>
                <a href={`mailto:${email}`} className={style.email}>
                    {email}
                </a>
            </div>
        </article>
    )
}

export default TarjetaContacto
