/* 30) Escreva um algoritmo que percorre um vetor de inteiros e defina o maior e menor valor dentro do vetor. */

function vetorMaiorMenor(vetor) {
    let maior = vetor[0], menor = vetor[0];

    vetor.forEach(element => {
        if (element > maior) {
            maior = element;
        }
        if (element < menor) {
            menor = element;
        }
    });
    return `Maior elemento: ${maior}. Menor elemento: ${menor}`;
}
