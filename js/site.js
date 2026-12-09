// Ajustes de la página, en un solo sitio.

// Idiomas que ya tienen página. Al publicar /en/ y /ca/, añádelos aquí:
// el selector los encenderá y la portada redirigirá según el idioma del navegador.
const LANGUAGES = ['es', 'en', 'ca'];
const HOME = { es: './', en: 'en/', ca: 'ca/' };

const current = document.documentElement.lang.slice(0, 2);
for (const link of document.querySelectorAll('.langs a')) {
  const lang = link.dataset.lang;
  if (!LANGUAGES.includes(lang)) {
    link.classList.add('pending');
    link.title = 'Próximamente';
  }
  // Elegir un idioma a mano se recuerda, y desde entonces no se redirige.
  link.addEventListener('click', () => localStorage.setItem('lang', lang));
}

// Primera visita a la portada (castellano): según el idioma principal del navegador,
// catalán va a /ca/ y cualquier otro que no sea castellano, a /en/ (si ya existen).
if (current === 'es' && !localStorage.getItem('lang')) {
  const first = ((navigator.languages && navigator.languages[0]) || navigator.language || 'es').slice(0, 2).toLowerCase();
  const go = first === 'es' ? null : first === 'ca' ? 'ca' : 'en';
  if (go && LANGUAGES.includes(go)) location.replace(HOME[go]);
}

// Móviles: cada captura va dentro de una pantalla con la barra de estado de Android
// (hora, cámara, wifi, cobertura y batería). La barra toma el color de lo alto de la
// captura, para que parezca la del propio móvil, y elige letras claras u oscuras.
const STATUS_ICONS =
  '<svg viewBox="0 0 24 24"><path d="M12 20.5 1.4 8.6a15.5 15.5 0 0 1 21.2 0z"/></svg>' +
  '<svg viewBox="0 0 24 24"><path d="M22 3v18H3z"/></svg>' +
  '<svg class="battery" viewBox="0 0 12 22"><path d="M4 0h4v2h2.5A1.5 1.5 0 0 1 12 3.5v17a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 0 20.5v-17A1.5 1.5 0 0 1 1.5 2H4z"/></svg>';
for (const phone of document.querySelectorAll('.phone')) {
  const img = phone.querySelector('img');
  const screen = document.createElement('div');
  screen.className = 'screen';
  const bar = document.createElement('div');
  bar.className = 'statusbar';
  bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = `<span>9:30</span><span class="cam"></span><span class="icons">${STATUS_ICONS}</span>`;
  phone.insertBefore(screen, img);
  screen.append(bar, img);
  const paint = () => {
    const c = document.createElement('canvas');
    c.width = 60;
    c.height = 4;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight * 0.006, 0, 0, 60, 4);
    const at = (x) => ctx.getImageData(x, 1, 1, 1).data;
    const cols = [1, 30, 58].map(at);
    bar.style.background = `linear-gradient(90deg, ${cols.map((d) => `rgb(${d[0]} ${d[1]} ${d[2]})`).join(', ')})`;
    const lum = cols.reduce((sum, d) => sum + 0.2126 * d[0] + 0.7152 * d[1] + 0.0722 * d[2], 0) / 3;
    bar.classList.toggle('light', lum < 150);
  };
  if (img.complete && img.naturalWidth) paint();
  else img.addEventListener('load', paint, { once: true });
}

document.getElementById('year').textContent = String(new Date().getFullYear());

// Preguntas: abrir y cerrar las respuestas con suavidad en lugar de a saltos.
for (const item of document.querySelectorAll('details')) {
  const summary = item.querySelector('summary');
  const answer = item.querySelector('p');
  summary.addEventListener('click', (event) => {
    event.preventDefault();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      item.open = !item.open;
      return;
    }
    const timing = { duration: 280, easing: 'cubic-bezier(0.2, 0, 0, 1)' };
    if (!item.open) {
      item.open = true;
      const height = answer.offsetHeight;
      answer.animate([{ height: '0px', opacity: 0 }, { height: `${height}px`, opacity: 1 }], timing);
    } else {
      const height = answer.offsetHeight;
      answer
        .animate([{ height: `${height}px`, opacity: 1 }, { height: '0px', opacity: 0 }], timing)
        .finished.then(() => (item.open = false));
    }
  });
}

// Los enlaces del menú bajan con suavidad hasta su sección, justo debajo de la cabecera fija.
const HEADER_HEIGHT = 64;
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href');
    const target = id === '#top' || id === '#' ? document.body : document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    const start = window.scrollY;
    const end = target === document.body ? 0 : target.getBoundingClientRect().top + start - HEADER_HEIGHT;
    const distance = end - start;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, end);
      return;
    }
    const duration = Math.min(800, 500 + Math.abs(distance) / 20);
    const began = performance.now();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now) => {
      const t = Math.min(1, (now - began) / duration);
      window.scrollTo(0, start + distance * ease(t));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
