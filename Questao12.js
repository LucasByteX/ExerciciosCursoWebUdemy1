/* 12) Faça um algoritmo que calcule o fatorial de um número. */

function fatorial(num) {
    if (num == 0) {
        return 1;
    }
    else if (num < 0) {
        return 'Não existe Fatorial de Numero negativo';
    }
    let resultado = num;
    for (let i = num - 1; i > 0; i--) {
        resultado *= i;
    }
    return resultado;
}
