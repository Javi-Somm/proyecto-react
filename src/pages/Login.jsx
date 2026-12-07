
import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import style from "./Login.module.css"

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const { login } = useAuth()

  const manejarLogin = async (evento) => {
    evento.preventDefault()
    try {
      await login(email, password)
      alert("¡Inicio de sesión exitoso!")
      navigate("/")
    } catch (error) {
      console.error("Error en el login:", error.code, error.message)
      alert("Error: " + error.message)
    }
  }

  return (
    <div className={style.contenedorLogin}>
      <section className={style.tarjetaLogin}>
        <h2>Iniciar Sesión</h2>

        <p className={style.subtitulo}>
          Ingresá a tu cuenta para continuar.
        </p>

        <form onSubmit={manejarLogin} className={style.formulario}>
          <div className={style.grupoCampo}>
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              placeholder="Tu correo electrónico"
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
              placeholder="Tu contraseña"
              value={password}
              onChange={(evento) => setPassword(evento.target.value)}
              required
            />
          </div>

          <button type="submit" className={style.botonIngresar}>
            Ingresar
          </button>
        </form>

        <p className={style.enlaceRegistro}>
          ¿Todavía no tenés una cuenta? <Link to="/registro">Registrate</Link>
        </p>
      </section>
    </div>
  )
}

export default Login
