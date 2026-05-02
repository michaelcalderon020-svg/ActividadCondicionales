function ejercicio3() {

// 1. para iniciar le pedimos el número al usuario.
let entrada = prompt("Introduce un numero para saber si es Par o Impar:");

// Para mejores practicas convertimos la entrada a un numero entero.
let numero = parseInt(entrada);

// 2. Validamos que sea un número real.
if (isNaN(numero)) {
    alert("Error \nDebes ingresar un numero, no texto.");
} 
// aplicamos la logica del operador módulo.
else {
    if (numero % 2 === 0) {
        // por ejemplo: 4 / 2 = 2 y sobran 0.
        alert("El numero " + numero + " es PAR.");
    } 
    else {
        // por ejemplo: 5 / 2 = 2 y sobra 1.
        alert("El numero " + numero + " es IMPAR.");
    }
}
}