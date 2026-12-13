"use strict";

const WHATSAPP = "5561994346077";

// Opções iniciais para consulta. A disponibilidade real é confirmada no WhatsApp.
const tamanhos = ["PP", "P", "M", "G", "GG", "Tamanho infantil: consultar"];
const cores = ["Preto", "Branco", "Rosa", "Azul", "Vermelho", "Outra cor / consultar"];

function criarSelect(rotulo, opcoes, classe) {
    const grupo = document.createElement("div");
    const label = document.createElement("label");
    const select = document.createElement("select");
    const id = `opcao-${classe}-${Math.random().toString(36).slice(2, 9)}`;

    label.htmlFor = id;
    label.textContent = rotulo;

    select.id = id;
    select.name = classe;
    select.required = true;

    const inicial = document.createElement("option");
    inicial.value = "";
    inicial.textContent = `Selecione ${rotulo.toLowerCase()}`;
    inicial.disabled = true;
    inicial.selected = true;
    select.appendChild(inicial);

    opcoes.forEach((opcao) => {
        const item = document.createElement("option");
        item.value = opcao;
        item.textContent = opcao;
        select.appendChild(item);
    });

    grupo.append(label, select);
    return { grupo, select };
}

document.querySelectorAll(".produto").forEach((produto) => {
    const nomeEl = produto.querySelector("h3");
    const precoEl = produto.querySelector("p");
    const botao = produto.querySelector(".botao");

    if (!nomeEl || !precoEl || !botao) {
        console.warn("Cartão de produto incompleto:", produto);
        return;
    }

    const nome = nomeEl.textContent.trim();
    const preco = precoEl.textContent.trim();

    const opcoes = document.createElement("div");
    opcoes.className = "opcoes-produto";

    const tamanho = criarSelect("Tamanho", tamanhos, "tamanho");
    const cor = criarSelect("Cor", cores, "cor");

    opcoes.append(tamanho.grupo, cor.grupo);
    produto.insertBefore(opcoes, botao);

    botao.addEventListener("click", (evento) => {
        if (!tamanho.select.value || !cor.select.value) {
            evento.preventDefault();
            alert("Selecione o tamanho e a cor para continuar.");
            (!tamanho.select.value ? tamanho.select : cor.select).focus();
            return;
        }

        const mensagem =
            `Olá! Tenho interesse no produto ${nome}, ` +
            `no valor de ${preco}. ` +
            `Tamanho: ${tamanho.select.value}. ` +
            `Cor: ${cor.select.value}. ` +
            `Gostaria de confirmar a disponibilidade e as opções de entrega ` +
            `(motoboy, Correios ou retirada em mãos).`;

        botao.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
        // O link será aberto normalmente em nova aba pelo target="_blank".
    });
});

// Busca simples pelo nome do produto; não altera nem duplica o catálogo.
const campoBusca = document.getElementById("busca-produtos");
const resultadoBusca = document.getElementById("resultado-busca");

if (campoBusca) {
    campoBusca.addEventListener("input", () => {
        const termo = campoBusca.value.trim().toLocaleLowerCase("pt-BR");
        let encontrados = 0;

        document.querySelectorAll(".produto").forEach((produto) => {
            const nome = produto.querySelector("h3")?.textContent.toLocaleLowerCase("pt-BR") || "";
            const corresponde = nome.includes(termo);
            produto.hidden = !corresponde;
            if (corresponde) encontrados++;
        });

        document.querySelectorAll(".conteudo > section[id]").forEach((secao) => {
            const visiveis = secao.querySelectorAll(".produto:not([hidden])").length;
            secao.hidden = visiveis === 0;
        });

        if (resultadoBusca) {
            resultadoBusca.textContent = termo
                ? `${encontrados} produto(s) encontrado(s).`
                : "";
        }
    });
}

console.info("Valentina Closet: opções de produto, WhatsApp e busca inicializados.");
