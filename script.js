const jsonPersona = '{"nombre":"Luis","edad":30}';
const persona = JSON.parse(jsonPersona);
persona.edad = 31;
const jsonActualizado = JSON.stringify(persona);
document.getElementById("resultado").textContent = jsonActualizado;
