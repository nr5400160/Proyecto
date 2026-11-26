let id=parseInt(prompt("digite un numero de id"));
let numero_original=String(id);
let numero_revertido = numero_original.split('').reverse().join('');
let es_par=id%2===2;
let es_palindromo=numero_original===numero_revertido;
let resultado;

if (es_palindromo && !es_par) {
    resultado = "girl";
} else if (es_par && es_palindromo) {
    resultado = "boy";
} else if (es_par && !es_palindromo) {
    resultado = "man";
} else if (!es_par && !es_palindromo) {
    resultado = "woman";
} 

console.log(resultado);