function ejercicio18() {

let total = 0;
let precio = -1; // iniciamos en -1 para que entre al bucle

// 1. usamos un bucle para pedir precios continuamente
while (precio !== 0) {
    precio = +prompt("Escriba el precio del producto (si terminaste escribe '0' ):");

    if (isNaN(precio) || precio < 0) {
        alert("Por favor, ingresa un precio válido.");
    } 
    else if (precio > 0) {
        // 2. vamos sumando cada precio al total
        total += precio;
        console.log("Subtotal actual: $" + total);
    }
}
//3. aplicamos el descuento del 10% al total solo si es mayor a 100, y mostramos el resultado en el html.
document.write("<h3>Resumen de la compra:</h3>");
document.write("Subtotal: $" + total.toFixed(2) + "<br>");

if (total > 100) {
    let descuento = total * 0.10; // calculando el 10%
    let totalConDescuento = total - descuento;
    
    document.write("Descuento aplicado (10%): -$" + descuento.toFixed(2) + "<br>");
    document.write("<strong>Total a pagar: $" + totalConDescuento.toFixed(2) + "</strong>");
    
    alert("¡Felicidades! Se aplico un descuento del 10%. Total: $" + totalConDescuento.toFixed(2));
} 
else {
    document.write("No aplica descuento (minimo $100).<br>");
    document.write("<strong>Total a pagar: $" + total.toFixed(2) + "</strong>");
}
}