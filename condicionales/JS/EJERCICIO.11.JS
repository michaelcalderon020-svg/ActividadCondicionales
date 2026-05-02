function ejercicio11() {

// 1. Declaramos la variable para guardar lo que el usuario escriba y la inicializamos vacia para que pueda entrar al bucle.

let claveIngresada = "";

// Definimos la contraseña dada.
const CLAVE_CORRECTA = "SESAMO123";

//  2. Ahora estructuramos while para que siga pidiendo la clave hasta que el usuario ingrese la correcta. El bucle dira: "Mientras la clave ingresada sea DIFERENTE (!=) a la correcta, seguira preguntando".
while (claveIngresada !== CLAVE_CORRECTA) {
    
    // Pedimos la contraseña en cada vuelta del bucle
    claveIngresada = prompt("Introduce la Clave Maestra para continuar:");

    // realizamos una validacion opcional si el usuario presiona "Cancelar"
    if (claveIngresada === null) {
        alert("Operacion cancelada. El acceso sigue bloqueado.");
        break; // Rompe el bucle para evitar que se quede pegado si cancelan
    }

    // generamos un mensaje de error si la clave no es la correcta
    if (claveIngresada !== CLAVE_CORRECTA) {
        alert("Clave incorrecta. Intentalo de nuevo.");
    }
}

// para finalizar si el bucle termina, es porque la clave fue correcta.
if (claveIngresada === CLAVE_CORRECTA) {
    alert("¡Acceso concedido! Bienvenido.");
}
}