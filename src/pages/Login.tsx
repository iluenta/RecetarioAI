import { useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMsg("Cuenta creada. Revisa tu correo si se pide confirmación.");
      }
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Error al autenticar");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth">
      <div className="card auth__card">
        <h1 className="auth__title">🏋️ RecetarioAI</h1>
        <p className="muted">Entrenamiento personal en familia</p>

        {!isSupabaseConfigured && (
          <p className="banner">
            ⚠️ Supabase no está configurado. Copia <code>.env.example</code> a{" "}
            <code>.env</code> y añade tus claves para poder iniciar sesión.
          </p>
        )}

        <form onSubmit={handleSubmit} className="form">
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label>
            Contraseña
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </label>
          <button className="btn" type="submit" disabled={loading}>
            {loading
              ? "..."
              : mode === "login"
                ? "Iniciar sesión"
                : "Crear cuenta"}
          </button>
        </form>

        {msg && <p className="banner">{msg}</p>}

        <button
          className="link"
          onClick={() => setMode(mode === "login" ? "signup" : "login")}
        >
          {mode === "login"
            ? "¿No tienes cuenta? Crear una"
            : "¿Ya tienes cuenta? Inicia sesión"}
        </button>
      </div>
    </div>
  );
}
