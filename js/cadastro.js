// =======================================
// CADASTRO DE VEÍCULOS
// Integração Firestore
// =======================================


import { db } from "./firebase.js";


import {

    collection,
    addDoc,
    query,
    where,
    getDocs,
    serverTimestamp

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";



// Referência da coleção

const veiculosRef = collection(db,"veiculos");



// Formulário

const formulario = document.getElementById("formCadastro");





// Quando enviar formulário

formulario.addEventListener("submit", async (evento)=>{


evento.preventDefault();



// Captura dados

const placa = document
.getElementById("placa")
.value
.trim()
.toUpperCase();



const modelo = document
.getElementById("modelo")
.value
.trim();



const ano = document
.getElementById("ano")
.value;



const cor = document
.getElementById("cor")
.value
.trim();



const observacao = document
.getElementById("observacao")
.value
.trim();





// Data e hora atual


const agora = new Date();


const dataRegistro =
agora.toISOString()
.split("T")[0];



const horaRegistro =
agora.toLocaleTimeString(
"pt-BR",
{
hour:"2-digit",
minute:"2-digit"
}
);





// Validação

if(!placa || !modelo || !ano || !cor){


alert(
"Preencha todos os campos obrigatórios."
);


return;


}





try{


// =======================================
// VERIFICA DUPLICIDADE NO MESMO DIA
// =======================================


const consultaDuplicada = query(

veiculosRef,

where("placa","==",placa),

where("data","==",dataRegistro)

);



const resultado = await getDocs(consultaDuplicada);



if(!resultado.empty){


const confirmar =
confirm(

"Esta placa já foi registrada hoje. Deseja cadastrar novamente?"

);



if(!confirmar){

return;

}


}





// =======================================
// SALVA NO FIRESTORE
// =======================================


await addDoc(

veiculosRef,

{


placa:placa,

modelo:modelo,

ano:Number(ano),

cor:cor,

observacao:observacao,

data:dataRegistro,

hora:horaRegistro,

criadoEm:serverTimestamp()


}

);





alert(
"Veículo registrado com sucesso!"
);



// Limpa formulário

formulario.reset();



// Atualiza data/hora novamente

document
.getElementById("data")
.value=dataRegistro;


document
.getElementById("hora")
.value=horaRegistro;



}

catch(erro){


console.error(
"Erro ao salvar:",
erro
);



alert(
"Erro ao salvar registro."
);



}



});
