let s1=parseFloat(prompt("digite el lado s1: "));
let s2=parseFloat(prompt("digite el lado s2: "));
let s3=parseFloat(prompt("difite el lado s3: "));

let semiP=(s1+s2+s3)/2
let area=Math.sqrt(semiP * (semiP-s1) * (semiP-s2) * (semiP-s3)); 
console.log("el area del triangulo es de: "+area);
