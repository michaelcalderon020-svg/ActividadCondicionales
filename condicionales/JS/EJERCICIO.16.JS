function ejercicio16() {

// 1. debemos crear el objeto con sus propiedades iniciales como lo es en el POO
let auto = {
    marca: "Mazda",
    modelo: "CX-5",
    año: 2020
};

// 2. seguidamente mostramos el estado inicial en la consola para comparar
console.log("Estado inicial:", auto);

// 3. pedimos al usuario el nuevo año de la camioneta
// Usamos el operador (+) para asegurarnos de que el año sea un número
let nuevoAño = +prompt("El auto actual es un " + auto.marca + " " + auto.modelo + " del año " + auto.año + ". ¿A que año desea actualizarlo?");

// 4. validamos que el nuevo año sea un número válido (no NaN), actualizamos la propiedad en año del objeto auto. Luego accedemos a la propiedad 'año' usando el punto (.) asignando el nuevo valor.
if (!isNaN(nuevoAño)) {
    auto.año = nuevoAño;
    
    // finaliando mostramos el objeto actualizado en el HTML
    document.write("<h3>Datos del Auto Actualizados:</h3>");
    document.write("<ul>");
    document.write("<li><b>Marca:</b> " + auto.marca + "</li>");
    document.write("<li><b>Modelo:</b> " + auto.modelo + "</li>");
    document.write("<li><b>Año:</b> " + auto.año + "</li>");
    document.write("</ul>");
    
    console.log("Objeto actualizado:", auto);
} else {
    alert("Error: Por favor ingresa un año válido.");
}
}