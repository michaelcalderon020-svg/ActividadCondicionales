function ejercicio1() {
// Primero. Capturamos los datos con prompt de la variable.
let input = prompt("Introduce tu edad:");

// Segundo. Realizamos conversion intentamos pasar ese texto a un numero entero.
let edad = parseInt(input);

// Tercero. validaremos por medio de un Control de errores.  Se usara por medio de la función isNaN() para saber si el usuario escribio letras.
// Si isNaN es true, significa que "No es un Número".

if (isNaN(edad)) {
    alert("Error: Por favor, no ingrese texto. Solo se permiten numeros.");
} 
// Cuarto. Las condicionales de logica de negocio entonces si if pasó la validación anterior, evaluamos el valor numerico.
else {
    if (edad < 18) {
        alert("Acceso no permitido. Debes ser mayor de edad.");
    } 

    else {
        alert("Bienvenido");
    }
}
}