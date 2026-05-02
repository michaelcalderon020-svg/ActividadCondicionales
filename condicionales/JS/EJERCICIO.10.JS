function ejercicio10() {
// Reutilizamos muchos metodos y variables de ejercicios anteriores, pero esta vez con multiplos de 5
// Metodo for multiplo de 5
document.write("<h3>Multiplos de 5 con for:</h3>");

// Empezamos en 5, llegamos hasta 50, y aumentamos de 5 en 5 (i += 5)
for (let i = 5; i <= 50; i += 5) {
    document.write(i + " ");
}
// multiplos de 5 con while
document.write("<h3>Multiplos de 5 con while:</h3>");

let mWhile = 5; // Primer multiplo

while (mWhile <= 50) {
    document.write(mWhile + " ");
    mWhile += 5; // Incrementamos de 5 en 5
}
// multiplos de 5 con do-while
document.write("<h3> Multiplos de 5 con do-while:</h3>");

let mDo = 5;

do {
    document.write(mDo + " ");
    mDo += 5;
} while (mDo <= 50);
}