function cargarPagina(pagina) {
    fetch(pagina)
        .then(response => {
            if (!response.ok) {
                throw new Error("Error al cargar la página: " + pagina);
            }
            return response.text();
        })
        .then(data => {
            document.getElementById("contenido").innerHTML = data;
        })
        .catch(error => console.error(error));
}

// Cargar inicio al abrir la web
document.addEventListener("DOMContentLoaded", function () {
    cargarPagina("paginas/inicio.html");
});
