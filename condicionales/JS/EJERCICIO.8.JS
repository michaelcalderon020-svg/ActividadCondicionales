function ejercicio8() {
// 1. Usamos el write para mostrar el resultado en la pagina web, no en una alerta
document.write("<h3> Cuenta regresiva con for:</h3>");

for (let i = 10; i >= 1; i--) {
    // entonces i-- significa que restamos 1 en cada vuelta
    document.write(i + " "); 
}
// ahora con el bucle while
document.write("<h3>Cuenta regresiva con while:</h3>");

let contadorWhile = 10; // Definimos el inicio afuera

while (contadorWhile >= 1) {
    document.write(contadorWhile + " ");
    contadorWhile--; 
    // ¡Importante! Restamos 1 para que el bucle avance
}
// ahora con el bucle do-while
document.write("<h3>Cuenta regresiva con do-while:</h3>");

let contadorDo = 10;

do {
    document.write(contadorDo + " ");
    contadorDo--; 
} while (contadorDo >= 1); 
// La condicion se evalúa al final
}