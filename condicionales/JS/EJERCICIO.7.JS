function ejercicio7() {

// 1. Pedimos la cantidad en dolares
let dolares = parseFloat(prompt("Ingresa la cantidad de dolares (USD) a convertir:"));

// 2. Le solicitamos la moneda de cambio para convertir
let moneda = prompt("¿A que moneda desea convertir? \n- Euros \n- Pesos \n- Soles").toLowerCase();

// variable para el resultado final
let resultado = 0;

// Realizamos la validacion de datos verificando que la cantidad de dolares sea un número valido y mayor a cero.
// isNaN() devuelve true si el valor no es un numero y el operador || significa "O".

if (isNaN(dolares) || dolares <= 0) {
    alert("Error: Por favor ingrese una cantidad de dolares valida y mayor a cero.");
} 
else {
    // Usamos la estructura Switch para determinar la tasa de cambio segun la moneda seleccionada y calcular el resultado.
    switch (moneda) {
        case "euros":
            resultado = dolares * 0.87;
            alert(dolares + " USD equivalen a " + resultado.toFixed(2) + " Euros.");
            break;

        case "pesos":
            // Usamos una tasa promedio para pesos Colombianos
            resultado = dolares * 3700;
            alert(dolares + " USD equivalen a " + resultado.toLocaleString() + " Pesos.");
            break;

        case "soles":
            resultado = dolares * 3.50;
            alert(dolares + " USD equivalen a " + resultado.toFixed(2) + " Soles.");
            break;

        // por ultimo en caso de que la moneda no este en la lista
        default:
            alert("Moneda no disponible. Intenta con: Euros, Pesos o Soles.");
            break;
    }
}
}