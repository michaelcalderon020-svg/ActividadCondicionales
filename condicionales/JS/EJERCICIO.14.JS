function ejercicio14() {

// 1. creamos el array vacío (nuestro lugar de compras)
let listaCompras = [];

// luego usamos un bucle for para pedir exactamente 5 productos
for (let i = 1; i <= 5; i++) {
    // Pedimos que digite el producto al usuario
    let producto = prompt("Ingresa el producto #" + i + " para tu lista:");

    // agregamos el producto al final del array usando .push()
    if (producto !== "" && producto !== null) {
        listaCompras.push(producto);
    } else {
        // Como medida de error si el usuario deja vacio, agregamos un texto generico para no romper la lista
        listaCompras.push("producto sin nombre");
    }
}

// mostramos resultados en html usando document.write() para escribir directamente en la pagina web.
document.write("<h3>Mi Lista de Compras:</h3>");
document.write("<ul>"); // Empezamos una lista desordenada de HTML

// Usamos otro bucle para recorrer el array y mostrar cada elemento
for (let j = 0; j < listaCompras.length; j++) {
    document.write("<li>" + listaCompras[j] + "</li>");
}

document.write("</ul>");
}