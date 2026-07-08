# RecetarioAI · App de entrenamiento personal (familiar)

PWA de entrenamiento para uso familiar. El MVP se centra en el **registro de
entrenamientos**, con una función clave: **compartir un reel de Instagram** desde
el móvil para crear un ejercicio con su vídeo de ejemplo.

- **Frontend:** React + Vite + TypeScript
- **PWA:** `vite-plugin-pwa` (instalable + *share target*)
- **Backend/Auth/BD:** Supabase (Postgres + Auth)

## Estado: Fase 0 — Cimientos ✅

- [x] Scaffold React + Vite + PWA instalable
- [x] Login/registro con Supabase (multiusuario para la familia)
- [x] Esquema de datos base (`exercises`, `workouts`, `workout_sets`) con RLS
- [x] Ruta `/share` que recibe reels compartidos (Android) y admite pegar enlace (iPhone)
- [x] Vista previa del reel incrustado (Instagram embed)

## Puesta en marcha

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar Supabase
1. Crea un proyecto gratis en <https://supabase.com>.
2. En **SQL Editor**, ejecuta el contenido de [`supabase/schema.sql`](supabase/schema.sql).
3. Copia las claves en un archivo `.env` (usa `.env.example` como plantilla):
   ```
   VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
   VITE_SUPABASE_ANON_KEY=tu-clave-anon
   ```

### 3. Arrancar en local
```bash
npm run dev
```

### 4. Compilar para producción
```bash
npm run build && npm run preview
```

## Flujo "compartir desde Instagram"

- **Android:** instala la app como PWA (Chrome → "Añadir a pantalla de inicio").
  En un reel, pulsa **Compartir → Entreno**. La app abre `/share` con el enlace y
  crea el ejercicio con el reel incrustado.
- **iPhone (iOS no soporta share target):** copia el enlace del reel y pégalo en
  **"Nuevo ejercicio desde enlace"**. (Más adelante se puede añadir un Atajo de iOS.)

> Nota: por los términos de Instagram, la app **no descarga** el vídeo; guarda el
> enlace y lo muestra **incrustado** (funciona con reels/publicaciones públicas).

## Roadmap

- **Fase 0 – Cimientos** ✅ (este commit)
- **Fase 1 – MVP registro de entrenamientos:** listado de ejercicios, registrar
  sesiones con series (reps/peso) e historial.
- **Fase 2 – IA:** generar ejercicios/rutinas a partir del material disponible.
- **Fase 3 – Nutrición/calorías:** entrada manual → base externa (Open Food Facts)
  → estimación por IA.
- **Fase 4 – Progreso y dieta:** peso, medidas, gráficas y planificación.

## Estructura

```
RecetarioAI/
├── index.html
├── vite.config.ts          # Config Vite + PWA (manifest y share_target)
├── supabase/schema.sql     # Tablas + RLS
└── src/
    ├── lib/                # supabase, tipos, utilidades de share
    ├── context/            # AuthContext (sesión)
    └── pages/              # Login, Home, Share
```
