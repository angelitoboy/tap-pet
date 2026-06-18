import {
  auth,
  db,
  signInWithEmailAndPassword,
  doc,
  getDoc
} from "./firebase.js";

document.getElementById("login")
.addEventListener("click", async () => {

  const correo =
    document.getElementById("correo").value;

  const password =
    document.getElementById("password").value;

  try {

    const cred = await signInWithEmailAndPassword(
      auth,
      correo,
      password
    );

    const ref = doc(
      db,
      "usuarios",
      cred.user.email
    );

    const snap = await getDoc(ref);

    if (!snap.exists()) {

      alert("Usuario sin mascota asignada");

      return;

    }

    const mascota =
      snap.data().mascota;

    window.location.href =
      `admin.html?id=${mascota}`;

  } catch (error) {

    alert("Correo o contraseña incorrectos");

    console.log(error);

  }

});