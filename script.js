import { db, doc, getDoc } from "./firebase.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id") || "001";

let mascota;

async function cargarMascota() {

  const ref = doc(db, "mascotas", id);
  const snap = await getDoc(ref);

  if (!snap.exists()) {

    alert("Mascota no encontrada");

    return;

  }

  mascota = snap.data();

  document.getElementById("nombre").innerText =
    mascota.nombre || "";

  document.getElementById("foto").src =
    mascota.foto || "";

  document.getElementById("raza").innerText =
    mascota.raza || "";

  document.getElementById("edad").innerText =
    mascota.edad || "";

  document.getElementById("sexo").innerText =
    mascota.sexo || "";

  document.getElementById("color").innerText =
    mascota.color || "";

  document.getElementById("descripcion").innerText =
    mascota.descripcion || "";

  document.getElementById("whatsapp").href =
    `https://wa.me/${mascota.whatsapp}`;

  document.getElementById("instagram").href =
    `https://instagram.com/${mascota.instagram}`;

  const estadoBox =
    document.getElementById("estadoBox");

  if (mascota.estado === "perdido") {

    estadoBox.innerHTML =
      "🚨 MASCOTA REPORTADA COMO PERDIDA";

    estadoBox.style.background = "red";
    estadoBox.style.color = "white";
    estadoBox.style.padding = "15px";
    estadoBox.style.borderRadius = "10px";
    estadoBox.style.marginBottom = "20px";

  } else if (mascota.estado === "encontrado") {

    estadoBox.innerHTML =
      "✅ MASCOTA ENCONTRADA";

  } else {

    estadoBox.innerHTML =
      "🏠 MASCOTA EN CASA";

  }

  document.getElementById("ubicacion")
    .addEventListener("click", enviarUbicacion);

}

function enviarUbicacion(e) {

  e.preventDefault();

  if (!navigator.geolocation) {

    alert("Tu navegador no soporta ubicación");

    return;

  }

  navigator.geolocation.getCurrentPosition((pos) => {

    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    const mensaje =
      `Hola, encontré a ${mascota.nombre}. Mi ubicación es: https://maps.google.com/?q=${lat},${lon}`;

    window.open(
      `https://wa.me/${mascota.whatsapp}?text=${encodeURIComponent(mensaje)}`,
      "_blank"
    );

  });

}

cargarMascota();