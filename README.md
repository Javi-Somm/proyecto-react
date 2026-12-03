Tienda de Antigüedades

Aplicación web de comercio electrónico desarrollada con React como proyecto final del curso de Front-End. La tienda permite explorar un catálogo de antigüedades, consultar detalles de productos, realizar búsquedas, filtrar por categorías y gestionar un carrito de compras.

Tecnologías utilizadas

React 19: desarrollo de la interfaz.

Vite: entorno de desarrollo y compilación.

JavaScript: lógica de la aplicación.

React Router DOM: navegación entre páginas.

Firebase Authentication: registro e inicio de sesión.

Cloud Firestore: almacenamiento de productos, usuarios y contactos.

CSS Modules y CSS: estilos de los componentes.

ImgBB: alojamiento de imágenes de productos.

Funcionalidades

Catálogo de productos

Visualización de productos almacenados en Firestore.

Consulta del detalle individual de cada producto.

Búsqueda de productos por nombre.

Filtrado por categorías.

Paginación de resultados.

Carrito de compras

Agregar productos al carrito.

Incrementar y decrementar cantidades.

Eliminar productos.

Vaciar el carrito.

Calcular el importe total.

Usuarios y autenticación

Registro de nuevos usuarios.

Inicio y cierre de sesión.

Autenticación mediante Firebase.

Diferenciación de roles de usuario y administrador.

Panel de administración

Acceso restringido a usuarios con rol de administrador.

Alta de productos.

Edición de productos existentes.

Eliminación de productos.

Carga de imágenes mediante ImgBB.

Sección Nosotros

Visualización de información de contacto almacenada en Firestore.

Requisitos previos

Para ejecutar el proyecto localmente se necesita:

Node.js

pnpm

Una cuenta y un proyecto configurado en Firebase.

Una cuenta y una API Key de ImgBB.

Instalación

Clonar el repositorio:

git clone URL_DEL_REPOSITORIO

Ingresar a la carpeta del proyecto:

cd NOMBRE_DEL_PROYECTO

Instalar las dependencias:

pnpm install

Crear un archivo .env en la raíz del proyecto, tomando como referencia .env.example.

Completar las variables de entorno con los datos correspondientes de Firebase e ImgBB.

Iniciar el servidor de desarrollo:

pnpm run dev

En Windows PowerShell, si es necesario, se pueden utilizar los comandos pnpm.cmd install y pnpm.cmd run dev.

Variables de entorno

El proyecto utiliza las siguientes variables:

VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_IMGBB_API_KEY=

Los valores deben obtenerse desde las respectivas configuraciones de Firebase e ImgBB.

El archivo .env no debe subirse al repositorio. Se incluye .env.example como referencia para configurar el proyecto en otro equipo.

Importante: las variables con prefijo VITE_ quedan incorporadas al código del navegador durante la compilación. No deben considerarse secretos privados. La seguridad de Firebase debe garantizarse mediante reglas de Firestore y los permisos correspondientes.

Base de datos

El proyecto utiliza Cloud Firestore para almacenar la información de la aplicación.

Colecciones principales:

productos: información del catálogo.

usuarios: información y roles de los usuarios.

nosotros: información de contacto.

La configuración de Firebase y las reglas de seguridad deben estar correctamente establecidas para que la aplicación funcione.

Compilación

Para generar la versión de producción:

pnpm run build

Para probar localmente la versión compilada:

pnpm run preview

Los archivos generados se encuentran en la carpeta dist.

Despliegue

El proyecto está preparado para su despliegue en Netlify.

Se deben configurar las variables de entorno necesarias en el panel de Netlify y utilizar:

Build command: pnpm run build

Publish directory: dist

También debe configurarse la redirección de rutas para que React Router funcione correctamente al acceder directamente a las páginas internas.

Autor

Proyecto desarrollado como trabajo práctico del curso de Front-End.
