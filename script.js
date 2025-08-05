
document.getElementById('formularioContacto').addEventListener('submit', function(e) {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensaje = document.getElementById('mensaje').value.trim();
  const mensajeEnviado = document.getElementById('mensajeEnviado');

  if (!nombre || !email || !mensaje) {
    mensajeEnviado.textContent = 'Por favor, completa todos los campos.';
    mensajeEnviado.style.color = 'red';
    return;
  }

  mensajeEnviado.textContent = 'Gracias por tu mensaje. Nos pondremos en contacto pronto.';
  mensajeEnviado.style.color = 'green';
  this.reset();
});
