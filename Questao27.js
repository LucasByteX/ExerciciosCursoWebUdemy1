/* 27) Construa uma função que receba como parâmetros as alturas e as taxas de crescimento anuais de duas
crianças e calcule se existe uma criança menor, caso exista se a criança menor ultrapassará a maior e em
quantos anos isso acontecerá. Utilize centímetros para as unidades de medida. */

function child(altura1, taxa1, altura2, taxa2) {
    if (altura1 > altura2) {
        if (taxa1 >= taxa2) {
            console.log('A Primeira é maior e de acordo com a taixa n ultrapassa');
        }
        else {
            let anos = 0;
            while (altura1 >= altura2) {
                altura1 += taxa1;
                altura2 += taxa2;
                anos++;
            }
            console.log(`A segunda vai utrapassar a primeira em ${anos} anos`);
            console.log(`A primeira teria ${altura1.toFixed(2)}cm e a segunda teria ${altura2.toFixed(2)}cm`);
        }
    }
    else if (altura2 > altura1) {
        if (taxa2 >= taxa1) {
            console.log(`taxa2=${taxa2}, taxa1=${taxa1}`);
            console.log('A Segunda é maior e de acordo com a taixa n ultrapassa');
        }
        else {
            let anos = 0;
            while (altura2 >= altura1) {
                altura1 += taxa1;
                altura2 += taxa2;
                anos++;
            }
            console.log(`A primeira vai utrapassar a segunda em ${anos} anos`);
            console.log(`A primeira teria ${altura1.toFixed(2)}cm e a segunda teria ${altura2.toFixed(2)}cm`);
        }
    }
    else {
        console.log('Ambas tem a mesma altura');
    }
}
