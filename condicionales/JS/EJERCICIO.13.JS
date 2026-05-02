function ejercicio13() {
// Pedira al usuario que ingrese numeros uno por uno. muestra solo los numeros positivos en la pagina web. El bucle solo se detiene con numeros negativos. Si se ingresa texto, avisara y podra continuar pidiendo los numeros.
let numero;

do {
    // Pedimos el dato
    let entrada = prompt("Ingresa un numero positivo para seguir: (Negativo si requiere salir):");

    // Intentamos convertir a numero
    numero = +entrada;

    //  realizamos una validacion ¿Es un texto o está vacio?
    if (isNaN(numero) || entrada === "") {
        alert("¡Error! Eso no es un numero. Inténtalo de nuevo.");
        // Forzamos que 'numero' sea algo que no rompa el bucle (por ejemplo, 0)
        numero = 0; 
    } 
    //  si es un numero valido y es positivo, lo mostramos
    else if (numero >= 0) {
        document.write("Ingresaste el numero: " + numero + "<br>");
    }

    // el bucle solo se rompera si el numero es menor a 0
} while (numero >= 0 || isNaN(numero)); 

document.write("<h3> Has ingresado un numero negativo. \n Adios!</h3>");
}