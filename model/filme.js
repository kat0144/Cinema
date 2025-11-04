export class Filme {
    constructor(idFilme, titulo, descricao, genero, classificacao, duracao, dataEstreia){
        this.idFilme = idFilme;
        this.titulo = titulo;
        this.descricao = descricao;
        this.genero = genero;
        this.classificacao = classificacao; 
        this.duracao = duracao;
        this.dataEstreia = dataEstreia; 
        
    }

    getId(){
        return this.idFilme;
    }
    setId(idFilme){
        this.idFilme = idFilme;
    }


    getTitulo(){
        return this.titulo;
    }
    setTitulo(titulo){
        this.titulo = titulo;
    }

    getDescricao(){
        return this.descricao;
    }
    setDescricao(descricao){
        this.descricao = descricao;
    }


    getGenero(){
        return this.genero;
    }
    setGenero(genero){
        this.genero = genero;
    }


    getClassificacao(){
        return this.classificacao;
    }
    setClassificacao(classificacao){
        this.classificacao = classificacao;
    }


    getDuracao(){
        return this.duracao;
    }
    setDuracao(duracao){
        this.duracao = duracao;
    }


    getDataEstreia(){
        return this.dataEstreia;
    }
    setDataEstreia(dataEstreia){
        this.dataEstreia = dataEstreia;
    }


    //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
    // toString
    toString(){
        return console.log(`{ ${this.idFilme}, ${this.titulo}, ${this.descricao}, ${this.genero}, ${this.classificacao}, ${this.duracao}, ${this.dataEstreia},`)
    }
}