const mensaje = "PERDON ANA, NO VOLVERA A PASAR";
const mensajeEl = document.getElementById("mensaje");
const firmaEl = document.getElementById("firma");

// =====================
// TEXTO REMOLINO
// =====================
let i = 0;

function escribir() {
  if (i < mensaje.length) {

    const span = document.createElement("span");
    span.innerHTML = mensaje[i] === " " ? "&nbsp;" : mensaje[i];

    span.style.display = "inline-block";
    span.style.opacity = "0";
    span.style.transform = `
      rotate(${Math.random() * 720 - 360}deg)
      translate(${Math.random() * 300 - 150}px, ${Math.random() * 300 - 150}px)
      scale(0)
    `;
    span.style.transition = "all 0.6s ease";

    mensajeEl.appendChild(span);

    setTimeout(() => {
      span.style.opacity = "1";
      span.style.transform = "rotate(0deg) translate(0px,0px) scale(1)";
    }, 50);

    i++;
    setTimeout(escribir, 70);

  } else {
    setTimeout(() => {
      firmaEl.innerText = "ATT: NACHITO";
      firmaEl.style.opacity = 1;
    }, 1200);
  }
}

// =====================
// MARIPOSAS REALISTAS 🦋
// =====================
function crearMariposa() {
  const m = document.createElement("div");
  m.className = "mariposa-real";

  m.style.left = Math.random() * window.innerWidth + "px";
  m.style.top = Math.random() * window.innerHeight + "px";

  m.style.animationDuration = (6 + Math.random() * 5) + "s";

  document.body.appendChild(m);

  setTimeout(() => m.remove(), 12000);
}

// crear muchas
setInterval(crearMariposa, 400);

// iniciar
escribir();