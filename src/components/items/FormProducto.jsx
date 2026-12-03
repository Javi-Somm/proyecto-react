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
        <form onSubmit={manejarEnvio} noValidate>
            <div>
                <label>Nombre del producto:</label>
                <input
                    name="nombre"
                    type="text"
                    value={datosForm.nombre}
                    onChange={manejarCambio}
                    required
                />
                {errores.nombre && <span>{errores.nombre}</span>}
            </div>

            <div>
                <label>Precio (AR$):</label>
                <input
                    name="precio"
                    type="number"
                    min="1"
                    value={datosForm.precio}
                    onChange={manejarCambio}
                    required
                />
                {errores.precio && <span>{errores.precio}</span>}
            </div>

            <div>
                <label>Descripción:</label>
                <textarea
                    name="descripcion"
                    value={datosForm.descripcion}
                    onChange={manejarCambio}
                    required
                />
                {errores.descripcion && <span>{errores.descripcion}</span>}
            </div>

            <div>
                <label>Categoría:</label>
                <select
                    name="categoria"
                    value={datosForm.categoria || ""}
                    onChange={manejarCambio}
                    required
        >
                    <option value="" disabled>Selecciona una categoría:</option>
                    <option value="Coleccionismo">Coleccionismo</option>
                    <option value="Decoración">Decoración</option>
                    <option value="Vajilla">Vajilla</option>
                    <option value="Cristalería">Cristalería</option>
                    <option value="Muebles">Muebles</option>
                    <option value="Cubertería">Cubertería</option>
                </select>
                {errores.categoria && <span>{errores.categoria}</span>}
            </div>

            <div>
                <label>Stock:</label>
                <input
                    name="stock"
                    type="number"
                    min="0"
                    step="1"
                    value={datosForm.stock}
                    onChange={manejarCambio}
                    required
                />
                {errores.stock && <span>{errores.stock}</span>}
            </div>

            <div>
                <label>Imagen:</label>
                <input
                    name="imagen"
                    type="file"
                    accept="image/*"
                    onChange={manejarCambioImagen}
                    required
                />
                {errores.imagen && <span>{errores.imagen}</span>}
                
                {esEdicion && datosForm.imagen && (
                    <div>
                        <span>Imagen actual:</span>
                        <br />
                        <img src={datosForm.imagen} alt="Vista previa"/>
                    </div>
                )}
            </div>

            <button type="submit" disabled={cargando}>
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