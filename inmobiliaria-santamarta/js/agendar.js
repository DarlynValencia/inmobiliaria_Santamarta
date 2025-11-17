// Obtener ID de la casa desde la URL
const params = new URLSearchParams(window.location.search);
const idCasa = params.get("id");

// Elemento para el mensaje de éxito 
const mensajeContainer = document.getElementById("mensajeConfirmacion");

// Botón para volver al detalle 
const volverDetalle = document.getElementById("volverDetalle");

if (volverDetalle && idCasa) {
    volverDetalle.href = `detalle.html?id=${idCasa}`;
} else if (volverDetalle) {
    
    // Si no hay ID, que regrese a la pag principal
    volverDetalle.href = `index.html`; 
    volverDetalle.textContent = "← Volver al Inicio";
}

// Validación y manejo del formulario
document.getElementById("formVisita").addEventListener("submit", function(e) {
    e.preventDefault();

    // Obtención de valores para la validación
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
   
    // Validación de campos requeridos
    if (!nombre || !correo || !telefono || !fecha || !hora) {
        alert("Por favor completa todos los campos requeridos.");
        return;
    }
    //Ocultar el formulario y mostrar el mensaje ---
    
    //Ocultar el formulario
    this.style.display = "none"; 

    //Definir el mensaje
    const mensajeExito = '¡Gracias! Su visita ha sido agendada. Nos pondremos en contacto con usted pronto.';
    mensajeContainer.innerHTML = mensajeExito;

    mensajeContainer.classList.add('mensaje-exito');
    
    //block para mostrarlo
    mensajeContainer.style.display = 'block';
    
  
});