/* 23) Escreva um algoritmo que leia o código de um aluno e suas três notas. Calcule a média ponderada do
aluno, considerando que o peso para a maior nota seja 4 e para as duas restantes, 3. Mostre o código do
aluno, suas três notas, a média calculada e uma mensagem "APROVADO" se a média for maior ou igual a 5 e
"REPROVADO" se a média for menor que 5. Repita a operação até que o código lido seja negativo. */

function notaPonderada(codigo, nota1, nota2, nota3) {
    let array = [nota1, nota2, nota3];
    let posMaior = 0;
    let valorMaior = 0;
    for (let i = 0; i < 3; i++) {
        if (array[i] > valorMaior) {
            valorMaior = array[i];
            posMaior = i;
        }
    }
    let divisor = 0;
    for (let i = 0; i < 3; i++) {
        (i == posMaior) ? divisor += array[i] * 4 : divisor += array[i] * 3;
    }
    return divisor / 10;
}
