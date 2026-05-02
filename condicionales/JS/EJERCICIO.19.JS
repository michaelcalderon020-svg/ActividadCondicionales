function ejercicio19() {

let opcion;
do {
    // 1. iniciamos mostrando el menu y capturamos la opcion
    // utilizamos \n para crear saltos de línea dentro del prompt
    opcion = prompt(" MENU DE OPCIONES \n1. Saludar\n2. Despedirse\n3. Salir\n\nElige una opción:");

    // 2. Usamos el metodo y damos uso del mismo para mostrar el mensaje correspondiente a cada opcion
    switch (opcion) {
        case 1:
            alert("¡Hola! Espero que estes teniendo un dia genial.");
            break;
        
        case 2:
            alert("¡Adios! Hasta la proxima.");
            break;
        
        case 3:
            alert("Sistema Cerrado... ¡Vuelva pronto!");
            break;
        
        default:
            // Si el usuario ingresa algo que no es 1, 2 o 3
            alert("Opcion no valida. Por favor, intenta de nuevo con una opcion valida.");
            break;
    }

// 3. verificamos la condicion del bucle se repita mientras la opcion no sea 3
} while (opcion !== 3);

// 4. generamos mensaje final en el html
document.write("<h3>Estado del sistema:</h3>");
document.write("<p>La sesion ha finalizado correctamente.</p>");
}