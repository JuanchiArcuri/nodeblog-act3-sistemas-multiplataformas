// Datos de respaldo utilizados si la API externa (JSONPlaceholder) no responde.
// Cada post incluye imagen, texto, categoría y tiempo de lectura para enriquecer
// el layout de columnas del blog.
const localPosts = [
  {
    id: 1,
    title: "Flexbox vs Grid: cuándo usar cada uno",
    category: "CSS",
    excerpt:
      "Flexbox ordena en una dimensión, Grid en dos. Repasamos casos reales para no dudar más a la hora de maquetar.",
    body:
      "Flexbox fue pensado para distribuir elementos en una sola dirección (fila o columna), ideal para barras de navegación, tarjetas alineadas o formularios. Grid, en cambio, permite definir filas y columnas al mismo tiempo, lo que lo vuelve perfecto para layouts completos de página, como este mismo blog. Una buena práctica es combinar ambos: Grid para la estructura general y Flexbox para alinear el contenido interno de cada bloque.",
    image: "https://picsum.photos/seed/flexgrid/800/500",
    readTime: "4 min",
    date: "2026-05-12",
  },
  {
    id: 2,
    title: "Media Queries: diseño responsive sin dolores de cabeza",
    category: "CSS",
    excerpt:
      "Los breakpoints correctos son los que dependen del contenido, no del dispositivo. Guía práctica para exámenes y proyectos reales.",
    body:
      "En vez de apuntar a medidas de dispositivos específicos, conviene definir los breakpoints en el punto donde el diseño 'se rompe'. Un enfoque mobile-first, escribiendo primero los estilos para pantallas chicas y luego ampliando con min-width, simplifica el mantenimiento del CSS y reduce la cantidad de reglas duplicadas.",
    image: "https://picsum.photos/seed/mediaqueries/800/500",
    readTime: "5 min",
    date: "2026-05-20",
  },
  {
    id: 3,
    title: "Positioning en CSS: static, relative, absolute y fixed",
    category: "CSS",
    excerpt:
      "Entender el contexto de posicionamiento evita el clásico 'por qué esto no se mueve como yo quiero'.",
    body:
      "El valor 'relative' no saca al elemento del flujo normal, pero habilita que sus hijos 'absolute' se posicionen en base a él. 'Fixed' se ancla a la ventana del navegador, ideal para headers pegajosos. 'Sticky' combina lo mejor de ambos mundos: se comporta como relative hasta que se alcanza un umbral de scroll, y ahí pasa a fixed.",
    image: "https://picsum.photos/seed/positioning/800/500",
    readTime: "6 min",
    date: "2026-06-02",
  },
  {
    id: 4,
    title: "AJAX y Axios: consumiendo APIs sin recargar la página",
    category: "JavaScript",
    excerpt:
      "La base de toda app moderna: pedir datos al servidor en segundo plano y actualizar el DOM sin refrescar.",
    body:
      "AJAX (Asynchronous JavaScript And XML) es el concepto detrás de cualquier fetch a un servidor sin recargar la página. Axios es una librería que simplifica ese trabajo respecto al fetch nativo: maneja JSON automáticamente, permite interceptores y cancela pedidos con facilidad. En esta misma aplicación, la página de blog usa Axios para traer los posts desde una API externa.",
    image: "https://picsum.photos/seed/axios/800/500",
    readTime: "5 min",
    date: "2026-06-10",
  },
  {
    id: 5,
    title: "React Router: navegación sin recargar el navegador",
    category: "React",
    excerpt:
      "Cómo pasar de un sitio de una sola página estática a una app con múltiples vistas y URLs propias.",
    body:
      "React Router permite definir rutas dentro de una Single Page Application, de forma que cada 'página' tenga su propia URL, se pueda compartir el enlace y funcione el botón de atrás del navegador, aunque en realidad nunca se recarga el documento HTML. Componentes como BrowserRouter, Routes, Route y Link son la base de cualquier proyecto React con múltiples secciones.",
    image: "https://picsum.photos/seed/reactrouter/800/500",
    readTime: "7 min",
    date: "2026-06-18",
  },
  {
    id: 6,
    title: "Mobile first: diseñar de adentro hacia afuera",
    category: "UX/UI",
    excerpt:
      "Empezar por la pantalla más chica obliga a priorizar contenido, algo que después se agradece en cualquier tamaño.",
    body:
      "Diseñar primero la versión mobile fuerza a tomar decisiones sobre qué es realmente importante mostrar, ya que el espacio es limitado. Luego, a medida que se dispone de más ancho de pantalla (tablets, notebooks, monitores grandes), se van agregando columnas, imágenes más grandes o navegación expandida, en vez de recortar contenido de una versión de escritorio pensada sin restricciones.",
    image: "https://picsum.photos/seed/mobilefirst/800/500",
    readTime: "4 min",
    date: "2026-06-25",
  },
];

export default localPosts;
