/* 33) Crie três vetores, chamados vetorInteiro, vetorString e vetorDouble. Cada um destes vetores deverá conter
quatro valores, sendo o primeiro com valores inteiros, o segundo com strings e o terceiro com valores decimais.
Declarados os vetores, utilize a função de união concat() de duas maneiras diferentes para unir os vetores, e
mostre o resultado no console. Todos os elementos do vetor resultado deverão aparecer no console. */

function uniaoConcat(
    vetorInteiro = [1, 2, 3, 4],
    vetorString = ['Meu', 'nome', 'é', 'Lucas'],
    vetorDouble = [0.1, 0.2, 0.3, 0.4]
) {
    let vetor1 = vetorInteiro.concat(vetorString, vetorDouble);
    let vetor2 = vetorInteiro.concat(vetorString).concat(vetorDouble);

    console.log(vetor1);
    console.log(vetor2);
}
