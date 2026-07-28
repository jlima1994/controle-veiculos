// =======================================
// RELATÓRIO DE RECORRÊNCIA
// Agrupamento de placas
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
document.getElementById("tbodyRecorrencia");


const total =
document.getElementById("total");




// =======================================
// BUSCAR REGISTROS
// =======================================


async function buscarVeiculos(){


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



return registros;



}

catch(erro){


console.error(
"Erro ao buscar veículos:",
erro
);


return [];


}


}





// =======================================
// GERAR RECORRÊNCIA
// =======================================


async function gerarRecorrencia(){



let registros =
await buscarVeiculos();




const dataInicial =
document
.getElementById("dataInicial")
.value;



const dataFinal =
document
.getElementById("dataFinal")
.value;



const minimo =
Number(
document
.getElementById("minimo")
.value
);





// Filtrar período


if(dataInicial){


registros =
registros.filter((v)=>{

return v.data >= dataInicial;

});


}



if(dataFinal){


registros =
registros.filter((v)=>{

return v.data <= dataFinal;

});


}




// Agrupar por placa


let placas = {};




registros.forEach((veiculo)=>{



if(!placas[veiculo.placa]){


placas[veiculo.placa]={

placa:veiculo.placa,

modelo:veiculo.modelo,

ano:veiculo.ano,

cor:veiculo.cor,

quantidade:0

};


}



placas[veiculo.placa].quantidade++;



});






// Converter objeto em lista


let resultado =

Object.values(placas);




// Aplicar mínimo


resultado =

resultado.filter((veiculo)=>{


return veiculo.quantidade >= minimo;


});





mostrarResultado(resultado);



}





// =======================================
// MOSTRAR TABELA
// =======================================


function mostrarResultado(lista){



total.innerHTML =

lista.length
+
" placas";





if(lista.length===0){


tabela.innerHTML=`

<tr>

<td colspan="6"
class="text-center">

Nenhuma recorrência encontrada.

</td>

</tr>

`;

return;


}




tabela.innerHTML="";




lista.forEach((veiculo)=>{



tabela.innerHTML += `

<tr>

<td>

${veiculo.placa}

</td>


<td>

${veiculo.modelo}

</td>


<td>

${veiculo.ano}

</td>


<td>

${veiculo.cor}

</td>


<td>

<span class="badge bg-danger">

${veiculo.quantidade}

vezes

</span>

</td>


<td>


<a

href="detalhes.html?placa=${veiculo.placa}"

class="btn btn-primary btn-sm">


<i class="fa-solid fa-eye"></i>


</a>


</td>


</tr>

`;



});



}





// =======================================
// BOTÃO PESQUISAR
// =======================================


document

.getElementById("btnPesquisar")

.addEventListener(
"click",
gerarRecorrencia
);






// =======================================
// EXPORTAR CSV
// =======================================


document

.getElementById("csv")

.onclick=()=>{



const linhas =

document
.querySelectorAll(
"#tbodyRecorrencia tr"
);



if(linhas.length===0){


alert(
"Nenhum dado para exportar."
);


return;


}




let csv =

"Placa,Modelo,Ano,Cor,Ocorrencias\n";





linhas.forEach((linha)=>{


const colunas =
linha.querySelectorAll("td");



if(colunas.length>=5){


csv +=

`${colunas[0].innerText},${colunas[1].innerText},${colunas[2].innerText},${colunas[3].innerText},${colunas[4].innerText}\n`;

}


});






const arquivo =
new Blob(

[csv],

{
type:"text/csv"
}

);



const link =
document.createElement("a");



link.href =
URL.createObjectURL(arquivo);



link.download =
"recorrencia_veiculos.csv";



link.click();



};






// PDF e Excel preparados

document

.getElementById("pdf")

.onclick=()=>{


alert(
"Exportação PDF será adicionada."
);


};





document

.getElementById("excel")

.onclick=()=>{


alert(
"Exportação Excel será adicionada."
);


};
