const cadenaJSON = '{"nombre":"Ana","edad":25,"ciudad":"Arequipa"}';

const objeto = JSON.parse(cadenaJSON);

document.getElementById("resultado").textContent = objeto.nombre;
