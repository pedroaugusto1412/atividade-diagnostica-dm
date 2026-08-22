let nome = "Mariana Alves";
let nota1 = 8.0;
let nota2 = 7.0;
let frequencia = 82;


let media = (nota1 + nota2) / 2;


let situacao;

if (frequencia < 75) {
    situacao = "Reprovado por frequência";
} else if (media >= 7) {
    situacao = "Aprovado";
} else if (media >= 5) {
    situacao = "Recuperação";
} else {
    situacao = "Reprovado por nota";
}


console.log("Aluno:", nome);
console.log("Média:", media.toFixed(2));
console.log("Frequência:", frequencia + "%");
console.log("Situação:", situacao);