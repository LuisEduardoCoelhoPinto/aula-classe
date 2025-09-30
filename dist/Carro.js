class Carro {
    modelo;
    ano;
    cor;
    //construtor
    constructor(_modelo, _ano, _cor) {
        this.modelo = _modelo;
        this.ano = _ano;
        this.cor = _cor;
    }
    acelerar(velocidade) {
        console.log(`${this.modelo} está acelerando a ${velocidade} hm/h`);
    }
    ligar() {
        const numeroAleatorio = Math.random();
        if (numeroAleatorio < 0.5) {
            return true;
        }
        else {
            return false;
        }
    }
}
export default Carro;
//# sourceMappingURL=Carro.js.map