import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getFirestore,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAN-yX0WcsrBedhQNVSQ9b7gT6Ow78Veok",
  authDomain: "tap-pet.firebaseapp.com",
  projectId: "tap-pet",
  storageBucket: "tap-pet.firebasestorage.app",
  messagingSenderId: "848194866581",
  appId: "1:848194866581:web:3baa3ad7f3c0b2ca187a9c"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

export {
  db,
  auth,
  doc,
  getDoc,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
};