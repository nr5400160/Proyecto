let cambio=parseInt(prompt("digite cantidad de dinero deseado"));
let A=0;
let B=0;
let C=0;
let D=0;
A=Math.floor(cambio/500);
cambio=cambio%500;
B=Math.floor(cambio/200);
cambio=cambio%200;
C=Math.floor(cambio/100);
cambio=cambio%100;
D=Math.floor(cambio/50);
cambio=cambio%50;
console.log("monedas a entregar: "+A+", "+B+", "+C +", "+D);

