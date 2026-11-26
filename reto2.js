let peso=parseFloat(prompt("digite su peso: "));
let altura=parseFloat(prompt("Digite su altura: "));
peso_lb=peso*0.45;
altura_inch=altura*0.025;
let bm1=peso_lb/(altura_inch**2);
console.log("su bmi es de: "+bm1);