export class Sessao {
    constructor(idSessao, filme, sala, dataHora, preco, idioma, formato) {
        this.idSessao = idSessao;
        this.filme = filme;
        this.sala = sala;
        this.dataHora = dataHora;
        this.preco = preco;
        this.idioma = idioma;
        this.formato = formato;
    }


    getId() {
        return this.idSessao;
    }
    setId(idSessao) {
        this.idSessao = idSessao;
    }

    getDataHora() {
        return this.dataHora;
    }
    setDataHora(dataHora) {
        this.dataHora = dataHora;
    }

    getPreco() {
        return this.preco;
    }
    setPreco(preco) {
        this.preco = preco;
    }

    getIdioma() {
        return this.idioma;
    }
    setIdioma(idioma) {
        this.idioma = idioma;
    }

    getFormato() {
        return this.formato;
    }
    setFormato(formato) {
        this.formato = formato;
    }


    getFilme() {
        return this.filme;
    }
    setFilme(filme) {
        this.filme = filme;
    }
     
    getSala() {
        return this.sala;
    }
    setSala(sala) {
        this.sala = sala;
    }


    // =============================================================
    // toString
    toString() {
        return console.log(`{ ${this.idSessao}, ${this.filme}, ${this.sala}, ${this.dataHora}, ${this.preco}, ${this.idioma}, ${this.formato} }`);
    }
}
