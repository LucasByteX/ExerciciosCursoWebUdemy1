/* 21) Criar um programa para identificar o valor a ser pago por um plano de saúde dada a idade do conveniado
considerando que todos pagam R$ 100 mais um adicional conforme a seguinte tabela:
1) crianças com menos de 10 anos pagam R$80;
2) conveniados com idade entre 10 e 30 anos pagam R$50;
3) conveniados com idade acima de 30 e até 60 anos pagam R$ 95;
4) conveniados acima de 60 anos pagam R$130. */

function convenioIdade(idade) {
    if (idade < 10) {
        return 'Valor R$180 reais';
    }
    else if (idade >= 10 && idade <= 30) {
        return 'Valor R$150 reais';
    }
    else if (idade > 30 && idade <= 60) {
        return 'Valor R$195 reais';
    }
    else {
        return 'Valor R$230 reais';
    }
}
