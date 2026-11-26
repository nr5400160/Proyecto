let hora=parseInt(prompt("digite la hora de salida del vuelo"));
let minuto=parseInt(prompt("digite el minuto de salida del vuelo"));
let segundo=parseInt(prompt("digite el segundo de salida del vuelo"));
let duracion_h=parseInt(prompt("digite la duracion de horas del vuelo"));
let duracion_m=parseInt(prompt("digite la duracion de minutos del vuelo"));
let duracion_s=parseInt(prompt("digite la duracion de segundos del vuelo"));


let salida;
let duracion;
let total_llegada;
let hora_llegada;
let minuto_llegada;
let segundo_llegada;

salida=(hora*3600)+(minuto*60)+segundo;
duracion=(duracion_h*3600)+(duracion_m*60)+duracion_s;
total_llegada=salida+duracion;
hora_llegada=Math.floor(total_llegada/3600)%24;
minuto_llegada=Math.floor((total_llegada%3600)/60); 
segundo_llegada=total_llegada%60;

let HH = String(hora_llegada).padStart(2, '0');
let mm = String(minuto_llegada).padStart(2, '0');
let ss = String(segundo_llegada).padStart(2, '0');
let resultado=(hora,minuto,segundo,duracion_h,duracion_m,duracion_s);

let resultado_formateado = HH + ":" + mm + ":" + ss;

console.log("La hora de llegada del vuelo es: " + resultado_formateado);







