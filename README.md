# NodeBlog — Trabajo Práctico de Desarrollo Web

Aplicación web multiplataforma desarrollada con **React**, **React Router**,
**Axios** y **Bootstrap**, como trabajo práctico de la materia Desarrollo Web.

## Funcionalidades

- Página de bienvenida con botón de ingreso al sitio.
- Blog con listado de artículos (imagen + texto + categoría) y layout de
  múltiples columnas (destacado + grid + sidebar).
- Página de detalle de cada artículo, con relacionados en columna lateral.
- Menú de navegación responsive (hamburguesa en mobile).
- Header fijo (sticky) y footer con múltiples columnas de enlaces.
- Diseño responsive: Flexbox, CSS Grid, positioning y media queries.
- Consumo de datos con Axios (AJAX) desde una API pública
  (JSONPlaceholder), con datos locales de respaldo si la API falla.

## Tecnologías

| Categoría        | Tecnología                          |
|------------------|--------------------------------------|
| Librería UI      | React 19 (Vite)                      |
| Enrutamiento     | React Router DOM                     |
| HTTP / AJAX      | Axios                                |
| Estilos          | Bootstrap 5 + CSS propio (variables, Grid, Flexbox) |
| Tipografía       | Google Fonts (Poppins / Inter)       |

## Estructura del proyecto

```
src/
  components/     Header, Footer (con nav integrado)
  pages/          Welcome, Blog, BlogPost, About
  data/           Datos locales de respaldo para el blog
  App.jsx         Definición de rutas
  main.jsx        Punto de entrada
```

## Cómo correr el proyecto

```bash
npm install
npm run dev       # entorno de desarrollo, http://localhost:5173
npm run build     # build de producción en /dist
npm run preview   # sirve el build de producción
```

## Compatibilidad

Probado en Chrome, Firefox y Edge. Diseño mobile-first con breakpoints en
1000px, 820px y 640px para adaptarse a celulares, tablets y escritorio.
