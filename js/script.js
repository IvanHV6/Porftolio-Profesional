const text = "¡Hola! Soy Iván Hernández";
const speed = 80;      // velocidad al escribir
const eraseSpeed = 100; // velocidad al borrar
const delay = 1000;    // pausa antes de borrar o reescribir

let index = 0;
let deleting = false;

function typeEffect() {
  const element = document.getElementById("typewriter");
  if (!element) return; // por si no encuentra el elemento

  if (!deleting) {
    // Escribiendo
    element.textContent = text.substring(0, index);
    index++;

    if (index > text.length) {
      deleting = true;
      setTimeout(typeEffect, delay);
      return;
    }
  } else {
    // Borrando
    element.textContent = text.substring(0, index);
    index--;

    if (index < 0) {
      deleting = false;
      index = 0; // muy importante: no dejar index en negativo
      setTimeout(typeEffect, delay);
      return;
    }
  }

  setTimeout(typeEffect, deleting ? eraseSpeed : speed);
}

typeEffect();
