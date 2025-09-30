//import Aluno from "./Aluno.js";
import Carro from "./Carro.js";
let Carro1 = new Carro("Ford Mustang", 1975, "Preto");
let Ligado = Carro1.ligar();
if (Ligado) {
    Carro1.acelerar(200);
}
else {
    console.log("O carro não está ligado.");
}
//let aluno1: Aluno = new Aluno("Bruno Almeida",206793, "Teologia");
//let aluno2: Aluno = new Aluno("Wueliston Coelho",365284,"Matemática");
//aluno1.estudar("Juros Compostos");
//aluno2.estudar("Anatomia");
//aluno1.entregarAtividade();
//aluno2.entregarAtividade();
//# sourceMappingURL=main.js.map