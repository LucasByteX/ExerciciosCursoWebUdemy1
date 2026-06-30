/* 32) Construir um algoritmo que calcule a média aritmética dos valores de um vetor de inteiros. */

function mediaInteiros(vetor) {
    let soma = 0;

    vetor.forEach(element => {
        soma += element;
    });
    return soma / vetor.length;
}
