function ejercicio15() {

// 1. definimos nuestro array con 5 nombres predefinidos
let nombres = ["Julio", "Omaira", "Pedro", "Jorge", "Carla"];

// ahora pedimos el nombre que vamos a buscar
let busqueda = prompt("¿Que nombre deseas buscar en la lista?").toLowerCase();

// 2. empezamos asumiendo que NO existe
let encontrado = false;

// 3. ahora el recorrido del array usamos un bucle for para comparar el nombre pedido con cada uno de la lista
for (let i = 0; i < nombres.length; i++) {
    // Comparamos el nombre actual (en minúsculas) con la busqueda
    if (nombres[i].toLowerCase() === busqueda) {
        encontrado = true; // Lo encontramos cambia la bandera
        break; // Salimos del bucle porque ya lo hallamos
    }
}

// damos una respuesta final
if (encontrado) {
    alert("¡Excelente! " + busqueda + " sí está en la lista.");
    document.write("<h3>Resultado de busqueda:</h3>");
    document.write("<p>El nombre <b>" + busqueda + "</b> fue localizado con exito.</p>");
} else {
    alert("Lo siento, " + busqueda + " no aparece en nuestros registros.");
    document.write("<h3>Resultado de busqueda:</h3>");
    document.write("<p>El nombre <b>" + busqueda + "</b> no existe en el sistema.</p>");
}
}