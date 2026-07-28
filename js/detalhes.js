// =======================================
// DETALHES DO VEÍCULO
// Histórico por placa
// =======================================


import { db } from "./firebase.js";


import {

    collection,
    getDocs,
    query,
    where,
    orderBy

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";




// Referência da coleção

const veiculosRef =
collection(db,"veiculos");




// Elementos da página

const placaElemento =
document.getElementById("placa");


const modeloElemento =
document.getElementById("modelo");


const anoElemento =
document.getElementById("ano");


const corElemento =
document.getElementById("cor");


const historico =
document.getElementById("historico");


const contador =
document.getElementById("contador");




// =======================================
// PEGAR PLACA DA URL
// =======================================


const parametros =
new URLSearchParams(
window.location.search
);


const placaBusca =
parametros.get("placa");




// =======================================
// BUSCAR HISTÓRICO
// =======================================


async function carregarDetalhes(){


if(!placaBusca){


alert(
"Nenhuma placa informada."
);


return;


}



try{


const consulta = query(

veiculosRef,

where(
"placa",
"==",
placaBusca
),

orderBy(
"data",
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





if(registros.length===0){


historico.innerHTML=`

<tr>

<td colspan="5"
class="text-center">

Nenhum registro encontrado.

</td>

</tr>

`;


return;


}




// Dados principais


const primeiro =
registros[0];



placaElemento.innerHTML =
primeiro.placa;


modeloElemento.innerHTML =
primeiro.modelo;


anoElemento.innerHTML =
primeiro.ano;


corElemento.innerHTML =
primeiro.cor;



contador.innerHTML =

registros.length
+
" registros";




// Monta histórico


historico.innerHTML="";



registros.forEach((veiculo)=>{


historico.innerHTML += `

<tr>

<td>
${veiculo.data}
</td>

<td>
${veiculo.hora}
</td>

<td>
${veiculo.modelo}
</td>

<td>
${veiculo.cor}
</td>

<td>
${veiculo.observacao || "-"}
</td>

</tr>

`;



});



}

catch(erro){


console.error(
"Erro ao carregar detalhes:",
erro
);



alert(
"Erro ao buscar histórico."
);



}



}




// Executa

carregarDetalhes();
