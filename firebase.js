// =======================================
// CONFIGURAÇÃO FIREBASE
// Sistema de Registro de Veículos
// =======================================


// Importação Firebase via CDN

import { initializeApp } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";


import { getFirestore } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";



// =======================================
// CONFIGURAÇÃO DO PROJETO
// SUBSTITUA PELOS DADOS DO SEU FIREBASE
// =======================================


const firebaseConfig = {
    apiKey: "AIzaSyDT9yXAxJwIapmNfsqpa8aIxAVE_dFkUyI",
    authDomain: "controle-veiculos-7dfbb.firebaseapp.com",
    projectId: "controle-veiculos-7dfbb",
    storageBucket: "controle-veiculos-7dfbb.firebasestorage.app",
    messagingSenderId: "438728166285",
    appId: "1:438728166285:web:c9f1302ca4ec2c63bb0bc4"
  };



// Inicializa Firebase

const app = initializeApp(firebaseConfig);



// Inicializa banco Firestore

const db = getFirestore(app);



// Exporta conexão

export { db };
