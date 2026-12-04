const salas = [
  { id: 1, nombre: "Sala Azul",  piso: "Piso 1", max: 4, libre: true },
  { id: 2, nombre: "Sala Verde", piso: "Piso 1", max: 6, libre: false },
  { id: 3, nombre: "Sala Roja",  piso: "Piso 2", max: 3, libre: true },
  { id: 4, nombre: "Sala Gris",  piso: "Piso 2", max: 8, libre: true }
];
let salaElegida = null;
let reserva = null;

const $ = (id) => document.getElementById(id);

function ir(n) {
  $("pasos").classList.toggle("oculto", n === 0);
  document.querySelectorAll(".pantalla").forEach(p => p.classList.remove("activa"));
  $("pantalla" + n).classList.add("activa");
  document.querySelectorAll(".paso").forEach(p => {
    const num = Number(p.dataset.paso);
    p.classList.toggle("activo", num === n);
    p.classList.toggle("hecho", num < n);
  });
  window.scrollTo(0, 0);
}

function pintarSalas() {
  $("listaSalas").innerHTML = salas.map(s => `
    <li><button class="sala" data-id="${s.id}" ${s.libre ? "" : "disabled"}>
      <span><strong>${s.nombre}</strong><small>${s.piso} · hasta ${s.max} personas</small></span>
      <span class="estado">${s.libre ? "Disponible" : "Ocupada"}</span>
    </button></li>`).join("");
}

$("listaSalas").addEventListener("click", (e) => {
  const b = e.target.closest(".sala");
  if (!b || b.disabled) return;
  salaElegida = salas.find(s => s.id === Number(b.dataset.id));
  $("nombreSala").textContent = salaElegida.nombre;
  $("maxPersonas").textContent = salaElegida.max;
  $("personas").max = salaElegida.max;
  ir(2);
});

document.querySelectorAll("[data-ir]").forEach(b =>
  b.addEventListener("click", () => ir(Number(b.dataset.ir))));

function marcar(campo, errId, msg) {
  $(errId).textContent = msg;
  $(campo).classList.toggle("invalido", !!msg);
  return !msg;
}

$("formulario").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = $("nombre").value.trim();
  const apellidos = $("apellidos").value.trim();
  const hora = $("hora").value;
  const n = Number($("personas").value);

  const okNombre = marcar("nombre", "errNombre", nombre.length < 2 ? "Escribe tu nombre." : "");
  const okApellidos = marcar("apellidos", "errApellidos", apellidos.length < 2 ? "Escribe tus apellidos." : "");
  const okHora = marcar("hora", "errHora", !hora ? "Elige una hora de inicio." : "");
  const okPers = marcar("personas", "errPersonas",
    (!n || n < 1 || n > salaElegida.max) ? `Indica entre 1 y ${salaElegida.max} personas.` : "");

  if (!(okNombre && okApellidos && okHora && okPers)) return;

  reserva = { sala: salaElegida.nombre, nombre: nombre + " " + apellidos, hora, personas: n };
  $("resumen").innerHTML = `
    <div><dt>Sala</dt><dd>${reserva.sala}</dd></div>
    <div><dt>Hora</dt><dd>${reserva.hora}</dd></div>
    <div><dt>A nombre de</dt><dd>${reserva.nombre.replace(/</g, "&lt;")}</dd></div>
    <div><dt>Personas</dt><dd>${reserva.personas}</dd></div>`;
  salaElegida.libre = false;
  ir(3);
});

function reiniciar() {
  $("formulario").reset();
  ["nombre", "apellidos", "hora", "personas"].forEach(c => $(c).classList.remove("invalido"));
  ["errNombre", "errApellidos", "errHora", "errPersonas"].forEach(e => $(e).textContent = "");
  pintarSalas();
  ir(0);
}
$("btnNueva").addEventListener("click", reiniciar);
$("btnCancelar").addEventListener("click", () => {
  if (reserva) salas.find(s => s.nombre === reserva.sala).libre = true;
  reiniciar();
});

pintarSalas();

$("btnReservar").addEventListener("click", () => ir(1));
