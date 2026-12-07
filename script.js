// Función para cambiar de pantalla como en un juego
function mostrarPantalla(id) {
  // Oculta todas las pantallas
  document.querySelectorAll('.pantalla').forEach(p => {
    p.classList.remove('activa');
  });
  // Muestra solo la que elegiste
  document.getElementById(id).classList.add('activa');
  // Sube al inicio de la página
  window.scrollTo(0, 0);
}
