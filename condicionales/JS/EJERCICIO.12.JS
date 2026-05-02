function ejercicio12() {

    // Tabla de potencias con for
let baseFor = parseFloat(prompt("FOR: Ingresa un numero para calcular sus primeras 5 potencias:"));

if (!isNaN(baseFor)) {
    document.write("<h3>Potencias de " + baseFor + " con for:</h3>");
    for (let i = 1; i <= 5; i++) {
        // base ** i eleva el numero a la potencia del contador
        let resultado = baseFor ** i;
        document.write(baseFor + " elevado a la " + i + " es: " + resultado + "<br>");
    }
} 
// tabla de potencias con while
// En este vamos a controlar el exponente con una variable externa que aumenta manualmente
let baseWhile = parseFloat(prompt("WHILE: Ingresa un numero para calcular sus primeras 5 potencias:"));
let exponente = 1;

if (!isNaN(baseWhile)) {
    document.write("<h3>Potencias de " + baseWhile + " con while:</h3>");
    while (exponente <= 5) {
        let resultado = Math.pow(baseWhile, exponente); // Otra forma de calcular potencias
        document.write(baseWhile + " ^ " + exponente + " = " + resultado + "<br>");
        exponente++;
    }
}
// tabla de potencias con do-while. Realiza el cálculo de la primera potencia antes de verificar si se debe continuar hasta la quinta
let baseDo = parseFloat(prompt("DO-WHILE: Ingresa un numero para calcular sus primeras 5 potencias:"));
let e = 1;

if (!isNaN(baseDo)) {
    document.write("<h3>Potencias de " + baseDo + " con do-while:</h3>");
    do {
        let resultado = baseDo ** e;
        document.write(baseDo + " a la " + e + " = " + resultado + "<br>");
        e++;
    } while (e <= 5);
}
}