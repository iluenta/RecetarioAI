// Lógica de la app: renderiza recetas y filtra por búsqueda.
const lista = document.getElementById("lista-recetas");
const buscador = document.getElementById("buscador");

function crearTarjeta(receta) {
  const tags = receta.tags.map((t) => `<span class="tag">${t}</span>`).join("");
  return `
    <article class="card">
      <h3>${receta.nombre}</h3>
      <p class="card__meta">⏱️ ${receta.tiempo} · ${receta.dificultad}</p>
      <div class="card__tags">${tags}</div>
    </article>
  `;
}

function render(recetas) {
  if (recetas.length === 0) {
    lista.innerHTML = `<p class="empty">No se encontraron recetas.</p>`;
    return;
  }
  lista.innerHTML = recetas.map(crearTarjeta).join("");
}

function filtrar(termino) {
  const q = termino.trim().toLowerCase();
  if (!q) return RECETAS;
  return RECETAS.filter((r) => {
    const enNombre = r.nombre.toLowerCase().includes(q);
    const enIngredientes = r.ingredientes.some((i) => i.toLowerCase().includes(q));
    return enNombre || enIngredientes;
  });
}

buscador.addEventListener("input", (e) => {
  render(filtrar(e.target.value));
});

// Render inicial
render(RECETAS);
