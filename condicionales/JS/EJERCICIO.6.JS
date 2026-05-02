function ejercicio6() {

// 1. Le pedimos las 3 notas al usuario.
// Como recurso de internet utilizamos el parseFloat permitiendo las notas con decimales (como 1.2 o 5.5).
let nota1 = parseFloat(prompt("Ingresa la primera nota:"));
let nota2 = parseFloat(prompt("Ingresa la segunda nota:"));
let nota3 = parseFloat(prompt("Ingresa la tercera nota:"));

// Realizamos validacion de los datos, verificamos que las tres entradas sean numeros validos con el el simbolo || significa "O".
if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
    alert("Error: Una o más notas ingresadas no son numeros validos.");
} 
else {
    // 3. Calculamos el promedio al sumar las notas y dividimos por la cantidad (3).
    let promedio = (nota1 + nota2 + nota3) / 3;

    // 4. Mostramos el resultado usando condicionales.
    if (promedio >= 6) {
        // .toFixed(1) nos sirve para mostrar solo 1 decimal en el mensaje.
        alert("Aprobado con un promedio de: " + promedio.toFixed(1));
    } 
    else {
        alert("Reprobado. Tu promedio fue: " + promedio.toFixed(1));
    }
}
}