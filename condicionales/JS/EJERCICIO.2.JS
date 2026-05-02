function ejercicio2() {

// 1. definimos el precio inicial del helado
let precioHelado = 5;

// 2. preguntamos al usuario que topping desea entre las opciones disponibles
// Bajo recursos de internet y compañeros utilizamos el toLowerCase() para que no importe si escriben en mayusculas o minusculas
let topping = prompt("Elige tu topping: \nOreo \nKitKat  \nBrownie").toLowerCase();

// 3. Usamos Switch para evaluar la opcion elegida
switch (topping) {
    case "oreo":
        precioHelado += 2; // le sumamos 2 al precio base
        alert("Topping de Oreo añadido. El precio total es: $" + precioHelado);
        break;// el break es para que no siga evaluando las demás opciones una vez que se cumple la condición

    case "kitkat":
        precioHelado += 3; // le sumamos 3 al precio base
        alert("Topping de KitKat añadido. El precio total es: $" + precioHelado);
        break;

    case "brownie":
        precioHelado += 4; // Sumamos 4 al precio base
        alert("Topping de Brownie añadido. El precio total es: $" + precioHelado    );
        break;


    // Este sera para la validación en caso de que ingresen un texto que no sea una opción válida
    default:
        alert("Lo sentimos, no tenemos ese topping. El precio del helado base es: $" + precioHelado);
        break;
}   
}