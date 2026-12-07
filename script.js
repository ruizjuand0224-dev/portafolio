// Formulario de contacto - muestra mensaje de confirmación
document.getElementById('form-contacto').addEventListener('submit', function(e) {
  e.preventDefault();

  const nombre = document.getElementById('nombre-contacto').value;
  const mensajeEl = document.getElementById('mensaje-enviado');

  mensajeEl.textContent = `¡Gracias ${nombre}! Tu mensaje fue enviado. Te respondo pronto ✅`;
  mensajeEl.style.color = '#16a34a';
  mensajeEl.style.fontWeight = 'bold';

  this.reset();
});

// Scroll suave para el menú
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', function(e) {
    const destino = document.querySelector(this.getAttribute('href'));
    if (destino) {
      e.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
