// Simple typing effect (rotating phrases) + reveal on scroll + small contact demo
document.addEventListener('DOMContentLoaded', () => {
  // Typing phrases
  const phrases = [
    "Desarrollo Frontend y Backend.",
    "Creo soluciones web escalables.",
    "React • Node • PHP • MySQL • MongoDB",
    "Disponible para nuevas oportunidades."
  ];
  const typedEl = document.getElementById('typed');
  let pIndex = 0, i = 0, forward = true;

  function typeLoop() {
    const text = phrases[pIndex];
    if (forward) {
      typedEl.textContent = text.slice(0, i + 1);
      i++;
      if (i === text.length) { forward = false; setTimeout(typeLoop, 900); return; }
    } else {
      typedEl.textContent = text.slice(0, i - 1);
      i--;
      if (i === 0) { forward = true; pIndex = (pIndex + 1) % phrases.length; }
    }
    setTimeout(typeLoop, 60);
  }
  typeLoop();

  // IntersectionObserver reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Set year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Contact form simulation
  const form = document.getElementById('contactForm');
  const sendBtn = document.getElementById('sendBtn');
  sendBtn.addEventListener('click', () => {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    if (!name || !email) {
      alert('Por favor completa tu nombre y correo.');
      return;
    }
    sendBtn.textContent = 'Enviando...';
    sendBtn.disabled = true;
    // Simulate send
    setTimeout(() => {
      alert('Mensaje enviado.');
      sendBtn.textContent = 'Enviar (simulado)';
      sendBtn.disabled = false;
      form.reset();
    }, 900);
  });
});
