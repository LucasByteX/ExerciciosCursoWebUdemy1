/* 38) Escreva uma função que receba dois parâmetros início e fim. Essa função deve imprimir todos os números
ímpares que estão entre esses valores. Por padrão os valores devem ser 0 para início e 100 para fim. Atente
para corrigir a ordem dos parâmetros caso a função receba o valor maior antes do menor. */

function imparesIntervalo(inicio = 0, fim = 100) {
    let saida = '';
    if (inicio >= fim) {
        let aux = fim;
        fim = inicio;
        inicio = aux;
    }

    for (i = inicio; i < fim + 1; i++) {
        if (!(i % 2 == 0)) {
            saida += `${i} `;
        }
    }
    console.log(saida);
}
