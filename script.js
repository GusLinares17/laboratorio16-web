const jsonTareas = `
[
  { "titulo": "Hacer la cama", "completada": true },
  { "titulo": "Estudiar JavaScript", "completada": false },
  { "titulo": "Lavar platos", "completada": true }
]
`;
const tareas = JSON.parse(jsonTareas);
const lista = document.getElementById("lista21");
tareas.forEach(tarea => {
  const li = document.createElement("li");
  li.textContent = tarea.titulo;

  if (tarea.completada) {
    li.classList.add("completada");
  } else {
    li.classList.add("no-completada");
  }
  lista.appendChild(li);
});
