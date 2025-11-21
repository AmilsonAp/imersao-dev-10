const cardContainer = document.querySelector(".card-container");
const campoBusca = document.querySelector("header input");
let dados = [];

async function iniciarBusca() {
    // Se os dados ainda não foram carregados, busca do JSON.
    if (dados.length === 0) {
        try {
            const resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Erro ao buscar os dados:", error);
            return; // Interrompe a execução se houver erro
        }
    }

    const termoBusca = campoBusca.value.toLowerCase();
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores
    for (let dado of dados){
        const card = document.createElement("article");
        card.innerHTML = `<h2>${dado.nome}</h2>
                          <p><strong>Ano:</strong> ${dado.data_criacao}</p>
                          <p>${dado.descricao}</p>
                          <a href="${dado.link}" target="_blank">Saiba mais</a>`;
        cardContainer.appendChild(card);
    }
}