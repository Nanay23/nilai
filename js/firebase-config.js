
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";


const firebaseConfig = {
    apiKey: "AIzaSyBGGmZt_mtg58tqply0Zgzj9rha2RZhxvY",
    authDomain: "aplikasi-nilai-mahasiswa-c8e6e.firebaseapp.com",
    projectId: "aplikasi-nilai-mahasiswa-c8e6e",
    storageBucket: "aplikasi-nilai-mahasiswa-c8e6e.firebasestorage.app",
    messagingSenderId: "384603959915",
    appId: "1:384603959915:web:771de75d86d2daf567f72e",
    measurementId: "G-NHNHR4VC1L"
  };

// ▲▲▲ BATAS KODE ANDA ▲▲▲

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Ekspor database agar bisa digunakan oleh file 'logic.js'
export const db = getFirestore(app);
