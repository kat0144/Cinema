import { Sala } from "../model/sala.js";

class SalaController {
    constructor() {
        this.listaSalas = [];
        this.idEmEdicao = null;
        this.init();
    }

    init() {
        const btnNovaSala = document.getElementById("btnNovaSala");
        const btnFecharModal = document.getElementById("btnFecharModalSala");
        const btnCancelar = document.querySelector(".btn-secondary[data-bs-dismiss='modal']");
        const btnSalvarSala = document.getElementById("btnSalvarSala");
        const btnExcluirSala = document.getElementById("btnExcluirSala");

        btnNovaSala.addEventListener("click", this.abrirModalCadastro.bind(this));
        btnSalvarSala.addEventListener("click", this.salvar.bind(this));
        btnCancelar.addEventListener("click", () => {
            this.limparFormulario();
            this.fecharModal("idModalSala");
        });
        btnFecharModal.addEventListener('click',() =>{
            this.limparFormulario();
            this.fecharModal("idModalSala")
        })
        
        btnExcluirSala.addEventListener("click", () => this.excluir(this.idParaExcluir));

        this.carregarSalasDoLocalStorage();
    }

    salvar() {
        const sala = this.criarSalaDoFormulario();

        if (this.idEmEdicao) {
            // Atualiza sala existente
            const index = this.listaSalas.findIndex(s => s.idSala === this.idEmEdicao);
            this.listaSalas[index] = sala;
        } else {
            // Adiciona nova sala
            this.listaSalas.push(sala);
        }

        this.salvarNoLocalStorage();
        this.atualizarTabela();
        this.fecharModal("idModalSala");
    }

    criarSalaDoFormulario() {
        return new Sala(
            this.idEmEdicao || Date.now(),
            document.getElementById("nomeSala").value,
            parseInt(document.getElementById("capacidade").value),
            document.getElementById("tipo").value
        );
    }

    salvarNoLocalStorage() {
        localStorage.setItem("salas", JSON.stringify(this.listaSalas));
    }

    carregarSalasDoLocalStorage() {
        const salasSalvas = localStorage.getItem("salas");
        if (salasSalvas) {
            this.listaSalas = JSON.parse(salasSalvas);
            this.atualizarTabela();
        }
    }

    atualizarTabela() {
        const tbody = document.querySelector("#tabelaSalas tbody");
        tbody.innerHTML = "";
        this.listaSalas.forEach(sala => {
            const tr = document.createElement("tr");
            console.log(sala)
            tr.innerHTML = `
                <td>${sala.idSala}</td>
                <td><strong>${sala.nomeSala}</strong></td>
                <td>${sala.capacidade}</td>
                <td>${sala.tipo}</td>
                <td>
                    <button class="btn btn-warning btn-sm btn-editar" data-id="${sala.idSala}">
                        <i class="bi bi-pencil-square"></i>
                    </button>
                    &nbsp;
                    <button class="btn btn-danger btn-sm btn-excluir" data-id="${sala.idSala}">
                        <i class="bi bi-trash-fill"></i>
                    </button>
                </td>
            `;
            tbody.appendChild(tr);

            // Eventos dos botões
            tr.querySelector(".btn-editar").addEventListener("click", () => this.abrirModalEdicao(sala));
            tr.querySelector(".btn-excluir").addEventListener("click", () => this.abrirModalExcluir(sala.idSala));
        });
    }

    excluir(idSala) {
        this.listaSalas = this.listaSalas.filter(sala => sala.idSala !== idSala);
        this.salvarNoLocalStorage();
        this.atualizarTabela();
    }

    abrirModalCadastro() {
        this.limparFormulario();
        this.idEmEdicao = null;
        document.getElementById("idModalSalaTitulo").textContent = "Cadastrar Sala";

        const modal = new bootstrap.Modal(document.getElementById("idModalSala"));
        modal.show();
    }

    abrirModalEdicao(sala) {
        this.idEmEdicao = sala.idSala;
        document.getElementById("nomeSala").value = sala.nomeSala;
        document.getElementById("capacidade").value = sala.capacidade;
        document.getElementById("tipo").value = sala.tipo;

        document.getElementById("idModalSalaTitulo").textContent = "Editar Sala";
        const modal = new bootstrap.Modal(document.getElementById("idModalSala"));
        modal.show();
    }

    abrirModalExcluir(idSala) {
        this.idParaExcluir = idSala;
        const modal = new bootstrap.Modal(document.getElementById("modalExcluirSala"));
        modal.show();
    }

    limparFormulario() {
        const form = document.getElementById("formSala").reset();
        this.idEmEdicao = null;
    }

    fecharModal(modalId) {
        const modalElement = document.getElementById(modalId);
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        if (modalInstance) {
             modalInstance.hide();
        }

        document.body.classList.remove("modal-open");
        document.body.style.removeProperty("overflow");
        document.body.style.removeProperty("padding-right");
    
        const backdrop = document.querySelector(".modal-backdrop");
        if (backdrop) {
            backdrop.remove();
        }
    }
}

// Inicializa o controller
document.addEventListener("DOMContentLoaded", () => {
    const salaController = new SalaController();
    window.salaController = salaController;
});
