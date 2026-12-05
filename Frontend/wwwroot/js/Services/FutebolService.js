// JavaScript source code
const API_URL = "http://localhost:5270/api/Futebol";

export async function consultarEquipas() {
    try {
        console.log("A consultar equipas..."); 
        const resposta = await fetch(`${API_URL}/equipas`);

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }

        const dados = await resposta.json();

        return dados.response;

    } catch (erro) {
        console.error("Erro ao consultar equipas:", erro);
        throw erro;
    }
}