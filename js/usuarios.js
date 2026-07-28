// =======================================
// GERENCIAMENTO DE USUÁRIOS
// Firestore
// =======================================


import { db } from "./firebase.js";


import {

    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    orderBy,
    query,
    serverTimestamp

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";




// Referência da coleção

const usuariosRef =
collection(db,"usuarios");




// Elementos

const formulario =
document.getElementById("formUsuario");


const tabela =
document.getElementById("tabelaUsuarios");


const contador =
document.getElementById("contadorUsuarios");




// =======================================
// SALVAR USUÁRIO
// =======================================


formulario.addEventListener(
"submit",
async(e)=>{


e.preventDefault();



const usuario = {


nome:

document
.getElementById("nome")
.value
.trim(),


email:

document
.getElementById("email")
.value
.trim(),


perfil:

document
.getElementById("perfil")
.value,


status:

document
.getElementById("status")
.value,


criadoEm:

serverTimestamp()


};





try{


await addDoc(

usuariosRef,

usuario

);



alert(
"Usuário salvo com sucesso."
);



formulario.reset();



carregarUsuarios();



}

catch(erro){


console.error(
"Erro ao salvar usuário:",
erro
);



alert(
"Erro ao salvar usuário."
);



}



});






// =======================================
// LISTAR USUÁRIOS
// =======================================


async function carregarUsuarios(){



try{


const consulta =
query(

usuariosRef,

orderBy(
"criadoEm",
"desc"
)

);



const resultado =
await getDocs(consulta);



let usuarios=[];



resultado.forEach((doc)=>{


usuarios.push({

id:doc.id,

...doc.data()

});


});





contador.innerHTML =

usuarios.length
+
" usuários";





if(usuarios.length===0){


tabela.innerHTML=`

<tr>

<td colspan="5"
class="text-center">

Nenhum usuário encontrado.

</td>

</tr>

`;

return;


}




tabela.innerHTML="";




usuarios.forEach((usuario)=>{


let corStatus =

usuario.status==="Ativo"
?
"success"
:
"danger";



tabela.innerHTML += `

<tr>

<td>

${usuario.nome}

</td>


<td>

${usuario.email}

</td>


<td>

${usuario.perfil}

</td>


<td>

<span class="badge bg-${corStatus}">

${usuario.status}

</span>

</td>


<td>


<button

class="btn btn-sm btn-warning"

onclick="alterarStatus('${usuario.id}','${usuario.status}')">


<i class="fa-solid fa-toggle-on"></i>


</button>


</td>


</tr>

`;



});



}

catch(erro){


console.error(
"Erro ao listar usuários:",
erro
);


}



}





// =======================================
// ALTERAR STATUS
// =======================================


window.alterarStatus = async function(id,status){



try{


const novoStatus =

status==="Ativo"
?
"Bloqueado"
:
"Ativo";




const referencia =

doc(
db,
"usuarios",
id
);



await updateDoc(

referencia,

{

status:
novoStatus

}

);



carregarUsuarios();



}

catch(erro){


console.error(
erro
);



alert(
"Erro ao alterar status."
);



}


}





// Inicializar

carregarUsuarios();
