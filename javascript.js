var lista = [];

function agregar() {
    var nombre = document.getElementById("nombre").value;
    var curso = document.getElementById("curso").value;
    var n1 = Number(document.getElementById("n1").value);
    var n2 = Number(document.getElementById("n2").value);
    var n3 = Number(document.getElementById("n3").value);

    var promedio = (n1 + n2 + n3) / 3;

    var estudiante = {
        nombre: nombre,
        curso: curso,
        n1: n1,
        n2: n2,
        n3: n3,
        promedio: promedio
    };

    lista.push(estudiante);
    document.getElementById("resultado").innerHTML = "✅ Estudiante agregado!";
}

function verTodos() {
    var result = document.getElementById("resultado");
    result.innerHTML = "<h3>Lista de estudiantes</h3>";

    for (var i = 0; i < lista.length; i++) {
        var e = lista[i];
        result.innerHTML += e.nombre + " (" + e.curso + ") - Promedio: " + e.promedio.toFixed(2) + "<br>";
    }
}

function filtrarPorCurso() {
    var cursoSel = document.getElementById("curso").value;
    var result = document.getElementById("resultado");
    result.innerHTML = "<h3>Curso " + cursoSel + "</h3>";

    for (var i = 0; i < lista.length; i++) {
        var e = lista[i];
        if (e.curso == cursoSel) {
            result.innerHTML += e.nombre + " - Promedio: " + e.promedio.toFixed(2) + "<br>";
        }
    }
}

function filtrarPromedio() {
    var result = document.getElementById("resultado");
    result.innerHTML = "<h3>Promedio mayor a 6</h3>";

    for (var i = 0; i < lista.length; i++) {
        var e = lista[i];
        if (e.promedio > 6) {
            result.innerHTML += e.nombre + " (" + e.curso + ") - Promedio: " + e.promedio.toFixed(2) + "<br>";
        }
    }
}

function mejorPromedio() {
    if (lista.length == 0) {
        document.getElementById("resultado").innerHTML = "No hay estudiantes.";
        return;
    }

    var mejor = lista[0];
    for (var i = 1; i < lista.length; i++) {
        if (lista[i].promedio > mejor.promedio) {
            mejor = lista[i];
        }
    }
//to fixed para poner 2 digitos
    document.getElementById("resultado").innerHTML =
        "⭐ El mejor promedio es de " + mejor.nombre + " (" + mejor.promedio.toFixed(2) + ")";
}
//tolowercase para poner todo en minusculas
function buscarNombre() {
    var nombreBuscado = document.getElementById("buscarNombre").value.toLowerCase();
    var result = document.getElementById("resultado");
    var encontrado = false;

    for (var i = 0; i < lista.length; i++) {
        var e = lista[i];
        if (e.nombre.toLowerCase() == nombreBuscado) {
            result.innerHTML = "🔎 " + e.nombre + " (" + e.curso + ") - Promedio: " + e.promedio.toFixed(2);
            encontrado = true;
        }
    }

    if (!encontrado) {
        result.innerHTML = "❌ Estudiante no encontrado";
    }
}

function datosGenerales() {
    if (lista.length == 0) {
        document.getElementById("resultado").innerHTML = "No hay estudiantes.";
        return;
    }

    var suma = 0;
    var mejorNota = 0;
    var peorNota = 10;

    for (var i = 0; i < lista.length; i++) {
        var e = lista[i];
        suma += e.promedio;

        if (e.n1 > mejorNota) mejorNota = e.n1;
        if (e.n2 > mejorNota) mejorNota = e.n2;
        if (e.n3 > mejorNota) mejorNota = e.n3;

        if (e.n1 < peorNota) peorNota = e.n1;
        if (e.n2 < peorNota) peorNota = e.n2;
        if (e.n3 < peorNota) peorNota = e.n3;
    }

    var promedioGeneral = (suma / lista.length).toFixed(2);

    var result = document.getElementById("resultado");
    result.innerHTML = "<b>Promedio general:</b> " + promedioGeneral + "<br>";
    result.innerHTML += "<b>Mejor nota:</b> " + mejorNota + "<br>";
    result.innerHTML += "<b>Peor nota:</b> " + peorNota + "<br>";
    result.innerHTML += "<b>Cantidad de estudiantes:</b> " + lista.length;
}

document.getElementById("agregar").onclick = agregar;
document.getElementById("verTodos").onclick = verTodos;
document.getElementById("porCurso").onclick = filtrarPorCurso;
document.getElementById("porPromedio").onclick = filtrarPromedio;
document.getElementById("mejorPromedio").onclick = mejorPromedio;
document.getElementById("buscar").onclick = buscarNombre;
document.getElementById("generales").onclick = datosGenerales;
