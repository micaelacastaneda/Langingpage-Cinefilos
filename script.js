/* 1. Header cambia al hacer scroll */
const header = document.getElementById('header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 40), {passive:true});

/* 2. Aparición de elementos al hacer scroll */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:.15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* 3. Luz que sigue al mouse + parallax suave en el hero */
const hero = document.getElementById('hero'), heroInner = document.getElementById('heroInner');
hero.addEventListener('mousemove', e => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
  hero.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
});
addEventListener('scroll', () => {
  if (scrollY < innerHeight) heroInner.style.transform = `translateY(${scrollY * .22}px)`;
}, {passive:true});

/* 4. Efecto ripple al tocar un botón */
document.querySelectorAll('.btn').forEach(btn => btn.addEventListener('click', e => {
  const r = btn.getBoundingClientRect(), s = Math.max(r.width, r.height), dot = document.createElement('span');
  dot.className = 'ripple';
  dot.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s/2}px;top:${e.clientY - r.top - s/2}px`;
  btn.appendChild(dot); setTimeout(() => dot.remove(), 600);
}));

/* 5. Formulario: validación + destellos al enviar */
const form = document.getElementById('form'), email = document.getElementById('email'), nombre = document.getElementById('nombre');
const btn = document.getElementById('submitBtn'), btnText = document.getElementById('btnText');
const valid = {
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  nombre: v => v.trim().split(/\s+/).filter(Boolean).length >= 2
};
function check(input, fn) {
  const ok = fn(input.value);
  input.closest('.field').classList.toggle('error', !ok);
  return ok;
}
email.addEventListener('blur', () => check(email, valid.email));
nombre.addEventListener('blur', () => check(nombre, valid.nombre));
[email, nombre].forEach(i => i.addEventListener('input', () => i.closest('.field').classList.remove('error')));

function sparkles(x, y) {
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('span'), a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 90;
    s.className = 'spark'; s.textContent = '✦';
    s.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px;font-size:${10+Math.random()*12}px`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 1000);
  }
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const a = check(email, valid.email), b = check(nombre, valid.nombre);
  if (!(a && b)) { form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); return; }
  const r = btn.getBoundingClientRect(); sparkles(r.left + r.width/2, r.top + r.height/2);
  btn.classList.add('done'); btnText.textContent = '¡Listo, ' + nombre.value.trim().split(' ')[0] + '!';
  btn.disabled = true; /* acá iría el envío real (fetch) a tu backend o servicio de email */
});
