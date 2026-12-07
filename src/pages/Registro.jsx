
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { doc, setDoc } from 'firebase/firestore'
import { db } from "../firebase/config"
import { useAuth } from "../context/AuthContext"
import style from "./Registro.module.css"

const Registro = () => {
  const [nombre, setNombre] = useState("")
  const [apellido, setApellido] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)

  const navigate = useNavigate()
  const { signup } = useAuth()

  const manejarSubmit = async (evento) => {
    evento.preventDefault()
    setError(null)

    try {
      const credencialUsuario = await signup(email, password)
      const user = credencialUsuario.user

      await setDoc(doc(db, "usuarios", user.uid), {
        nombre: nombre,
        apellido: apellido,
        rol: "usuario",
        email: email
      })

      navigate("/")
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        const quiereLoguearse = window.confirm(
          "Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?"
        )

        if (quiereLoguearse) {
          navigate("/login")
        } else {
          navigate("/")
        }
      } else {
        setError(
          "Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente."
        )
        console.error("Error en el registro:", error.message)
      }
    }
  }

  return (
    <div className={style.contenedorRegistro}>
      <section className={style.tarjetaRegistro}>
        <h2>Crear una nueva cuenta</h2>

        <p className={style.subtitulo}>
          Completá tus datos para registrarte.
        </p>

        <form onSubmit={manejarSubmit} className={style.formulario}>
          <div className={style.grupoCampo}>
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              type="text"
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
              required
            />
          </div>

          <div className={style.grupoCampo}>
            <label htmlFor="apellido">Apellido</label>
            <input
              id="apellido"
              type="text"
              value={apellido}
              onChange={(evento) => setApellido(evento.target.value)}
              required
            />
          </div>

          <div className={style.grupoCampo}>
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(evento) => setEmail(evento.target.value)}
              required
            />
          </div>

          <div className={style.grupoCampo}>
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(evento) => setPassword(evento.target.value)}
              required
              minLength={6}
              placeholder="Mínimo 6 caracteres"
            />
          </div>

          {error && (
            <p className={style.mensajeError}>
              {error}
            </p>
          )}

          <button type="submit" className={style.botonRegistro}>
            Registrarse
          </button>
        </form>

        <p className={style.enlaceLogin}>
          ¿Ya tenés una cuenta? <Link to="/login">Iniciá sesión</Link>
        </p>
      </section>
    </div>
  )
}

export default Registro
