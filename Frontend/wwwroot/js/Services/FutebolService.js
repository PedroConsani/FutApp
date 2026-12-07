// Camada de serviço do frontend: o único ficheiro que fala com o backend.
import { API_BASE as BASE } from "../config.js";

async function pedir(caminho, opcoes = {}) {
    const resposta = await fetch(`${BASE}${caminho}`, opcoes);

    if (!resposta.ok) {
        let detalhe = `Erro ${resposta.status}`;
        try {
            const problema = await resposta.json();
            detalhe = problema.detail || problema.title || detalhe;
        } catch { /* resposta sem JSON */ }
        throw new Error(detalhe);
    }
    return resposta.status === 204 ? null : resposta.json();
}

export const consultarEquipas = (nome = "") => pedir(`/equipas?nome=${encodeURIComponent(nome)}`);
export const consultarEquipasSeguidas = () => pedir("/equipas/seguidas");
export const seguirEquipa = (id) => pedir(`/equipas/${id}/seguir`, { method: "POST" });
export const deixarDeSeguirEquipa = (id) => pedir(`/equipas/${id}/seguir`, { method: "DELETE" });
export const consultarConfrontos = (equipaId) => pedir(`/equipas/${equipaId}/confrontos`);
export const marcarAssistido = (confrontoId) => pedir(`/confrontos/${confrontoId}/assistido`, { method: "POST" });
export const desmarcarAssistido = (confrontoId) => pedir(`/confrontos/${confrontoId}/assistido`, { method: "DELETE" });
export const consultarHistorico = () => pedir("/historico");
