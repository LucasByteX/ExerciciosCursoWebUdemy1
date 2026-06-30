/* 19) O cardápio de uma lanchonete é o seguinte:
Código 100 - Cachorro Quente  R$3,00
Código 200 - Hambúrguer Simples  R$4,00
Código 300 - Cheeseburguer  R$5,50
Código 400 - Bauru  R$7,50
Código 500 - Refrigerante  R$3,50
Código 600 - Suco  R$2,80
Implemente uma função que receba como parâmetros o código do item pedido, a quantidade e calcule o valor
a ser pago por aquele lanche. Considere que a cada execução somente será calculado um item. Use o
comando switch. Crie um caso default para produto não existente. */

function lanchonete(codigo, quantidade) {
    switch (codigo) {
        case 100:
            return `${quantidade}x Cachorro Quente | valor: R$${(3 * quantidade).toFixed(2)}`;
        case 200:
            return `${quantidade}x Hambúrguer Simples | valor: R$${(4 * quantidade).toFixed(2)}`;
        case 300:
            return `${quantidade}x Cheeseburguer | valor: R$${(5.50 * quantidade).toFixed(2)}`;
        case 400:
            return `${quantidade}x Bauru | valor: R$${(7.50 * quantidade).toFixed(2)}`;
        case 500:
            return `${quantidade}x Refrigerante | valor: R$${(3.50 * quantidade).toFixed(2)}`;
        case 600:
            return `${quantidade}x Suco | valor: R$${(2.80 * quantidade).toFixed(2)}`;
        default:
            return 'Produto não existente.';
    }
}
