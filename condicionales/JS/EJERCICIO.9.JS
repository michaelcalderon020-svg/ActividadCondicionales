function ejercicio9() {

    // suma acumulativa con for, 
let nFor = parseInt(prompt("for: Ingresa un numero para sumar desde 1 hasta N:"));
let sumaFor = 0; // Variable para acumular la suma inicializada en 0

if (!isNaN(nFor)) {
    for (let i = 1; i <= nFor; i++) {
        sumaFor += i; // Sumamos el valor actual de i a nuestra variable de suma
    }
    document.write("<h3>Suma con for es :</h3>");
    document.write("La suma total del 1 al " + nFor + " es: " + sumaFor + "<br>");
}
// suma acumulativa con while
let nWhile = parseInt(prompt("while: Ingresa un numero para sumar desde 1 hasta N:"));
let sumaWhile = 0;
let contador = 1; // para iniciar desde desde el 1

if (!isNaN(nWhile)) {
    while (contador <= nWhile) {
        sumaWhile += contador;
        contador++; // Incrementamos para no crear un bucle infinito
    }
    document.write("<h3>Suma con while es: </h3>");
    document.write("La suma total del 1 al " + nWhile + " es: " + sumaWhile + "<br>");
}
// suma acumulativa don do-while 
let nDo = parseInt(prompt("do-while: Ingresa un numero para sumar desde 1 hasta N:"));
let sumaDo = 0;
let c = 1;

if (!isNaN(nDo)) {
    do {
        sumaDo += c;
        c++;
    } while (c <= nDo);

    document.write("<h3>Suma con DO-WHILE:</h3>");
    document.write("La suma total del 1 al " + nDo + " es: " + sumaDo + "<br>");
}
}