# RecetarioAI

App de recetario con IA. Este repositorio parte de una base mínima en HTML, CSS y
JavaScript (sin dependencias ni build) para poder crecer hacia el stack que quieras.

## Estructura

```
RecetarioAI/
├── index.html          # Punto de entrada
├── assets/             # Imágenes y recursos estáticos
└── src/
    ├── css/
    │   └── styles.css  # Estilos
    └── js/
        ├── recetas.js  # Datos de ejemplo (reemplázalos por tu API/IA)
        └── app.js      # Lógica: render y búsqueda de recetas
```

## Cómo ejecutarlo

Al no tener build, basta con abrir `index.html` en el navegador. Para evitar
problemas de rutas, puedes servirlo con un servidor local:

```bash
# Python 3
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## Próximos pasos

- Conectar los datos de `src/js/recetas.js` a una fuente real (API o modelo de IA).
- Añadir vista de detalle de receta.
- Definir el flujo de distribución de APKs si la app tendrá versión Android.
