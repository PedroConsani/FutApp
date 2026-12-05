import { consultarEquipas } from "./Services/FutebolService.js";

// Elementos HTML
const campoPesquisa = document.getElementById("pesquisaEquipa");
const listaEquipas = document.getElementById("listaEquipas");

// Armazenar as equipas recebidas do backend
let equipas = [];

// Apresentar as equipas na página
function apresentarEquipas(lista) {
    listaEquipas.innerHTML = "";

    lista.forEach(equipa => {
        const item = document.createElement("li");

        item.textContent = equipa.team.name;

        listaEquipas.appendChild(item);
    });
}

// Consultar as equipas através da camada de requisições
async function carregarEquipas() {
    try {
        listaEquipas.innerHTML = "<li>A carregar equipas...</li>";

        equipas = await consultarEquipas();

        apresentarEquipas(equipas);

    } catch (erro) {
        listaEquipas.innerHTML = "<li>Erro ao carregar equipas.</li>";
        console.error(erro);
    }
}

// Pesquisar equipas pelo nome
campoPesquisa.addEventListener("input", () => {
    const pesquisa = campoPesquisa.value.toLowerCase();

    const resultado = equipas.filter(equipa =>
        equipa.team.name.toLowerCase().includes(pesquisa)
    );

    apresentarEquipas(resultado);
});

// Executar quando a página é carregada
carregarEquipas();