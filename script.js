const pwd = document.getElementById('pwd');
const fill = document.getElementById('fill');
const scoreEl = document.getElementById('score');
const verdict = document.getElementById('verdict');
const timeEl = document.getElementById('time');
const checks = document.querySelectorAll('#checks li');
const common = ['123456','password','123456789','12345678','12345','qwerty','azerty','admin','letmein','welcome','motdepasse','1234567','football','monkey','dragon'];

function check(p) {
  const r = {
    length: p.length >= 12,
    lower: /[a-z]/.test(p),
    upper: /[A-Z]/.test(p),
    digit: /[0-9]/.test(p),
    symbol: /[^A-Za-z0-9]/.test(p),
    common: p.length > 0 && !common.includes(p.toLowerCase())
  };
  let score = 0;
  if (p.length >= 8) score += 10;
  if (p.length >= 12) score += 20;
  if (p.length >= 16) score += 10;
  if (r.lower) score += 10;
  if (r.upper) score += 10;
  if (r.digit) score += 10;
  if (r.symbol) score += 15;
  if (r.common) score += 15;
  score = Math.min(100, score);
  if (p.length === 0) score = 0;
  return {r, score};
}

function verdictFor(s) {
  if (s === 0) return ['Tape un mot de passe pour commencer', '#888'];
  if (s < 40) return ['FAIBLE — change-le vite !', '#ff2e2e'];
  if (s < 70) return ['MOYEN — il peut faire mieux', '#ffb700'];
  if (s < 90) return ['FORT — bien joué', '#00ff78'];
  return ['TRÈS FORT — presque incassable', '#00ff78'];
}

function timeToCrack(s) {
  if (s < 40) return 'Temps estimé pour le casser : quelques secondes à quelques minutes.';
  if (s < 70) return 'Temps estimé pour le casser : quelques heures à quelques jours.';
  if (s < 90) return 'Temps estimé pour le casser : plusieurs années.';
  return 'Temps estimé pour le casser : des siècles. Bravo.';
}

pwd.addEventListener('input', () => {
  const p = pwd.value;
  const {r, score} = check(p);
  checks.forEach(li => li.classList.toggle('ok', !!r[li.dataset.check]));
  fill.style.width = score + '%';
  const [text, color] = verdictFor(score);
  verdict.textContent = text;
  verdict.style.color = color;
  fill.style.background = color;
  scoreEl.textContent = score;
  timeEl.textContent = p ? timeToCrack(score) : '';
});

document.getElementById('toggle').addEventListener('click', () => {
  pwd.type = pwd.type === 'password' ? 'text' : 'password';
});

document.getElementById('random').addEventListener('click', () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';
  let out = '';
  const arr = new Uint32Array(16);
  crypto.getRandomValues(arr);
  for (let i = 0; i < 16; i++) out += chars[arr[i] % chars.length];
  document.getElementById('generated').textContent = out;
  pwd.value = out;
  pwd.dispatchEvent(new Event('input'));
});
