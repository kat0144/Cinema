 export class Sala {
    constructor(idSala, nomeSala, capacidade, tipo) {
        this.idSala = idSala;
        this.nomeSala = nomeSala;
        this.capacidade = capacidade;
        this.tipo = tipo; 
    }

    getId(){
        return this.idSala;
    }
    setId(idSala){
        this.idSala = idSala;
    }

    getnomeSala(){
        return this.nomeSala;
    }
    setnomeSala(nomeSala){
        this.nomeSala = nomeSala;
    }

    getCapacidade(){
        return this.capacidade;
    }
    setCapacidade(capacidade){
        this.capacidade = capacidade;
    }

    geTipo(){
        return this.tipo;
    }
    setTipo(tipo){
        this.tipo = tipo; 
    }

    //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
    // toString
    toString(){
        return console.log(`{ ${this.idSala}, ${this.nomeSala}, ${this.capacidade}, ${this.tipo},`)
    }

   
}