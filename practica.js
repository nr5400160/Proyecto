//ejercicio 1

function CualEsMayor(a,b) {
    if(a>b){
        return a;

    } else {
        return b;
    }

}

let mayora=prompt("digite un numero");
let mayorb=prompt("digite otro numero");

let a=Number(mayora);
let b=Number(mayorb);
console.log(CualEsMayor(a,b));


//ejercicio 2

function Resolucion(ancho,alto){
    if(ancho>=7680 && alto>=4320){
        return "8K";
    }else if(ancho>=3840 && alto>=2160){
        return "4k";
    }else if(ancho>=2560 && alto>=1440){
        return "WQHD";
    }else if(ancho>=1920 && alto>=1080){
        return "FHD"
    }else if(ancho>=1280 && alto>=720){
        return "HD";
    }else{
        return false;
    }
}

let nombre=Resolucion(3587,1460);
console.log(nombre);

//ejercicio 3

function getarray(arr,ind){
    arr=[1,2,3];


    if(ind<0 || arr.length<=ind){
        return "no existe el elemento";
    }


    return arr[ind];

   
}

let resultado=getarray([1,2,3],4);
console.log(resultado);

//ejercicio4

let i=0;
while(i<= 10){
    if(i%2 !==0){
        console.log("impar: ",i);
    }
    i++;
}

//ejercicio 5

const ar=[2,5,7,15,-5,-100,11,559];

function getMayoryMenor(arr){
    let menor=arr[0];
    let mayor=arr[0];

    for(numero of arr){
        menor=menor<numero ?menor:numero;
        mayor=mayor>numero ?mayor:numero;
    }
    return [mayor,menor];

}
let numeros=getMayoryMenor(ar);
console.log(numeros);


//ejercio 6

let num1;
let num2;

num1=parseInt(prompt("digite un numero (6)"));
num2=parseInt(prompt("digite otro numero (6)"));

if (num1==num2){
    console.log("los numeros son iguales");

}else{
    if(num1>num2){
        console.log(num1+" es mayor que "+num2);
    }else{
        console.log(num2+"es mayor que "+num1);
    }
}

//ejercicio 7
var j;
for(j=0;j>=10;j++){
    console.log("numero: "+j);

}

