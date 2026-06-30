/* 31) Escrever um algoritmo que percorre um vetor de inteiros, conta quantos números negativos há nesse vetor
e imprime a quantidade no console. */

function vetorNegativos(vetor) {
    let negativos = 0;

    vetor.forEach(element => {
        if (element < 0) {
            negativos++;
        }
    });

    console.log(`Tem ${negativos} numeros negativos`);
}
