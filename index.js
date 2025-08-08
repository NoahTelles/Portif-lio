const projetos = [
    { id: 1, link: "https://noahtelles.github.io/Trabalho_Flappy/", nome: "Flappy Bird Quadrado", resumo: "Projeto feito com o intuito de fazer os alunos compreenderem e conhecerem melhor uma nova linguagem, o JavaScript, por meio de um trabalho divertido", imagem: "img/flappy.png" },
    { id: 2, link: "https://noahtelles.github.io/Trabalho_E-Commerce/produtos.html", nome: "Carrinho de produtos", resumo: "Projeto feito com o intuito de fazer os alunos conhecerem o funcionamento de um local storage através da criação de um site de produtos.", imagem: "img/car.png" },
    { id: 3, link: "https://noahtelles.github.io/Trabalho_API/", nome: "Dashboard do Clima", resumo: "Projeto feito com o intuito de fazer os alunos entenderem o funcionamento e como criar uma API, utilizando Json, e aplicá-la em em site funcional.", imagem: "img/dash.png" },
    { id: 4, link: "https://noahtelles.github.io/Trabalho_Filtragem/", nome: "Catálogo de Produtos", resumo: "Projeto feito com o intuito de fazer os alunos compreenderem como é feita a filtragem em sites utilizando JavaScript através de um site de compras com tema escolido pelo aluno. ", imagem: "img/cata.png" },
    { id: 5, link: "https://noahtelles.github.io/Trabalho_ControledeGastos/menu.html", nome: "Controle de Gastos", resumo: "Projeto feito como trabalho do segundo trimetre, para que apliquemos os conhecimentos adquiridos em um site, contendo três possiveis temas no qual aluno escolia.", imagem: "img/con.png" },
];

function renderizarProjetos() {
    const container = document.getElementById("lista-projetos");
    projetos.forEach(projeto => {
        const col = document. createElement("div");
        col.className = "col-md-4";
        col.innerHTML = `
            <div class="card mb-4">
                <img src="${projeto.imagem}" class="card-img-top" alt="${projeto.nome}">
                <div class="card-body">
                <h5 class="card-title">${projeto.nome}</h5>
                <p class="card-text">${projeto.resumo}</p>
                <a href="${projeto.link}" class="btn btn-secondary mt-4">Ir para o Site</a>
                </div>
            </div>
        `;
    container. appendChild(col);
    });
}
    
renderizarProjetos ();