function ejercicio5() {

// 1. Pedimos los dos números
let num1 = parseFloat(prompt("Ingresa el primer numero:"));
let num2 = parseFloat(prompt("Ingresa el segundo numero:"));

// 2. Pedimos la operacion
let operacion = prompt("¿Qué operacion es la que deseas realizar? \n- suma \n- resta \n- mult \n- div").toLowerCase();

// Usamos la variable para guardar el resultado
let resultado;

// 3. Realizamos una validacion para asegurarnos de que los valores ingresados sean numeros validos.
 
if (isNaN(num1) || isNaN(num2)) {
    alert("Error: Uno de los valores ingresados no es un numero valido.");
} 
else {
     // teniendo la estructura de validacion anterior, ahora sí podemos usar el Switch para evaluar la operacion deseada.

    switch (operacion) {
        case "suma":
            resultado = num1 + num2;
            alert("El resultado de la suma es: " + resultado);
            break;

        case "resta":
            resultado = num1 - num2;
            alert("El resultado de la resta es: " + resultado);
            break;

        case "mult":
            resultado = num1 * num2;
            alert("El resultado de la multiplicacion es: " + resultado);
            break;

        case "div":
            // validacion extra: No se puede dividir por cero
            if (num2 === 0) {
                alert("Error: No puedes realizar una division por cero.");
            } else {
                resultado = num1 / num2;
                alert("El resultado de la division es: " + resultado);
            }
            break;

        // para terminar el caso por defecto si la operacion no existe
        default:
            alert("la operacion no es valida.Por favor, intenta con: suma, resta, mult o div.");
            break;
    }
}
}