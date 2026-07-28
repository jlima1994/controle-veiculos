// =======================================
// DASHBOARD
// Busca dados do Firestore
// =======================================


import { db } from "./firebase.js";


import {

    collection,
    getDocs,
    query,
    orderBy,
    limit

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";



// Referência da coleção

const veiculosRef = collection(db,"veiculos");




// Elementos da página

const totalHoje =
document.getElementById("totalHoje");


const totalSemana =
document.getElementById("totalSemana");


const totalMes =
document.getElementById("totalMes");


const veiculosUnicos =
document.getElementById("veiculosUnicos");


const tabela =
document.getElementById("tabelaRegistros");




// =======================================
// FUNÇÕES DE DATA
// =======================================


function dataAtual(){

    return new Date()
    .toISOString()
    .split("T")[0];

}



function inicioSemana(){

    let hoje = new Date();

    let dia =
    hoje.getDay();


    let diferenca =
    dia === 0 ? 6 : dia - 1;


    hoje.setDate(
        hoje.getDate() - diferenca
    );


    return hoje
    .toISOString()
    .split("T")[0];

}



function inicioMes(){

    let hoje = new Date();


    hoje.setDate(1);


    return hoje
    .toISOString()
    .split("T")[0];

}



// =======================================
// CARREGAR DASHBOARD
// =======================================


async function carregarDashboard(){



try{


const consulta = query(

veiculosRef,

orderBy(
"criadoEm",
"desc"
)

);



const resultado =
await getDocs(consulta);



let registros=[];


resultado.forEach((doc)=>{


registros.push({

id:doc.id,

...doc.data()

});


});





// Datas

const hoje =
dataAtual();


const semana =
inicioSemana();


const mes =
inicioMes();





// Contadores


let qtdHoje=0;

let qtdSemana=0;

let qtdMes=0;



let placas =
new Set();





registros.forEach((veiculo)=>{


placas.add(
veiculo.placa
);



if(
veiculo.data === hoje
){

qtdHoje++;

}



if(
veiculo.data >= semana
){

qtdSemana++;

}



if(
veiculo.data >= mes
){

qtdMes++;

}



});





// Atualiza cards


totalHoje.innerHTML =
qtdHoje;


totalSemana.innerHTML =
qtdSemana;


totalMes.innerHTML =
qtdMes;


veiculosUnicos.innerHTML =
placas.size;





// Últimos 10 registros


const ultimos =
registros.slice(0,10);




if(ultimos.length===0){


tabela.innerHTML=`

<tr>

<td colspan="6"
class="text-center">

Nenhum registro encontrado.

</td>

</tr>

`;


return;


}





tabela.innerHTML="";



ultimos.forEach((veiculo)=>{



tabela.innerHTML += `

<tr>

<td>${veiculo.placa}</td>

<td>${veiculo.modelo}</td>

<td>${veiculo.ano}</td>

<td>${veiculo.cor}</td>

<td>${veiculo.data}</td>

<td>${veiculo.hora}</td>

</tr>

`;



});





}

catch(erro){


console.error(
"Erro ao carregar dashboard:",
erro
);


}



}





// Executa

carregarDashboard();
