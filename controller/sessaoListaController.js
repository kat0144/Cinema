import { Sessao } from "../model/sessao.js";

class ListagemSessaoController {
    constructor() {
        this.listaSessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
        this.init();
    }

    init() {
        this.atualizarTabela();
    }


    carregarFilmes() {
        const filmesSalvos = JSON.parse(localStorage.getItem("filmes")) || [];
        const selectFilme = document.getElementById("selectFilme");
        selectFilme.innerHTML = "<option value=''>Selecione um filme</option>";

        filmesSalvos.forEach(filme => {
            const opt = document.createElement("option");
            opt.value = filme.idFilme;
            opt.textContent = filme.titulo;
            selectFilme.appendChild(opt);
        });
    }

    carregarSalas() {
        const salasSalvas = JSON.parse(localStorage.getItem("salas")) || [];
        const selectSala = document.getElementById("selectSala");
        selectSala.innerHTML = "<option value=''>Selecione uma sala</option>";

        salasSalvas.forEach(sala => {
            const opt = document.createElement("option");
            opt.value = sala.idSala;
            opt.textContent = sala.nomeSala;
            selectSala.appendChild(opt);
        });
    }

    carregarSessoesDoLocalStorage() {
        const sessoesSalvas = localStorage.getItem("sessoes");
        if (sessoesSalvas) {
            this.listaSessoes = JSON.parse(sessoesSalvas);
            this.atualizarTabela();
        }

    }

    atualizarTabela() {
        const tbody = document.querySelector("#tabelaSessoesListagem tbody"); // <-- corrigido o id
        tbody.innerHTML = "";

        this.listaSessoes.forEach(sessao => {
            const filme = this.obterNomeFilme(sessao.filme);
            const sala = this.obterNomeSala(sessao.sala);

            const tr = document.createElement("tr");
            console.log(sessao)
            tr.innerHTML = `
                <td>${filme}</td>
                <td>${sala}</td>
                <td>${sessao.dataHora}</td>
                <td>R$ ${sessao.preco.toFixed(2)}</td>
                <td>${sessao.idioma}</td>
                <td>${sessao.formato}</td> 
                <td>
                  <button class="btn btn-success btn-sm btnComprar" data-id="${sessao.idSessao}">Comprar</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        document.querySelectorAll(".btnComprar").forEach(btn => {
            btn.addEventListener('click', (e) => this.redirecionarVenda(e.target.dataset.id));
        });
        
    }

    obterNomeFilme(idFilme) {
        const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
        const filme = filmes.find(f => f.idFilme == idFilme);
        return filme ? filme.titulo : "—";
    }

    obterNomeSala(idSala) {
        const salas = JSON.parse(localStorage.getItem("salas")) || [];
        const sala = salas.find(s => s.idSala == idSala);
        return sala ? sala.nomeSala : "—";
    }


    redirecionarVenda(idSessao) {
        window.location.href = `vendaIngressos.html?sessao=${idSessao}`;

    }

}

document.addEventListener("DOMContentLoaded", () => {
    new ListagemSessaoController();
});
