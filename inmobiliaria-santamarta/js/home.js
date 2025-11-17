const galeria = document.getElementById("galeria");

casas.forEach(casa => {
    const card = document.createElement("div");
    card.classList.add("lugar-card");

    card.innerHTML = `
        <img src="${casa.imagen}" alt="${casa.nombre}">
        <h3>${casa.nombre}</h3>
        <p>${casa.precio}</p>
        <a href="detalle.html?id=${casa.id}" class="btn-detalle">Ver detalle</a>
    `;

    galeria.appendChild(card);
});
