function ejercicio4() {

// 1. Solicitamos el numero al usuario
let entrada = prompt("Ingresa un numero del 1 al 7 para saber el dia: ");

// Reutilizamos y convertimos a numero entero
let dia = parseInt(entrada);


// 2. Usamosla estructura Switch para comparar el numero ingresado con cada uno de los casos posibles.

switch (dia) {
    case 1:
        alert("El dia 1 es Lunes");
        break;
    case 2:
        alert("El dia 2 es Martes");
        break;
    case 3:
        alert("El dia 3 es Miércoles");
        break;
    case 4:
        alert("El dia 4 es Jueves");
        break;
    case 5:
        alert("El dia 5 es Viernes");
        break;
    case 6:
        alert("El dia 6 es Sábado");
        break;
    case 7:
        alert("El dia 7 es Domingo");
        break;

    // para terminar realizamos validacion en donde si el número no está entre 1 y 7, o si ingresan texto
    default:
        alert("Lo sentimos, el número que ingresaste no es valido. Por favor, ingresa un numero del 1 al 7.");
        break;
}
}