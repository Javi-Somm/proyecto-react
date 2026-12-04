import { Routes, Route } from "react-router-dom"
import ItemListContainer from "./components/items/ItemListContainer"
import Layout from "./components/layouts/Layout"
import DetalleProducto from "./components/items/DetalleProducto"
import Categorias from "./pages/Categorias"
import Directorio from "./components/items/Directorio"
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import RutaProtegida from "./components/RutaProtegida"
import Panel from "./pages/Panel";
import Carrito from "./pages/Carrito"
import Inicio from './pages/Inicio'

function App() {

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Inicio/>}/>
          <Route path='/carrito' element={<Carrito/>}/>
          <Route path='/productos' element={<ItemListContainer/>}/>
          <Route path="/producto/:id" element={<DetalleProducto/>}/>
          <Route path="/categoria/:idCategoria" element={<Categorias />}/>
          <Route path='/nosotros' element={<Directorio/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/registro" element={<Registro/>}/>
          <Route
            path="/panel"
            element={
              <RutaProtegida rolesPermitidos={['admin']}>
                <Panel/>
              </RutaProtegida>
            }
            />
        </Route>
      </Routes>
    </>  
  )
}

export default App
