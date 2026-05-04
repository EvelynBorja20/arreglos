// 1. Definición de los arreglos iniciales[cite: 1]
let edadesIzquierdo = [];
let edadesDerecho = [];

// 2. Función para capturar la edad del input[cite: 1]
function agregarEdad() {
    let inputEdad = document.getElementById("edad");
    let edad = parseInt(inputEdad.value);

    if (!isNaN(edad)) {
        edadesIzquierdo.push(edad);
        inputEdad.value = ""; // Limpia el campo después de agregar
        pintarArregloIzquierda();
    } else {
        alert("Por favor, ingrese un número válido.");
    }
}

// 3. Función para dibujar la tabla izquierda[cite: 1]
function pintarArregloIzquierda() {
    let tabla = document.getElementById("tablaIzquierda");
    tabla.innerHTML = ""; // Borramos el contenido previo

    edadesIzquierdo.forEach((edad, indice) => {
        tabla.innerHTML += `
            <tr>
                <td>${edad}</td>
                <td>
                    <button class="btn-eliminar" onclick="eliminarIzquierdo(${indice})">Eliminar</button>
                </td>
                <td>
                    <button class="btn-mover" onclick="moverHaciaDerecha(${indice})">➜</button>
                </td>
            </tr>
        `;
    });
}

// 5. Función para dibujar la tabla derecha[cite: 1]
function pintarArregloDerecha() {
    let tabla = document.getElementById("tablaDerecha");
    tabla.innerHTML = "";

    edadesDerecho.forEach((edad, indice) => {
        tabla.innerHTML += `
            <tr>
                <td>
                    <button class="btn-mover" onclick="moverHaciaIzquierda(${indice})">⬅</button>
                </td>
                <td>${edad}</td>
                <td>
                    <button class="btn-eliminar" onclick="eliminarDerecho(${indice})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

// 4 & 6. Funciones para eliminar elementos[cite: 1]
function eliminarIzquierdo(indice) {
    edadesIzquierdo.splice(indice, 1);
    pintarArregloIzquierda();
}

function eliminarDerecho(indice) {
    edadesDerecho.splice(indice, 1);
    pintarArregloDerecha();
}

// 7. Función para mover al lado derecho[cite: 1]
function moverHaciaDerecha(indice) {
    let valor = edadesIzquierdo[indice];
    edadesDerecho.push(valor);
    edadesIzquierdo.splice(indice, 1);
    
    pintarArregloIzquierda();
    pintarArregloDerecha();
}

// 8. Función para mover al lado izquierdo[cite: 1]
function moverHaciaIzquierda(indice) {
    let valor = edadesDerecho[indice];
    edadesIzquierdo.push(valor);
    edadesDerecho.splice(indice, 1);
    
    pintarArregloIzquierda();
    pintarArregloDerecha();
}