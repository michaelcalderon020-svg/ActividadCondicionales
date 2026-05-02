function ejercicio20() {

// 1. para iniciar creamos un array inicial con 5 números
let numeros = [10, 20, 30, 40, 50];

// 2. ahora mostramos el array original en la consola para comparar
console.log("Array original:", numeros);

// 3. seguidamente pedimos los datos al usuario
let nuevoValor = +prompt("La lista actual es: [" + numeros + "]\n¿Cual es el nuevo número que quieres ingresar?");
let posicion = +prompt("¿En que posicion quieres ponerlo, entre 0 y 4)?");

// 4. realizamos una validacion y logica para el reemplazo en el array, tambien verificamos que la posicion sea valida (entre 0 y 4)
if (posicion >= 0 && posicion <= 4 && !isNaN(posicion)) {
    
    // reemplazamos y accedemos a la posicion y asignamos el nuevo valor
    numeros[posicion] = nuevoValor;

    // seguidamente mostramos el resultado
    alert("¡El cambio se ha realizado con exito!");
    
    document.write("<h3>Actualizacion de Lista:</h3>");
    document.write("<p>El nuevo listado es: <b>[" + numeros.join(", ") + "]</b></p>");
    document.write("<p>Modificaste la posicion <b>" + posicion + "</b> por el valor <b>" + nuevoValor + "</b>.</p>");
    
    console.log("Listado actualizado:", numeros);

} else {
    alert("Error: La posicion debe estar entre 0 y 4.");
}
}