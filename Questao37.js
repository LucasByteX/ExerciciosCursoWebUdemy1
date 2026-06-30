/* 37) Escreva duas funções, uma para progressão aritmética e uma para progressão geométrica que recebam
como parâmetros um número n (número de termo), a1 (o primeiro termo) e r (a razão) e escreva os n termos,
bem como a soma dos elementos. */

function progreessaoAritmetica(a1, r, n) {
    let saidaString = '';
    let valorFinal = a1;
    saidaString += a1 + ' ';

    for (let i = 1; i < n; i++) {
        a1 += r;
        saidaString += `${a1} `;
        valorFinal += a1;
    }

    console.log(`Sequencia: ${saidaString}`);
    console.log(`Soma: ${valorFinal}`);
}

function progreessaoGeometrica(a1, r, n) {
    let saidaString = '';
    let valorFinal = a1;
    saidaString += a1 + ' ';

    for (let i = 1; i < n; i++) {
        a1 *= r;
        saidaString += `${a1} `;
        valorFinal += a1;
    }

    console.log(`Sequencia: ${saidaString}`);
    console.log(`Soma: ${valorFinal}`);
}
