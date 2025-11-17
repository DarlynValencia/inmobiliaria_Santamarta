document.addEventListener('DOMContentLoaded', () => {
    //ID de la casa de la URL de la página de agendar
    const params = new URLSearchParams(window.location.search);
    const idCasa = params.get("id");

    //Encontrar el botón Volver
    const btnVolver = document.getElementById("btnVolver");

    //Modificar el enlace del botón Volver
    if (btnVolver && idCasa) {
        // Genera el enlace a detalles"
        btnVolver.href = `detalle.html?id=${idCasa}`;
    } else if (btnVolver) {
      
        // Si no se encuentra ID, volver a la lista principal
        btnVolver.href = `index.html`; 
        btnVolver.textContent = "← Volver al Inicio";
    }
});