/* 08) Pedro joga N jogos de basquete por temporada. Para saber como está ele está progredindo, ele mantém
registro de todos os as pontuações feitas por jogo. Após cada jogo ele anota no novo valor e confere se o
mesmo é maior ou menor que seu melhor e pior desempenho. Dada uma lista string = "pontuação1 pontuação2
pontuação3 etc..", escreva uma função que ao recebê-la irá comparar os valores um a um e irá retornar um
vetor com o número de vezes que ele bateu seu recorde de maior número de pontos e quando fez seu pior
jogo. (Número do pior jogo).
Obs.: O primeiro jogo não conta como novo recorde do melhor.
Exemplo:
String: "10 20 20 8 25 3 0 30 1"
Retorno: [3, 7] */

function record(jogos) {
    let array = jogos.split(' ').map(Number);
    let recorde = array[0];
    let pior = array[0];
    let posPior = 0;
    let quebras = 0;
    for (let i = 1; i < array.length; i++) {
        if (array[i] > recorde) {
            quebras++;
            recorde = array[i];
        }
        else if (array[i] < pior) {
            pior = array[i];
            posPior = i + 1;
        }
    }
    return [quebras, posPior];
}
