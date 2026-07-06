import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import localPosts from "../data/localPosts";
import "./Blog.css";

const CATEGORIES = ["Todas", "CSS", "JavaScript", "React", "UX/UI"];

function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("Todas");

  useEffect(() => {
    let isMounted = true;

    async function fetchPosts() {
      try {
        // Ejemplo de AJAX real con Axios contra una API pública.
        // Se usa para traer texto adicional; si falla, se recurre a los
        // posts locales para que el blog nunca quede vacío.
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/posts?_limit=6"
        );

        if (isMounted) {
          const merged = response.data.map((item, index) => {
            const fallback = localPosts[index % localPosts.length];
            return {
              id: item.id,
              title: fallback.title,
              category: fallback.category,
              excerpt: fallback.excerpt,
              body: fallback.body,
              image: fallback.image,
              readTime: fallback.readTime,
              date: fallback.date,
              apiTitle: item.title,
            };
          });
          setPosts(merged);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            "No se pudo conectar con la API externa. Mostrando contenido local."
          );
          setPosts(localPosts);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchPosts();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredPosts = useMemo(() => {
    if (category === "Todas") return posts;
    return posts.filter((p) => p.category === category);
  }, [posts, category]);

  const featured = filteredPosts[0];
  const rest = filteredPosts.slice(1);

  return (
    <div className="blog-page">
      <section className="blog-hero">
        <div className="container">
          <span className="eyebrow">Blog</span>
          <h1>Notas sobre desarrollo web</h1>
          <p>
            Apuntes cortos sobre HTML, CSS, JavaScript y React, pensados
            como repaso rápido antes del examen.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="category-filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-chip ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {error && <p className="fetch-notice">{error}</p>}

        {loading ? (
          <p className="loading-text">Cargando artículos…</p>
        ) : (
          <div className="blog-layout">
            <div className="blog-main">
              {featured && (
                <Link
                  to={`/blog/${featured.id}`}
                  className="featured-card"
                  state={{ post: featured }}
                >
                  <img src={featured.image} alt={featured.title} />
                  <div className="featured-body">
                    <span className="tag">{featured.category}</span>
                    <h2>{featured.title}</h2>
                    <p>{featured.excerpt}</p>
                    <span className="meta">
                      {featured.date} · {featured.readTime} de lectura
                    </span>
                  </div>
                </Link>
              )}

              <div className="post-grid">
                {rest.map((post) => (
                  <Link
                    to={`/blog/${post.id}`}
                    key={post.id}
                    className="post-card"
                    state={{ post }}
                  >
                    <img src={post.image} alt={post.title} />
                    <div className="post-card-body">
                      <span className="tag">{post.category}</span>
                      <h3>{post.title}</h3>
                      <p>{post.excerpt}</p>
                      <span className="meta">
                        {post.date} · {post.readTime}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <aside className="blog-sidebar">
              <div className="sidebar-card">
                <h4>Sobre este blog</h4>
                <p>
                  Contenido de ejemplo generado para el trabajo práctico de
                  Desarrollo Web, combinando datos locales con una llamada
                  Axios a una API pública.
                </p>
              </div>
              <div className="sidebar-card">
                <h4>Categorías</h4>
                <ul>
                  {CATEGORIES.filter((c) => c !== "Todas").map((c) => (
                    <li key={c}>
                      <button
                        className="link-btn"
                        onClick={() => setCategory(c)}
                      >
                        {c}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sidebar-card highlight-card">
                <h4>Stack utilizado</h4>
                <p>React · React Router · Axios · Bootstrap</p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

export default Blog;
