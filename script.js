const jsonLibros = `
[
  { "titulo": "El Principito", "autor": "Antoine de Saint-Exupéry" },
  { "titulo": "Cien Años de Soledad", "autor": "Gabriel García Márquez" },
  { "titulo": "1984", "autor": "George Orwell" }
]
`;
const libros = JSON.parse(jsonLibros);
const tbody = document.getElementById("tbody18");
libros.forEach(libro => {
  const tr = document.createElement("tr");
  const tdTitulo = document.createElement("td");
  const tdAutor = document.createElement("td");
  tdTitulo.textContent = libro.titulo;
  tdAutor.textContent = libro.autor;
  tr.appendChild(tdTitulo);
  tr.appendChild(tdAutor);
  tbody.appendChild(tr);
});
