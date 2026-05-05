const text = "¡Hola! Soy Iván Hernández";
const speed = 80;
const eraseSpeed = 100;
const delay = 1000;

let index = 0;
let deleting = false;
const minIndex = 1; // ¡ H siempre visible

function typeEffect() {
  const element = document.getElementById("typewriter");
  if (!element) return;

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
    // Borrando pero sin pasar del mínimo
    element.textContent = text.substring(0, index);
    index--;

    if (index < minIndex) {
      deleting = false;
      index = minIndex;
      setTimeout(typeEffect, delay);
      return;
    }
  }

  setTimeout(typeEffect, deleting ? eraseSpeed : speed);
}

typeEffect();

