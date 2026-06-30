/* 13) Crie um programa que exibe se um dia é dia útil, fim de semana ou dia inválido dado o número referente ao
dia. Considere que domingo é o dia 1 e sábado é o dia 7. Utilize a estrutura Switch. */

function semanaValida(dia) {
    switch (dia) {
        case (1):
            return 'fim de semana';
        case (2):
            return 'dia útil';
        case (3):
            return 'dia útil';
        case (4):
            return 'dia útil';
        case (5):
            return 'dia útil';
        case (6):
            return 'dia útil';
        case (7):
            return 'fim de semana';
        default:
            return 'dia inválido';
    }
}
