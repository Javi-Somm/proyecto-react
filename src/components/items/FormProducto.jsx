
import style from './FormProducto.module.css'

function FormProducto({
    manejarCambio,
    manejarEnvio,
    manejarCambioImagen,
    datosForm,
    cargando,
    esEdicion,
    errores = {}
}) {
    return (
        <form onSubmit={manejarEnvio} noValidate className={style.formulario}>

            <div className={style.grupoCampo}>
                <label htmlFor="nombre">Nombre del producto:</label>
                <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    value={datosForm.nombre}
                    onChange={manejarCambio}
                    required
                />
                {errores.nombre && (
                    <span className={style.error}>{errores.nombre}</span>
                )}
            </div>

            <div className={style.grupoCampo}>
                <label htmlFor="precio">Precio (AR$):</label>
                <input
                    id="precio"
                    name="precio"
                    type="number"
                    min="1"
                    value={datosForm.precio}
                    onChange={manejarCambio}
                    required
                />
                {errores.precio && (
                    <span className={style.error}>{errores.precio}</span>
                )}
            </div>

            <div className={style.grupoCampo}>
                <label htmlFor="descripcion">Descripción:</label>
                <textarea
                    id="descripcion"
                    name="descripcion"
                    value={datosForm.descripcion}
                    onChange={manejarCambio}
                    required
                    rows="4"
                />
                {errores.descripcion && (
                    <span className={style.error}>{errores.descripcion}</span>
                )}
            </div>

            <div className={style.grupoCampo}>
                <label htmlFor="categoria">Categoría:</label>
                <select
                    id="categoria"
                    name="categoria"
                    value={datosForm.categoria || ""}
                    onChange={manejarCambio}
                    required
                >
                    <option value="" disabled>
                        Seleccioná una categoría
                    </option>
                    <option value="Coleccionismo">Coleccionismo</option>
                    <option value="Decoración">Decoración</option>
                    <option value="Vajilla">Vajilla</option>
                    <option value="Cristalería">Cristalería</option>
                    <option value="Muebles">Muebles</option>
                    <option value="Cubertería">Cubertería</option>
                </select>
                {errores.categoria && (
                    <span className={style.error}>{errores.categoria}</span>
                )}
            </div>

            <div className={style.grupoCampo}>
                <label htmlFor="stock">Stock:</label>
                <input
                    id="stock"
                    name="stock"
                    type="number"
                    min="0"
                    step="1"
                    value={datosForm.stock}
                    onChange={manejarCambio}
                    required
                />
                {errores.stock && (
                    <span className={style.error}>{errores.stock}</span>
                )}
            </div>

            <div className={style.grupoCampo}>
                <label htmlFor="imagen">Imagen del producto:</label>
                <input
                    id="imagen"
                    name="imagen"
                    type="file"
                    accept="image/*"
                    onChange={manejarCambioImagen}
                    required={!esEdicion}
                    className={style.inputArchivo}
                />

                {errores.imagen && (
                    <span className={style.error}>{errores.imagen}</span>
                )}

                {esEdicion && datosForm.imagen && (
                    <div className={style.vistaPrevia}>
                        <span>Imagen actual:</span>
                        <img
                            src={datosForm.imagen}
                            alt="Imagen actual del producto"
                        />
                    </div>
                )}
            </div>

            <button
                type="submit"
                disabled={cargando}
                className={style.botonGuardar}
            >
                {cargando
                    ? "Guardando..."
                    : esEdicion
                    ? "Guardar Cambios"
                    : "Crear Producto"}
            </button>

        </form>
    )
}

export default FormProducto
