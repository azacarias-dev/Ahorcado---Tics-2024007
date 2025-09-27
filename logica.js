
console.log("Hola Mundo")//Mensaje solo para corroborar la comunicacion entre index.html y logica.js

const palabrasSecretas = [
    "COMPUTADORA", "PROGRAMACION", "ALGORITMO", "VARIABLES", "JAVASCRIPT",
    "FUNCIONES", "TECLADO", "MONITOR", "DESARROLLO", "INTERNET",
    "BIBLIOTECA", "ESCRITORIO", "ARQUITECTURA", "SISTEMA", "COMPILADOR",
    "ALMACENAR", "OBJETIVO", "IMAGENES", "APLICACION", "NAVEGADOR"
];

const MAX_INTENTOS = 7;
const alfabeto = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

let palabraSecreta = "";
let palabraOculta = []; 
let intentosFallidos = 0;
let letrasUsadas = new Set(); 
let juegoTerminado = false;


let palabraMostradaEl;
let intentosActualesEl;
let mensajeEl;
let botonesLetrasEl;

const partesAhorcado = [
    'cabeza', // Intento 1
    'torso',  // Intento 2
    'pierna1',// Intento 3 (un pie)
    'pierna2',// Intento 4 (otro pie)
    'brazo1', // Intento 5 (un brazo)
    'brazo2'  // Intento 6 (otro brazo)
    // El Intento 7 es el estado final de derrota
];

function iniciarJuego() {
    if (!palabraMostradaEl) {
        palabraMostradaEl = document.getElementById('palabra-secreta');
        intentosActualesEl = document.getElementById('intentos-actuales');
        mensajeEl = document.getElementById('mensaje');
        botonesLetrasEl = document.getElementById('botones-letras');
    }

    const indiceAleatorio = Math.floor(Math.random() * palabrasSecretas.length);
    palabraSecreta = palabrasSecretas[indiceAleatorio].toUpperCase();
    palabraOculta = Array(palabraSecreta.length).fill('_');
    intentosFallidos = 0;
    letrasUsadas.clear();
    juegoTerminado = false;

    partesAhorcado.forEach(id => {
        const parte = document.getElementById(id);
        if (parte) {
            parte.style.display = 'none';
        }
    });
    
    actualizarPalabraMostrada();
    actualizarIntentos();
    mensajeEl.textContent = "¡Adivina una letra para empezar!";
    mensajeEl.className = "mensaje";
    
    generarBotonesLetras();

    console.log("Palabra Secreta: ", palabraSecreta);
}

function generarBotonesLetras() {
    if (!botonesLetrasEl) return; 
    
    botonesLetrasEl.innerHTML = ''; 

    for (let i = 0; i < alfabeto.length; i++) {
        const letra = alfabeto[i];
        const boton = document.createElement('button');
        boton.textContent = letra;
        boton.value = letra;
        boton.addEventListener('click', () => manejarIntento(letra));
        botonesLetrasEl.appendChild(boton);
    }
}


/**
 * @param {string} letra
 */
function manejarIntento(letra) {
    if (juegoTerminado || letrasUsadas.has(letra)) {
        return;
    }

    letrasUsadas.add(letra);
    const boton = document.querySelector(`#botones-letras button[value="${letra}"]`);
    if (boton) {
        boton.disabled = true;
    }

    let acierto = false;

    for (let i = 0; i < palabraSecreta.length; i++) {
        if (palabraSecreta[i] === letra) {
            palabraOculta[i] = letra;
            acierto = true;
        }
    }

    if (acierto) {
        mensajeEl.textContent = `¡Acierto! La letra "${letra}" está en la palabra.`;
    } else {
        intentosFallidos++;
        mensajeEl.textContent = `¡Fallo! La letra "${letra}" no está.`;
        dibujarAhorcado();
    }
    
    actualizarPalabraMostrada();
    actualizarIntentos();
    verificarFinDeJuego();
}

function dibujarAhorcado() {
    const indice = intentosFallidos - 1;
    if (indice >= 0 && indice < partesAhorcado.length) {
        const idParte = partesAhorcado[indice];
        const parteEl = document.getElementById(idParte);
        if (parteEl) {
            parteEl.style.display = 'block';
        }
    }
}

function actualizarPalabraMostrada() {
    if (palabraMostradaEl) {
        palabraMostradaEl.textContent = palabraOculta.join(' ');
    }
}

function actualizarIntentos() {
    if (intentosActualesEl) {
        intentosActualesEl.textContent = intentosFallidos;
    }
}

function verificarFinDeJuego() {
    
    if (!palabraOculta.includes('_')) {
        juegoTerminado = true;
        const intentosTotales = letrasUsadas.size; 
        
        mensajeEl.textContent = `¡Adivinaste la palabra! Usaste ${intentosTotales} letras en total.`;
        mensajeEl.className = "mensaje ganador";
        deshabilitarTeclado();
        return;
    }

    if (intentosFallidos >= MAX_INTENTOS) {
        juegoTerminado = true;
        mensajeEl.textContent = `¡AHORCADO! La palabra secreta era: "${palabraSecreta}".`;
        mensajeEl.className = "mensaje perdedor";
        deshabilitarTeclado();
        return;
    }
}

function deshabilitarTeclado() {
    if (botonesLetrasEl) {
        botonesLetrasEl.querySelectorAll('button').forEach(btn => {
            btn.disabled = true;
        });
    }
}

document.addEventListener('DOMContentLoaded', iniciarJuego);
