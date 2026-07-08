import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import {
  readSharedContent,
  extractVideoUrl,
  toInstagramEmbedUrl,
} from "../lib/share";

export default function Share() {
  const location = useLocation();
  const navigate = useNavigate();
  const { session } = useAuth();

  // Prefill desde el share target (Android) si venimos con parámetros.
  const initialUrl = useMemo(() => {
    const shared = readSharedContent(location.search);
    return extractVideoUrl(shared) ?? "";
  }, [location.search]);

  const [videoUrl, setVideoUrl] = useState(initialUrl);
  const [name, setName] = useState("");
  const [muscleGroup, setMuscleGroup] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    setVideoUrl(initialUrl);
  }, [initialUrl]);

  const embedUrl = videoUrl ? toInstagramEmbedUrl(videoUrl) : null;

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured) {
      setMsg("Configura Supabase (.env) para guardar ejercicios.");
      return;
    }
    setSaving(true);
    setMsg(null);
    const { error } = await supabase.from("exercises").insert({
      user_id: session?.user.id,
      name,
      muscle_group: muscleGroup || null,
      notes: notes || null,
      video_url: videoUrl || null,
    });
    setSaving(false);
    if (error) {
      setMsg(error.message);
      return;
    }
    navigate("/");
  }

  return (
    <div className="page">
      <header className="topbar">
        <button className="link" onClick={() => navigate("/")}>
          ← Volver
        </button>
        <span className="brand">Nuevo ejercicio</span>
        <span />
      </header>

      <main className="container">
        <form onSubmit={handleSave} className="form">
          <label>
            Enlace del reel / vídeo
            <input
              type="url"
              placeholder="https://www.instagram.com/reel/..."
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
            />
          </label>

          {embedUrl && (
            <div className="embed">
              <iframe
                title="Vídeo de ejemplo"
                src={embedUrl}
                allowFullScreen
                loading="lazy"
              />
            </div>
          )}

          <label>
            Nombre del ejercicio
            <input
              type="text"
              placeholder="Ej. Press banca"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Grupo muscular
            <input
              type="text"
              placeholder="Ej. Pecho"
              value={muscleGroup}
              onChange={(e) => setMuscleGroup(e.target.value)}
            />
          </label>
          <label>
            Notas
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>

          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Guardando..." : "Guardar ejercicio"}
          </button>
        </form>

        {msg && <p className="banner">{msg}</p>}
      </main>
    </div>
  );
}
