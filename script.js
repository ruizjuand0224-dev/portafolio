// Esto hace que las funciones existan aunque el navegador cargue el archivo antes
window.mostrarPantalla = function(id) {
  var pantallas = document.querySelectorAll('.pantalla');
  for (var i = 0; i < pantallas.length; i++) {
    pantallas[i].classList.remove('activa');
  }
  var destino = document.getElementById(id);
  if (destino) {
    destino.classList.add('activa');
  }
  window.scrollTo(0, 0);
};

window.cambiarModo = function() {
  document.body.classList.toggle('oscuro');
  var boton = document.getElementById('btn-modo');
  if (!boton) return;
  if (document.body.classList.contains('oscuro')) {
    boton.textContent = '☀️ Claro';
  } else {
    boton.textContent = '🌙 Oscuro';
  }
};

console.log('JS cargado bien ✅');
