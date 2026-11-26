let nombre_materia_1 = prompt("Ingrese el nombre de la materia 1:");
let nombre_materia_2 = prompt("Ingrese el nombre de la materia 2:");
let nombre_materia_3 = prompt("Ingrese el nombre de la materia 3:");
let materias_agrado=['programacion', 'matematica', 'filosofia', 'literatura'];
let materias_a_revisar;
let materia_actual;

let contador=0;

for (let i = 0; i < materias_a_revisar.length; i++) {
    let materia_actual = materias_a_revisar[i];

    for (let j = 0; j < materias_agrado.length; j++) {
        let palabra_agrado = materias_agrado[j];

        if (materia_actual.toLowerCase().includes(palabra_agrado)) {
            es_materia_agradable = true;
            break; 
        }
    }
    
    if (es_materia_agradable) {
        contador += 1;
    }
}
console.log("Pedro tiene " + contador + " materias de su agrado")