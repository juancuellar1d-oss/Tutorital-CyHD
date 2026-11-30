const deslizador = document.getElementById('deslizador');
const caja = deslizador.parentElement;

function actualizarProgreso() {
  caja.style.setProperty('--progreso', deslizador.value);
}

function reiniciar() {
  deslizador.value = 0;
  actualizarProgreso();
}

deslizador.addEventListener('input', function () {
  actualizarProgreso();
  if (Number(deslizador.value) === 100) {
    window.location.href = 'temas.html';
  }
});

deslizador.addEventListener('change', reiniciar);
window.addEventListener('pageshow', reiniciar);
