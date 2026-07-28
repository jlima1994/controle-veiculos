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


    apiKey: "COLOQUE_SUA_API_KEY",

    authDomain:
    "SEU_PROJETO.firebaseapp.com",

    projectId:
    "SEU_PROJECT_ID",

    storageBucket:
    "SEU_BUCKET.appspot.com",

    messagingSenderId:
    "SEU_MESSAGING_ID",

    appId:
    "SEU_APP_ID"


};



// Inicializa Firebase

const app = initializeApp(firebaseConfig);



// Inicializa banco Firestore

const db = getFirestore(app);



// Exporta conexão

export { db };
