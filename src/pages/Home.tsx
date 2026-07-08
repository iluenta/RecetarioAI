import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { session, signOut } = useAuth();

  return (
    <div className="page">
      <header className="topbar">
        <span className="brand">🏋️ Entreno</span>
        <button className="link" onClick={signOut}>
          Salir
        </button>
      </header>

      <main className="container">
        <p className="muted">Sesión: {session?.user.email}</p>

        <section className="hero">
          <h1>Tus entrenamientos</h1>
          <p className="muted">
            Aún no hay ejercicios. Empieza creando uno o comparte un reel de
            Instagram a esta app.
          </p>
        </section>

        <div className="actions">
          <Link className="btn" to="/share">
            + Nuevo ejercicio desde enlace
          </Link>
        </div>

        <section className="info">
          <h2>Cómo añadir un ejercicio desde Instagram</h2>
          <ol className="muted">
            <li>
              <strong>Android:</strong> en el reel, pulsa "Compartir" y elige
              esta app (debe estar instalada como PWA).
            </li>
            <li>
              <strong>iPhone:</strong> copia el enlace del reel y pégalo en
              "Nuevo ejercicio desde enlace".
            </li>
          </ol>
        </section>
      </main>
    </div>
  );
}
