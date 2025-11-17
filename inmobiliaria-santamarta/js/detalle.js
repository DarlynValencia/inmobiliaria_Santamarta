// Obtener ID desde la URL
const params = new URLSearchParams(window.location.search);
const idCasa = parseInt(params.get("id"));

// Buscar la casa correcta
const casa = casas.find(c => c.id === idCasa);

const enlaceAgendar = document.getElementById("enlaceAgendar");

if (enlaceAgendar && idCasa) {
    enlaceAgendar.href = `agendar.html?id=${idCasa}`;
}
// Verificación 
if (!casa) {
    document.body.innerHTML = "<h1>Casa no encontrada</h1>";
    throw new Error("ID inválido");
}

//datos en pantalla
document.getElementById("titulo").textContent = casa.nombre;

// características con datos reales
document.getElementById("caracteristicas").textContent =
    `${casa.descripcion}
     | Área: ${casa.area}
     | Habitaciones: ${casa.habitaciones}
     | Baños: ${casa.banos}`;

document.getElementById("ubicacion").textContent = casa.ubicacion;

// Galería de imágenes
let index = 0;

// Primera imagen: la principal
const imagenes = [casa.imagen, ...casa.otrasFotos];

const img = document.getElementById("foto");
img.src = imagenes[index];

// Botones
document.getElementById("prevBtn").addEventListener("click", () => {
    index = (index - 1 + imagenes.length) % imagenes.length;
    img.src = imagenes[index];
});

document.getElementById("nextBtn").addEventListener("click", () => {
    index = (index + 1) % imagenes.length;
    img.src = imagenes[index];
});
