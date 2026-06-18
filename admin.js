import {
  db,
  auth,
  doc,
  getDoc,
  onAuthStateChanged,
  signOut
} from "./firebase.js";

import {
  updateDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id") || "001";

const ref = doc(db, "mascotas", id);

onAuthStateChanged(auth, (user) => {

  if (!user) {
    window.location.href = "login.html";
  }

});

async function cargarDatos() {

  const snap = await getDoc(ref);

  if (!snap.exists()) {

    alert("Mascota no encontrada");

    return;

  }

  const mascota = snap.data();

  document.getElementById("nombre").value =
    mascota.nombre || "";

  document.getElementById("raza").value =
    mascota.raza || "";

  document.getElementById("edad").value =
    mascota.edad || "";

  document.getElementById("sexo").value =
    mascota.sexo || "";

  document.getElementById("color").value =
    mascota.color || "";

  document.getElementById("descripcion").value =
    mascota.descripcion || "";

  document.getElementById("whatsapp").value =
    mascota.whatsapp || "";

  document.getElementById("instagram").value =
    mascota.instagram || "";

  document.getElementById("foto").value =
    mascota.foto || "";

  document.getElementById("estado").value =
    mascota.estado || "casa";

}

cargarDatos();

document.getElementById("guardar")
.addEventListener("click", async () => {

  await updateDoc(ref, {

    nombre: document.getElementById("nombre").value,
    raza: document.getElementById("raza").value,
    edad: document.getElementById("edad").value,
    sexo: document.getElementById("sexo").value,
    color: document.getElementById("color").value,
    descripcion: document.getElementById("descripcion").value,
    whatsapp: document.getElementById("whatsapp").value,
    instagram: document.getElementById("instagram").value,
    foto: document.getElementById("foto").value,
    estado: document.getElementById("estado").value

  });

  alert("Cambios guardados correctamente");

});

document.getElementById("logout")
.addEventListener("click", async () => {

  await signOut(auth);

  window.location.href = "login.html";

});