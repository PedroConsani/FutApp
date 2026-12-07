import * as api from "./Services/FutebolService.js";

const $ = (id) => document.getElementById(id);
const mensagem = $("mensagem");

// Cria um elemento com texto (textContent: nunca interpreta HTML vindo da API).
function criar(tag, texto, atributos = {}) {
    const e = document.createElement(tag);
    if (texto != null) e.textContent = texto;
    return Object.assign(e, atributos);
}

function botao(texto, aoClicar, secundario = false) {
    const b = criar("button", texto, { type: "button", className: secundario ? "secundario" : "" });
    b.addEventListener("click", aoClicar);
    return b;
}

// Executa uma ação e mostra o erro do backend (se houver).
async function executar(acao) {
    try {
        mensagem.textContent = "";
        await acao();
    } catch (erro) {
        mensagem.textContent = erro.message;
        mensagem.className = "erro";
        console.error(erro);
    }
}

function nomeComLogo(equipa) {
    const span = criar("span");
    if (equipa.logo) span.append(criar("img", null, { src: equipa.logo, alt: "", className: "logo" }));
    span.append(equipa.nome);
    return span;
}

function vazio(lista, texto) {
    lista.replaceChildren(criar("li", texto, { className: "vazio" }));
}

const formatarData = (data) => (data ? new Date(data).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short" }) : "—");
const resultado = (c) => (c.golosCasa == null ? "vs" : `${c.golosCasa} – ${c.golosFora}`);

// ---------- Separadores ----------
const abas = { equipas: carregarEquipas, seguidas: carregarSeguidas, historico: carregarHistorico };

function abrirAba(nome) {
    for (const botaoAba of document.querySelectorAll("nav button"))
        botaoAba.classList.toggle("ativa", botaoAba.dataset.aba === nome);
    for (const chave of Object.keys(abas)) $(`aba-${chave}`).hidden = chave !== nome;
    executar(abas[nome]);
}
document.querySelectorAll("nav button").forEach((b) => b.addEventListener("click", () => abrirAba(b.dataset.aba)));

// ---------- 1 e 2: busca, seguir e deixar de seguir ----------
async function carregarEquipas() {
    const lista = $("listaEquipas");
    const equipas = await api.consultarEquipas($("pesquisaEquipa").value);
    if (equipas.length === 0) return vazio(lista, "Nenhuma equipa encontrada.");

    lista.replaceChildren(...equipas.map((equipa) => {
        const acao = equipa.seguida
            ? botao("Deixar de seguir", () => executar(async () => { await api.deixarDeSeguirEquipa(equipa.id); await carregarEquipas(); }), true)
            : botao("Seguir", () => executar(async () => { await api.seguirEquipa(equipa.id); await carregarEquipas(); }));
        const info = criar("span");
        info.append(nomeComLogo(equipa), criar("small", ` ${equipa.cidade ?? ""}`));
        const li = criar("li");
        li.append(info, acao);
        return li;
    }));
}

let temporizador;
$("pesquisaEquipa").addEventListener("input", () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => executar(carregarEquipas), 300);
});

// ---------- 3 e 4: confrontos e marcar como assistido ----------
async function carregarSeguidas() {
    const lista = $("listaSeguidas");
    const seguidas = await api.consultarEquipasSeguidas();
    $("confrontos").replaceChildren();
    if (seguidas.length === 0) return vazio(lista, "Ainda não segue nenhuma equipa.");

    lista.replaceChildren(...seguidas.map((equipa) => {
        const li = criar("li");
        li.append(nomeComLogo(equipa), botao("Ver jogos", () => executar(() => mostrarConfrontos(equipa.id))));
        return li;
    }));
}

function linhaConfronto(c, aoAlterar) {
    const li = criar("li", null, { className: c.assistido ? "assistido" : "" });
    const info = criar("div", null, { className: "jogo" });
    info.append(
        criar("small", `Jornada ${c.jornada ?? "?"} · ${formatarData(c.data)} · ${c.estado}`),
        criar("span", `${c.casa.nome}  ${resultado(c)}  ${c.fora.nome}`));
    li.append(info);

    if (c.terminado) {
        li.append(c.assistido
            ? botao("✓ Assistido (desmarcar)", () => executar(async () => { await api.desmarcarAssistido(c.id); await aoAlterar(); }))
            : botao("Marcar como assistido", () => executar(async () => { await api.marcarAssistido(c.id); await aoAlterar(); }), true));
    }
    return li;
}

async function mostrarConfrontos(equipaId) {
    const dados = await api.consultarConfrontos(equipaId);
    const recarregar = () => mostrarConfrontos(equipaId);

    const secao = (titulo, jogos) => {
        const lista = criar("ul");
        if (jogos.length === 0) lista.append(criar("li", "Sem jogos.", { className: "vazio" }));
        else lista.append(...jogos.map((c) => linhaConfronto(c, recarregar)));
        return [criar("h3", titulo), lista];
    };

    $("confrontos").replaceChildren(
        criar("h2", dados.equipa.nome),
        ...secao(`Próximos jogos (${dados.futuros.length})`, dados.futuros),
        ...secao(`Jogos anteriores (${dados.anteriores.length})`, dados.anteriores));
}

// ---------- 5: histórico ----------
async function carregarHistorico() {
    const lista = $("listaHistorico");
    const historico = await api.consultarHistorico();
    if (historico.length === 0) return vazio(lista, "Ainda não marcou jogos como assistidos.");

    lista.replaceChildren(...historico.map((j) => {
        const li = criar("li", null, { className: "assistido" });
        const info = criar("div", null, { className: "jogo" });
        info.append(
            criar("small", `Jornada ${j.jornada ?? "?"} · ${formatarData(j.data)} · marcado em ${formatarData(j.marcadoEm)}`),
            criar("span", `${j.casa.nome}  ${j.golosCasa} – ${j.golosFora}  ${j.fora.nome}`));
        li.append(info, botao("Remover", () => executar(async () => { await api.desmarcarAssistido(j.confrontoId); await carregarHistorico(); }), true));
        return li;
    }));
}

export function iniciar() {
    abrirAba("equipas");
}
