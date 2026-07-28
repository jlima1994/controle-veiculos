// =======================================
// RELATÓRIOS DE VEÍCULOS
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




// Referência

const veiculosRef =
collection(db,"veiculos");




// Elementos

const tabela =
document.getElementById("tbodyRelatorio");


const total =
document.getElementById("totalEncontrado");



let tipoSelecionado = "";

let dadosRelatorio = [];




// =======================================
// DATAS
// =======================================


function hoje(){

    return new Date()
    .toISOString()
    .split("T")[0];

}



function inicioSemana(){

    let data = new Date();

    let dia =
    data.getDay();


    let ajuste =
    dia === 0 ? 6 : dia - 1;


    data.setDate(
        data.getDate() - ajuste
    );


    return data
    .toISOString()
    .split("T")[0];

}



function inicioMes(){

    let data = new Date();

    data.setDate(1);


    return data
    .toISOString()
    .split("T")[0];

}





// =======================================
// BUSCAR REGISTROS
// =======================================


async function buscarRegistros(){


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
erro
);


return [];

}


}





// =======================================
// GERAR RELATÓRIO
// =======================================


async function gerarRelatorio(){



let registros =
await buscarRegistros();



let inicio="";

let fim="";




if(tipoSelecionado==="hoje"){


inicio =
hoje();


fim =
hoje();


}



if(tipoSelecionado==="semana"){


inicio =
inicioSemana();


fim =
hoje();


}



if(tipoSelecionado==="mes"){


inicio =
inicioMes();


fim =
hoje();


}



if(tipoSelecionado==="periodo"){


inicio =
document
.getElementById("dataInicial")
.value;



fim =
document
.getElementById("dataFinal")
.value;


}




if(!inicio || !fim){


alert(
"Selecione um período."
);


return;


}





dadosRelatorio =
registros.filter((veiculo)=>{


return (

veiculo.data >= inicio
&&
veiculo.data <= fim

);


});




mostrarTabela();



}





// =======================================
// MOSTRAR RESULTADOS
// =======================================


function mostrarTabela(){



total.innerHTML =

dadosRelatorio.length
+
" registros";



if(dadosRelatorio.length===0){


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



dadosRelatorio.forEach((veiculo)=>{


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




// =======================================
// BOTÕES DE PERÍODO
// =======================================


document
.getElementById("btnHoje")
.onclick=()=>{

tipoSelecionado="hoje";

gerarRelatorio();

};



document
.getElementById("btnSemana")
.onclick=()=>{

tipoSelecionado="semana";

gerarRelatorio();

};



document
.getElementById("btnMes")
.onclick=()=>{

tipoSelecionado="mes";

gerarRelatorio();

};



document
.getElementById("btnPeriodo")
.onclick=()=>{

tipoSelecionado="periodo";

alert(
"Informe a data inicial e final."
);

};





document
.getElementById("btnGerar")
.onclick=()=>{


if(tipoSelecionado==="periodo"
||
tipoSelecionado===""){


tipoSelecionado="periodo";

}


gerarRelatorio();


};




// =======================================
// EXPORTAR CSV
// =======================================


document
.getElementById("csv")
.onclick=()=>{


if(dadosRelatorio.length===0){

alert(
"Gere um relatório primeiro."
);

return;

}



let csv =
"Placa,Modelo,Ano,Cor,Data,Hora\n";



dadosRelatorio.forEach((v)=>{


csv +=

`${v.placa},${v.modelo},${v.ano},${v.cor},${v.data},${v.hora}\n`;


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
"relatorio_veiculos.csv";


link.click();



};





// PDF e Excel ficam preparados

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
