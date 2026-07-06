import { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import localPosts from "../data/localPosts";
import "./BlogPost.css";

function BlogPost() {
  const { id } = useParams();
  const location = useLocation();
  const [post, setPost] = useState(location.state?.post || null);

  useEffect(() => {
    if (!post) {
      // Si se entra directo por URL (sin pasar por la lista), buscamos
      // el post en los datos locales por id como respaldo.
      const found =
        localPosts.find((p) => String(p.id) === String(id)) || localPosts[0];
      setPost(found);
    }
  }, [id, post]);

  if (!post) return null;

  const related = localPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <article className="post-page">
      <div className="post-hero">
        <img src={post.image} alt={post.title} />
      </div>

      <div className="container post-layout">
        <div className="post-content">
          <Link to="/blog" className="back-link">
            ← Volver al blog
          </Link>
          <span className="tag">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="post-meta">
            {post.date} · {post.readTime} de lectura
          </p>

          <p className="post-lead">{post.excerpt}</p>
          <p className="post-body">{post.body}</p>

          <blockquote>
            "Entender el porqué de cada propiedad CSS ahorra horas de
            prueba y error."
          </blockquote>

          <p className="post-body">
            Repasar estos conceptos con ejemplos chicos, como los de este
            blog, ayuda a fijarlos mejor que memorizar la sintaxis de
            forma aislada.
          </p>
        </div>

        <aside className="post-sidebar">
          <div className="sidebar-card">
            <h4>Relacionados</h4>
            {related.length === 0 && (
              <p className="muted">No hay artículos relacionados aún.</p>
            )}
            <ul className="related-list">
              {related.map((r) => (
                <li key={r.id}>
                  <Link to={`/blog/${r.id}`} state={{ post: r }}>
                    <img src={r.image} alt={r.title} />
                    <span>{r.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}

export default BlogPost;
