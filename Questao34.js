/* 34) Construa uma função que receberá duas Strings de tamanhos variados e que retornará True ou False caso
todos os caracteres (independentemente de ser maiúsculo ou minúsculo) estejam contidos em ambas palavras. */

function stringInclusa(string1, string2) {
    string1 = string1.toUpperCase();
    string2 = string2.toUpperCase();

    for (let i = 0; i < string1.length; i++) {
        if (!(string2.includes(string1[i]))) {
            return false;
        }
    }
    for (let i = 0; i < string2.length; i++) {
        if (!(string1.includes(string2[i]))) {
            return false;
        }
    }
    return true;
}
