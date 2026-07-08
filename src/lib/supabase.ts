import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/** true cuando las variables de entorno de Supabase están configuradas. */
export const isSupabaseConfigured = Boolean(url && anonKey);

if (!isSupabaseConfigured) {
  // No lanzamos error para que la app arranque en modo "sin configurar"
  // y podamos mostrar instrucciones al usuario.
  console.warn(
    "Supabase no está configurado. Copia .env.example a .env y rellena las claves."
  );
}

export const supabase = createClient(
  url ?? "http://localhost",
  anonKey ?? "public-anon-key"
);
