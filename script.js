// Catálogo de especies
const plantas = [
  {
    id: 1,
    nombre: "Calafate",
    cientifico: "Berberis microphylla",
    zona: "Patagonia",
    disponible: true,
    precio: 12000,
  },
  {
    id: 2,
    nombre: "Arrayán",
    cientifico: "Luma apiculata",
    zona: "Delta",
    disponible: true,
    precio: 18000,
  },
  {
    id: 3,
    nombre: "Ceibo",
    cientifico: "Erythrina crista-galli",
    zona: "Pampa",
    disponible: false,
    precio: 9500,
  },
  {
    id: 4,
    nombre: "Lapacho",
    cientifico: "Handroanthus impetiginosus",
    zona: "Yungas",
    disponible: true,
    precio: 22000,
  },
  {
    id: 5,
    nombre: "Quebracho",
    cientifico: "Schinopsis balansae",
    zona: "Chaco",
    disponible: false,
    precio: 30000,
  },
  {
    id: 6,
    nombre: "Mburucuyá",
    cientifico: "Passiflora caerulea",
    zona: "Misiones",
    disponible: true,
    precio: 14000,
  },
];

// Selección del cont
const contenedor = document.querySelector("#contenedor-plantas");

// Inyección dinámica con innerhtml
plantas.forEach((p) => {
  if (p.disponible) {
    contenedor.innerHTML += `
      <div class="box">
        <h3>${p.nombre}</h3>
        <p class="cientifico">${p.cientifico}</p>
        <p>Zona: ${p.zona}</p>
        <p class="precio">$${p.precio}</p>
        <button onclick="solicitar('${p.nombre}')">Solicitar muestra</button>
      </div>
    `;
  }
});

// Función con alert
function solicitar(nombre) {
  alert(`Solicitud registrada para la especie: ${nombre}`);
}
