function mostrarPantalla(id) {
  document.querySelectorAll('.pantalla').forEach(p => {
    p.classList.remove('activa');
  });
  document.getElementById(id).classList.add('activa');
  window.scrollTo(0, 0);
}

function cambiarModo() {
  document.body.classList.toggle('oscuro');
  let boton = document.getElementById('btn-modo');
  if (!boton) return;
  if (document.body.classList.contains('oscuro')) {
    boton.textContent = '☀️ Claro';
    try { localStorage.setItem('modo', 'oscuro'); } catch(e) {}
  } else {
    boton.textContent = '🌙 Oscuro';
    try { localStorage.setItem('modo', 'claro'); } catch(e) {}
  }
}

// Cuando carga la página, poner el modo guardado
window.addEventListener('DOMContentLoaded', function() {
  try {
    if (localStorage.getItem('modo') === 'oscuro') {
      document.body.classList.add('oscuro');
      let boton = document.getElementById('btn-modo');
      if (boton) boton.textContent = '☀️ Claro';
    }
  } catch(e) {}
});
