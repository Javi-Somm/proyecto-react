# Tienda de Antigüedades

Aplicación web de comercio electrónico desarrollada con React como proyecto final del curso de Front-End.

La tienda permite explorar un catálogo de antigüedades, consultar detalles de productos, realizar búsquedas, filtrar por categorías y gestionar un carrito de compras.

**Sitio web:** https://talentotech-react-sommer.netlify.app/

## Tecnologías utilizadas

- **React 19:** desarrollo de la interfaz.
- **Vite:** entorno de desarrollo y compilación.
- **JavaScript:** lógica de la aplicación.
- **React Router DOM:** navegación entre páginas.
- **Firebase Authentication:** registro e inicio de sesión.
- **Cloud Firestore:** almacenamiento de productos, usuarios y contactos.
- **CSS Modules y CSS:** estilos de los componentes.
- **ImgBB:** alojamiento de imágenes de productos.

## Funcionalidades

### Catálogo de productos

- Visualización de productos almacenados en Firestore.
- Consulta del detalle individual de cada producto.
- Búsqueda de productos por nombre.
- Filtrado por categorías.
- Paginación de resultados.

### Carrito de compras

- Agregar productos al carrito.
- Incrementar y decrementar cantidades.
- Eliminar productos.
- Vaciar el carrito.
- Calcular el importe total.

### Usuarios y autenticación

- Registro de nuevos usuarios.
- Inicio y cierre de sesión.
- Autenticación mediante Firebase.
- Diferenciación de roles de usuario y administrador.

### Panel de administración

- Acceso restringido a usuarios con rol de administrador.
- Alta de productos.
- Edición de productos existentes.
- Eliminación de productos.
- Carga de imágenes mediante ImgBB.

### Sección Nosotros

- Visualización de información de contacto almacenada en Firestore.

## Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js.
- pnpm.
- Una cuenta y un proyecto configurado en Firebase.
- Una cuenta y una API Key de ImgBB.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Javi-Somm/proyecto-react.git
```

Ingresar a la carpeta del proyecto:

```bash
cd proyecto-react
```

Instalar las dependencias:

```bash
pnpm install
```

Crear un archivo `.env.local` en la raíz del proyecto, tomando como referencia `.env.example`.

Completar las variables de entorno con los datos correspondientes de Firebase e ImgBB.

Iniciar el servidor de desarrollo:

```bash
pnpm run dev
```

En Windows PowerShell, si es necesario, se pueden utilizar los comandos:

```powershell
pnpm.cmd install
pnpm.cmd run dev
```

## Variables de entorno

El proyecto utiliza las siguientes variables:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_IMGBB_API_KEY=
```

Los valores deben obtenerse desde las respectivas configuraciones de Firebase e ImgBB.

El archivo `.env.local` no debe subirse al repositorio. Se incluye `.env.example` como referencia para configurar el proyecto en otro equipo.

**Importante:** las variables con prefijo `VITE_` quedan incorporadas al código del navegador durante la compilación. No deben considerarse secretos privados. La seguridad de Firebase debe garantizarse mediante reglas de Firestore y los permisos correspondientes.

## Base de datos

El proyecto utiliza Cloud Firestore para almacenar la información de la aplicación.

Colecciones principales:

- `productos`: información del catálogo.
- `usuarios`: información y roles de los usuarios.
- `nosotros`: información de contacto.

La configuración de Firebase y las reglas de seguridad deben estar correctamente establecidas para que la aplicación funcione.

Para utilizar Firebase Authentication desde el sitio desplegado, el dominio de Netlify debe estar incluido entre los dominios autorizados de Firebase.

## Compilación

Para generar la versión de producción:

```bash
pnpm run build
```

Para probar localmente la versión compilada:

```bash
pnpm run preview
```

Los archivos generados se encuentran en la carpeta `dist`.

## Despliegue

El proyecto está desplegado en **Netlify** y conectado al repositorio de GitHub.

**Sitio publicado:** https://talentotech-react-sommer.netlify.app/

Configuración de compilación:

- **Branch:** `main`
- **Build command:** `pnpm run build`
- **Publish directory:** `dist`

Las variables de entorno necesarias deben configurarse desde el panel de Netlify.

El despliegue incluye el archivo `public/_redirects`, necesario para que React Router gestione correctamente las rutas internas al acceder directamente a las páginas o actualizar el navegador.

Los cambios enviados a la rama `main` de GitHub se despliegan automáticamente mediante Netlify.

## Autor

Proyecto desarrollado como trabajo práctico del curso de Front-End React de Talento Tech.
Javier Sommer.