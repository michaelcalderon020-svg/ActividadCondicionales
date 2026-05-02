function ejercicio17() {

// 1. creamos el array vacio para almacenar los objetos
let listaEstudiantes = [];

// 2. Usamos un bucle para pedir los datos de 3 estudiantes
for (let i = 1; i <= 3; i++) {
    alert("Datos del estudiante #" + i);
    
    let nombreEst = prompt("Nombre:");
    let notaEst = +prompt("Nota:"); // Usamos + para convertir a numero

    // 3. Creamos el objeto y el agregamos al array
    let estudiante = {
        nombre: nombreEst,
        nota: notaEst
    };

    // 4. llevamos el objeto completo dentro del array
    listaEstudiantes.push(estudiante);
}

// 5. Recorremos el array de objetos para imprimir la información en el HTML

// Se tomo una idea de internet para que fuese en una tabla.
document.write("<h3>Registro de Calificaciones:</h3>");
document.write("<table border='1' style='border-collapse: collapse; width: 300px;'>");
document.write("<tr><th>Estudiante</th><th>Nota</th></tr>");

for (let j = 0; j < listaEstudiantes.length; j++) {
    document.write("<tr>");
    // accedemos a las propiedades del objeto dentro de cada posicion del array
    document.write("<td>" + listaEstudiantes[j].nombre + "</td>");
    document.write("<td>" + listaEstudiantes[j].nota + "</td>");
    document.write("</tr>");
}

document.write("</table>");

// para ver el resultado estructural en la consola
console.log(listaEstudiantes);
}