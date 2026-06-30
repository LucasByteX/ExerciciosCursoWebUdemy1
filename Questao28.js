/* 28) Ler um vetor de números inteiros e imprimir quantos são pares e quantos são ímpares. */

function contadorParesImpares(vetor) {
    let impares = 0, pares = 0;

    vetor.forEach(element => {
        (element % 2 == 0) ? pares++ : impares++;
    });

    console.log(`Pares: ${pares} | Impares: ${impares}`);
}
