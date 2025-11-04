import { Sessao } from "../model/sessao.js";

class SessaoController {
    constructor() {
        this.listaSessoes = [];
        this.idEmEdicao = null;
        this.init();
    }

    init() {
        const btnNovaSessao = document.getElementById("btnNovaSessao");
        const btnFecharModal = document.getElementById("btnFecharModalSessao");
        const btnCancelar = document.querySelector(".btn-secondary[data-bs-dismiss='modal']");
        const btnSalvarSessao = document.getElementById("btnSalvarSessao");
        const btnExcluirSessao = document.getElementById("btnExcluirSessao");

        btnNovaSessao.addEventListener("click", this.abrirModalCadastro.bind(this));

        btnSalvarSessao.addEventListener("click", this.salvar.bind(this));

        btnFecharModal.addEventListener("click", () => {
            this.limparFormulario();
            this.fecharModal("idModalSessao");
        });
        btnCancelar.addEventListener("click", () => {
            this.limparFormulario();
            this.fecharModal("idModalSessao");
        });
        btnExcluirSessao.addEventListener("click", () => this.excluir(this.idParaExcluir));

        this.carregarFilmes();
        this.carregarSalas();
        this.carregarSessoesDoLocalStorage();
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

    salvar() {
        const form = document.getElementById("formSessao");
        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return;
        }

        const sessao = this.criarSessaoDoFormulario();

        if (this.idEmEdicao) {
            const index = this.listaSessoes.findIndex(p => p.idSessao === this.idEmEdicao);
            this.listaSessoes[index] = sessao;
        } else {
            this.listaSessoes.push(sessao);
        }

        this.salvarNoLocalStorage();
        this.atualizarTabela();
        this.fecharModal("idModalSessao");
    }

    criarSessaoDoFormulario() {
        return new Sessao(
            this.idEmEdicao || Date.now(),
            document.getElementById("selectFilme").value,
            document.getElementById("selectSala").value,
            document.getElementById("dataHora").value,
            parseFloat(document.getElementById("preco").value), // <-- corrigido aqui
            document.getElementById("idioma").value,
            document.getElementById("formato").value
        );
    }


    salvarNoLocalStorage() {
        localStorage.setItem("sessoes", JSON.stringify(this.listaSessoes)); //salva as sessões -> usa-se stringify porque sessão é um objeto 
    }

    carregarSessoesDoLocalStorage() {
        const sessoesSalvas = localStorage.getItem("sessoes");
        if (sessoesSalvas) {
            this.listaSessoes = JSON.parse(sessoesSalvas);
            this.atualizarTabela();
        }

    }

    atualizarTabela() {
        const tbody = document.querySelector("#tabelaSessoes tbody"); // <-- corrigido o id
        tbody.innerHTML = "";
        this.listaSessoes.forEach(sessao => {
            const filme = this.obterNomeFilme(sessao.filme);
            const sala = this.obterNomeSala(sessao.sala);

            const tr = document.createElement("tr");
            console.log(sessao)
            tr.innerHTML = `
                <td>${sessao.idSessao}</td>
                <td>${filme}</td>
                <td>${sala}</td>
                <td>${sessao.dataHora}</td>
                <td>R$ ${sessao.preco.toFixed(2)}</td>
                <td>${sessao.idioma}</td>
                <td>${sessao.formato}</td>
                <td>
                    <button class="btn btn-warning btn-sm btn-editar" data-id="${sessao.idSessao}">Editar</button>
                    <button class="btn btn-danger btn-sm btn-excluir" data-id="${sessao.idSessao}">Excluir</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        document.querySelectorAll(".btn-editar").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = parseInt(btn.getAttribute("data-id"));
                const sessao = this.listaSessoes.find(s => s.idSessao === id);
                this.abrirModalEdicao(sessao);
            });
        });

        document.querySelectorAll(".btn-excluir").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = parseInt(btn.getAttribute("data-id"));
                this.abrirModalExcluir(id);
            });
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

    excluir(idSessao) {
        this.listaSessoes = this.listaSessoes.filter(p => p.idSessao != idSessao);
        this.salvarNoLocalStorage();
        this.atualizarTabela();
    }

    abrirModalCadastro() {
        this.limparFormulario();
        this.idEmEdicao = null;
        document.getElementById("idModalSessaoTitulo").textContent = "Cadastrar Sessão";

        const modal = new bootstrap.Modal(document.getElementById("idModalSessao"));
        modal.show();
    }

    abrirModalEdicao(sessao) {
        this.idEmEdicao = sessao.idSessao;
        document.getElementById("selectFilme").value = sessao.filme;
        document.getElementById("selectSala").value = sessao.sala;
        document.getElementById("dataHora").value = sessao.dataHora;
        document.getElementById("preco").value = sessao.preco;
        document.getElementById("idioma").value = sessao.idioma;
        document.getElementById("formato").value = sessao.formato;

        document.getElementById("idModalSessaoTitulo").textContent = "Editar Sessão";
        const modal = new bootstrap.Modal(document.getElementById("idModalSessao"));
        modal.show();
    }

    abrirModalExcluir(idSessao) {
        this.idParaExcluir = idSessao;
        const modal = new bootstrap.Modal(document.getElementById("modalExcluirSessao"));
        modal.show();
    }

    limparFormulario() {
        document.getElementById("formSessao").reset();
        this.idEmEdicao = null;
    }

    fecharModal(modalId) {
        const modalElement = document.getElementById(modalId);
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        if (modalInstance) modalInstance.hide();

        const backdrop = document.querySelector(".modal-backdrop");
        if (backdrop) backdrop.remove();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new SessaoController();
});
