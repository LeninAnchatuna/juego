const tablero = document.getElementById("tablero") as HTMLDivElement;
const turnoActual = document.getElementById("turnoActual") as HTMLSpanElement;
const ganadorNombre = document.getElementById("ganadorNombre") as HTMLSpanElement;

const btnIniciar = document.getElementById("btnIniciar") as HTMLButtonElement;
const btnReiniciar = document.getElementById("btnReiniciar") as HTMLButtonElement;

const nombreJ1 = document.getElementById("nombreJ1") as HTMLInputElement;
const nombreJ2 = document.getElementById("nombreJ2") as HTMLInputElement;

let turno: number = 0; 
let juegoActivo = false;
let celdas: HTMLDivElement[] = [];
let estado: (string | null)[] = [];

const combinacionesGanadoras = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

function crearArrayVacio() {
    estado = [];
    for (let i = 0; i < 9; i++) estado.push(null);
}

function crearTablero() {
    tablero.innerHTML = "";
    celdas = [];

    for (let i = 0; i < 9; i++) {
        const celda = document.createElement("div");
        celda.classList.add("casilla");
        celda.dataset.index = i.toString();
        celda.addEventListener("click", () => jugar(i));

        tablero.appendChild(celda);
        celdas.push(celda);
    }
}

function iniciarJuego() {
    if (nombreJ1.value.trim() === "" || nombreJ2.value.trim() === "") {
        alert("Introduce los nombres de ambos jugadores.");
        return;
    }

    // Bloquear edición de nombres
    nombreJ1.disabled = true;
    nombreJ2.disabled = true;

    // Activar tablero
    tablero.classList.remove("deshabilitado");

    turno = Math.random() < 0.5 ? 1 : 2;
    turnoActual.textContent = turno === 1 ? nombreJ1.value : nombreJ2.value;

    juegoActivo = true;

    crearArrayVacio();
    crearTablero();
    ganadorNombre.textContent = "";
}

function jugar(indice: number) {
    if (!juegoActivo) return;
    if (estado[indice] !== null) return;

    const celda = celdas[indice];
    const img = document.createElement("img");

    if (turno === 1) {
        img.src = "imagenes/Ekis.jpg";
        estado[indice] = "X";
    } else {
        img.src = "imagenes/Circulo.jpg";
        estado[indice] = "O";
    }

    celda.appendChild(img);

    if (verificarGanador()) {
        ganadorNombre.textContent = (turno === 1 ? nombreJ1.value : nombreJ2.value);
        juegoActivo = false;

        // Deshabilitar tablero al terminar
        tablero.classList.add("deshabilitado");
        return;
    }

    turno = turno === 1 ? 2 : 1;
    turnoActual.textContent = turno === 1 ? nombreJ1.value : nombreJ2.value;
}

function verificarGanador(): boolean {
    for (const [a, b, c] of combinacionesGanadoras) {
        if (estado[a] && estado[a] === estado[b] && estado[a] === estado[c]) {
            return true;
        }
    }
    return false;
}

function reiniciarJuego() {
    juegoActivo = false;

    // Habilitar edición de nombres
    nombreJ1.disabled = false;
    nombreJ2.disabled = false;

    turnoActual.textContent = "---";
    ganadorNombre.textContent = "";

    // Deshabilitar tablero otra vez
    tablero.classList.add("deshabilitado");

    crearArrayVacio();
    crearTablero();
}

btnIniciar.addEventListener("click", iniciarJuego);
btnReiniciar.addEventListener("click", reiniciarJuego);

crearArrayVacio();
crearTablero();
