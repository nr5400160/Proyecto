let n=parseInt(prompt("digite un numero:"));
let d=parseInt(prompt("digite uotro numero:"));
 if (d==0)
    {
        console.log("El divisor (d) no puede ser cero.");
       console.log=(0);
    }
    else{
        if (n%(2*d)===0){
            console.log("el numero es divisible por 2"+d);
            console.log(2);
        }

    }
     if (n%d===0)
    {
        console.log("el numero  es divisible entre "+d+"pero no entre 2"+d);
        console.log(1);
    }

    else
    {
        console.log("el numero no es divisible")
        console.log(0);
    }
