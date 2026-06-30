/* 36) Crie duas funções que recebem dois parâmetros, um vetor com apenas valores numéricos e um número
inteiro. Faça com que a primeira função retorne outro vetor que será resultado da multiplicação de cada
elemento pelo número passado como parâmetro. A segunda função fará o mesmo da primeira se e somente se
o valor do elemento for maior que 5. */

function elementosMultiplicados(vetor = [1, 2, 3, 4, 5, 6], produto = 2) {
    let novoVetor = [];
    vetor.forEach(element => {
        novoVetor.push(element * produto);
    });
    return novoVetor;
}

function elementosMultiplicadosV(vetor = [1, 9, 3, 10, 5, 6], produto = 2) {
    let novoVetor = [];
    vetor.forEach(element => {
        (element > 5) ? novoVetor.push(element * produto) : novoVetor.push(element);
    });
    return novoVetor;
}
