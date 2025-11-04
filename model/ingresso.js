export class Ingresso {
    constructor(id, nomeCliente, cpf, assento, tipoPag) {
        this.id = id;
        this.nomeCliente = nomeCliente;
        this.cpf = cpf;
        this.assento = assento;
        this.tipoPag = tipoPag;
    }

    getId(){
        return this.id;
    }
    setId(id){
        this.id = id;
    }

    getnomeCliente(){
        return this.nomeCliente;
    }
    setnomeCliente(nomeCliente){
        this.nomeCliente = nomeCliente;
    }

    getCpf(){
        return this.cpf;
    }
    setCpf(cpf){
        this.cpf = cpf;
    }


    geTipoPag(){
        return this.tipoPag;
    }
    seTipoPag(tipoPag){
        this.tipoPag = tipoPag;
    }


    getAssento(){
        return this.assento;
    }
    setAssento(assento){
        this.assento = assento;
    }

    //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
    // toString
    toString(){
        return console.log(`{ ${this.id}, ${this.nomeCliente}, ${this.cpf}, ${this.assento}, ${this.tipoPag},`)
    }

   
}