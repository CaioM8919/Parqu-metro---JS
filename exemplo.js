// Objeto literal
const pessoa = { nome: "Carlos", idade: 20}

// Criar uma classe
class Veiculo{
    //Método construtor
    constructor(marca, modelo, ano){
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;

        //Atributo privado para indicar se o veiculo está ligado
        this._ligado = false;
    }

    //Métodos
    ligar(){
        this._ligado = true;
        console.log("O veículo foi ligado")

    }
    desligar(){
        this._ligado = false;
        console.log("O veículo foi desligado")
    }
    // Método getter para obter valor do atributo privado
    get ligado(){
        return this.ligado;
    }
}

// Herança
class Moto extends Veiculo{
    constructor(marca, modelo, ano){
        super(marca, modelo, ano);
    }
}
const motoNova = new Moto("Yamaha", "F606", 2024);
console.log(motoNova);
motoNova.ligar();
