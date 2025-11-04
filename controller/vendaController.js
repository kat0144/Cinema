class VendaController {
    constructor() {
        this.sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
        this.filmes = JSON.parse(localStorage.getItem("filmes")) || [];
        this.salas = JSON.parse(localStorage.getItem("salas")) || [];
        this.ingressos = JSON.parse(localStorage.getItem("ingressos")) || [];
        this.init();
    }

    init() {
        this.carregarSessaoDaURL();
        document.getElementById("formVenda").addEventListener("submit", (e) => this.salvarIngresso(e));
    }

    // Carrega a sessão da URL e exibe as informações
    carregarSessaoDaURL() {
        const params = new URLSearchParams(window.location.search);
        const idSessao = params.get("sessao");

        if (!idSessao) {
            alert("Nenhuma sessão selecionada!");
            return;
        }

        const sessao = this.sessoes.find(s => s.idSessao == idSessao);
        if (!sessao) {
            alert("Sessão não encontrada!");
            return;
        }

        const filme = this.filmes.find(f => f.idFilme == sessao.filme);
        const sala = this.salas.find(s => s.idSala == sessao.sala);

        const info = `
Filme: ${filme ? filme.titulo : "Desconhecido"}
Sala: ${sala ? sala.nomeSala : "Desconhecida"}
Data/Hora: ${sessao.dataHora}
Preço: R$ ${sessao.preco.toFixed(2)}
Idioma: ${sessao.idioma}
Formato: ${sessao.formato}
        `;

        document.getElementById("infoSessao").value = info;
        document.getElementById("sessaoSelecionada").value = idSessao; // salva qual sessão é
    }

    // Salva o ingresso no localStorage
    salvarIngresso(event) {
        event.preventDefault();

        const nomeCliente = document.getElementById("nomeCliente").value.trim();
        const cpf = document.getElementById("cpf").value.trim();
        const assento = document.getElementById("assento").value.trim();
        const tipoPag = document.getElementById("pagamento").value;
        const idSessao = document.getElementById("sessaoSelecionada").value;

        if (!nomeCliente || !cpf || !assento || !tipoPag) {
            alert("Preencha todos os campos!");
            return;
        }

        const novoIngresso = {
            id: Date.now(),
            nomeCliente: nomeCliente,
            cpf: cpf,
            assento: assento,
            tipoPag: tipoPag,
            idSessao: idSessao
        };

        this.ingressos.push(novoIngresso);
        localStorage.setItem("ingressos", JSON.stringify(this.ingressos));

        alert("Ingresso registrado com sucesso!");
        window.location.href = "sessoes.html";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new VendaController();
});
