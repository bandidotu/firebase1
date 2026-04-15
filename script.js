import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Tu configuración de Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAwlCabPBKYZHoo4kLtlQujkoojXahNy3c",
    authDomain: "invitacionliliana.firebaseapp.com",
    projectId: "invitacionliliana",
    storageBucket: "invitacionliliana.firebasestorage.app",
    messagingSenderId: "157578777685",
    appId: "1:157578777685:web:deb7f6db72f59b83bab0dc"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// --- FUNCIONES ---

async function confirmar() {
    console.log("Botón presionado, iniciando proceso..."); // <-- AGREGA ESTO
    const nombre = prompt("Por favor, ingresa tu nombre y apellido para confirmar:");

    if (!nombre || nombre.trim() === "") {
        alert("El nombre es necesario para la confirmación.");
        return;
    }

    try {
        await addDoc(collection(db, "confirmaciones"), {
            nombre: nombre,
            fecha: new Date().toLocaleString(),
            asistencia: true
        });

        localStorage.setItem('asistenciaConfirmada', 'true');

        const mensaje = `¡Hola! Soy ${nombre}, confirmo mi asistencia a los 15 de Liliana.`;
        const telefono = "123456789"; // CAMBIA ESTO
        window.open(`https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`, '_blank');

        mostrarMensajeExito();

    } catch (e) {
        console.error("Error al confirmar: ", e);
        alert("Error al conectar con la base de datos. Revisa las reglas de Firestore.");
    }
}



window.confirmar = confirmar;

// 2. Ejecutar lógica inicial sin esperar a window.onload (los módulos ya son diferidos)
verificarConfirmacion();
iniciarCuentaRegresiva();

function verificarConfirmacion() {
    if (localStorage.getItem('asistenciaConfirmada') === 'true') {
        mostrarMensajeExito();
    }
}

function mostrarMensajeExito() {
    const area = document.getElementById('confirmation-area');
    if (area) {
        area.innerHTML = `
            <div class="success-message" style="text-align:center; background:#d4edda; color:#155724; padding:15px; border-radius:10px;">
                <p>✨ ¡Confirmación registrada con éxito! ✨</p>
                <p>Gracias por acompañarnos.</p>
            </div>
        `;
    }
}

function iniciarCuentaRegresiva() {
    const eventDate = new Date('October 25, 2026 21:00:00').getTime();
    
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = eventDate - now;

        if (distance < 0) {
            clearInterval(timer);
            document.getElementById("countdown").innerHTML = "¡Es Hoy!";
            return;
        }

        document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
        document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000);
    }, 1000);
}

// --- EJECUCIÓN DIRECTA ---

// 1. Exponer la función al HTML (necesario por ser type="module")
