// =======================================
// LOGIN
// Firebase Authentication
// =======================================


import { auth } from "./firebase.js";


import {

    signInWithEmailAndPassword,
    onAuthStateChanged

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";




// Elementos

const formulario = 
document.getElementById("loginForm");


const mensagemErro =
document.getElementById("erro");




// =======================================
// LOGIN DO USUÁRIO
// =======================================


formulario.addEventListener(
"submit",
async(e)=>{


e.preventDefault();



const email =

document
.getElementById("usuario")
.value
.trim();



const senha =

document
.getElementById("senha")
.value;




try{


await signInWithEmailAndPassword(

auth,

email,

senha

);



// Login aprovado

window.location.href =
"index.html";



}

catch(erro){


console.error(
"Erro login:",
erro
);



mensagemErro.style.display =
"block";



mensagemErro.innerHTML =
"Usuário ou senha inválidos.";



}



});






// =======================================
// VERIFICAR SESSÃO EXISTENTE
// =======================================


onAuthStateChanged(

auth,

(usuario)=>{


if(usuario){


console.log(
"Usuário conectado:",
usuario.email
);


}



}

);
