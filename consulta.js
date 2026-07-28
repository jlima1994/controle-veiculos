// =======================================
// CONSULTA DE VEÍCULOS
// Integração Firestore
// =======================================


import { db } from "./firebase.js";


import {

    collection,
    getDocs,
    query,
    orderBy

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";




// Referência da coleção

const veiculosRef =
collection(db,"veiculos");




// Elementos

const tabela =
document.getElementById("tbodyConsulta");


const total =
document.getElementById("totalRegistros");



// Botões

const btnPesquisar =
document.getElementById("btnPesquisar");


const btnLimpar =
document.getElementById("btnLimpar");




// =======================================
// PESQUISAR REGISTROS
// =======================================


async function pesquisar(){


try{


tabela.innerHTML=`

<tr>

<td colspan="7"
class="text-center">

Carregando...

</td>

</tr>

`;



// Busca todos os registros

const consulta =
query(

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




// Filtros

const placa =
document
.getElementById("filtroPlaca")
.value
.toUpperCase()
.trim();



const modelo =
document
.getElementById("filtroModelo")
.value
.toLowerCase()
.trim();



const ano =
document
.getElementById("filtroAno")
.value;



const cor =
document
.getElementById("filtroCor")
.value
.toLowerCase()
.trim();



const dataInicial =
document
.getElementById("dataInicial")
.value;



const dataFinal =
document
.getElementById("dataFinal")
.value;



const quantidade =
Number(
document
.getElementById("quantidade")
.value
);





// Aplicar filtros


registros =
registros.filter((veiculo)=>{



let atende=true;



if(placa){

atende =
atende &&
veiculo.placa
.includes(placa);

}



if(modelo){

atende =
atende &&
veiculo.modelo
.toLowerCase()
.includes(modelo);

}



if(ano){

atende =
atende &&
veiculo.ano == ano;

}



if(cor){

atende =
atende &&
veiculo.cor
.toLowerCase()
.includes(cor);

}



if(dataInicial){

atende =
atende &&
veiculo.data >= dataInicial;

}



if(dataFinal){

atende =
atende &&
veiculo.data <= dataFinal;

}



return atende;



});




// Limitar quantidade

registros =
registros.slice(
0,
quantidade
);




// Atualizar contador


total.innerHTML =

"Total: "
+
registros.length
+
" registros";




// Sem resultados

if(registros.length===0){


tabela.innerHTML=`

<tr>

<td colspan="7"
class="text-center">

Nenhum registro encontrado.

</td>

</tr>

`;

return;

}




// Montar tabela


tabela.innerHTML="";



registros.forEach((veiculo)=>{



tabela.innerHTML += `

<tr>

<td>

<a href="detalhes.html?placa=${veiculo.placa}">

${veiculo.placa}

</a>

</td>


<td>${veiculo.modelo}</td>

<td>${veiculo.ano}</td>

<td>${veiculo.cor}</td>

<td>${veiculo.data}</td>

<td>${veiculo.hora}</td>


<td>

<a 

class="btn btn-sm btn-primary"

href="detalhes.html?placa=${veiculo.placa}">

<i class="fa-solid fa-eye"></i>

</a>


</td>


</tr>

`;



});



}

catch(erro){


console.error(
"Erro na consulta:",
erro
);



alert(
"Erro ao buscar registros."
);


}



}



// Eventos


btnPesquisar
.addEventListener(
"click",
pesquisar
);





btnLimpar
.addEventListener(
"click",
()=>{


document
.querySelectorAll("input")
.forEach((campo)=>{

campo.value="";

});



tabela.innerHTML=`

<tr>

<td colspan="7"
class="text-center">

Nenhum registro encontrado.

</td>

</tr>

`;



total.innerHTML =
"Total: 0 registros";



}

);
