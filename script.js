const pwd = document.getElementById('pwd');
const fill = document.getElementById('fill');
const scoreEl = document.getElementById('score');
const verdict = document.getElementById('verdict');
const timeEl = document.getElementById('time');
const checks = document.querySelectorAll('#checks li');
const common = ['123456','password','123456789','12345678','12345','qwerty','azerty','admin','letmein','welcome','motdepasse','1234567','football','monkey','dragon'];

// Matrix rain
const c = document.getElementById('rain'), ctx = c.getContext('2d');
let cols, drops;
function resize(){ c.width = innerWidth; c.height = innerHeight; cols = Math.floor(c.width/18); drops = Array(cols).fill(0); }
resize(); addEventListener('resize', resize);
const chars = '01KRX404$#@<>/\\';
setInterval(()=>{
  ctx.fillStyle='rgba(244,246,255,.14)'; ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle='#ff2e88'; ctx.font='15px monospace';
  drops.forEach((y,i)=>{
    ctx.fillText(chars[Math.floor(Math.random()*chars.length)], i*18, y*18);
    if(y*18 > c.height && Math.random() > .98) drops[i]=0;
    drops[i]++;
  });
}, 66);

// Typing
const lines = ['analyse en cours...','aucune donnée envoyée.','tout reste dans ton navigateur.','tape un mot de passe, je te dis la vérité.'];
let li=0, ci=0, del=false;
(function type(){
  const el=document.getElementById('typed');
  const cur=lines[li];
  el.textContent=cur.slice(0,ci);
  if(!del){ ci++; if(ci>cur.length){ del=true; return setTimeout(type,1400);} }
  else { ci--; if(ci===0){ del=false; li=(li+1)%lines.length; } }
  setTimeout(type, del?18:45);
})();

function check(p){
  const r={length:p.length>=12,lower:/[a-z]/.test(p),upper:/[A-Z]/.test(p),digit:/[0-9]/.test(p),symbol:/[^A-Za-z0-9]/.test(p),common:p.length>0&&!common.includes(p.toLowerCase())};
  let s=0;
  if(p.length>=8)s+=10; if(p.length>=12)s+=20; if(p.length>=16)s+=10;
  if(r.lower)s+=10; if(r.upper)s+=10; if(r.digit)s+=10; if(r.symbol)s+=15; if(r.common)s+=15;
  return {r,score:p.length?Math.min(100,s):0};
}
function verdictFor(s){
  if(s===0)return['_ en attente d\'entrée _','#888'];
  if(s<40)return['// FAIBLE — change-le vite','#ff2e2e'];
  if(s<70)return['// MOYEN — il peut faire mieux','#ffb700'];
  if(s<90)return['// FORT — bien joué','#00ff78'];
  return['// TRÈS FORT — presque incassable','#00ff78'];
}
function timeToCrack(s){
  if(s<40)return'> temps pour le casser : quelques secondes.';
  if(s<70)return'> temps pour le casser : quelques heures à quelques jours.';
  if(s<90)return'> temps pour le casser : plusieurs années.';
  return'> temps pour le casser : des siècles. bravo.';
}
let shown=0;
pwd.addEventListener('input',()=>{
  const p=pwd.value, {r,score}=check(p);
  checks.forEach(li2=>{
    const ok=!!r[li2.dataset.check];
    li2.classList.toggle('ok',ok);
    li2.querySelector('.box').textContent=ok?'✓':'×';
  });
  // animated counter
  const from=shown; shown=score;
  const t0=performance.now();
  (function anim(t){ const k=Math.min(1,(t-t0)/350); scoreEl.textContent=Math.round(from+(score-from)*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(anim); })(t0);
  fill.style.width=score+'%';
  const [text,color]=verdictFor(score);
  verdict.textContent=text; verdict.style.color=color; fill.style.background=color;
  timeEl.textContent=p?timeToCrack(score):'';
});
document.getElementById('toggle').addEventListener('click',()=>{ pwd.type=pwd.type==='password'?'text':'password'; });
document.getElementById('random').addEventListener('click',()=>{
  const chars2='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';
  const arr=new Uint32Array(16); crypto.getRandomValues(arr);
  let out=''; for(let i=0;i<16;i++) out+=chars2[arr[i]%chars2.length];
  document.getElementById('generated').textContent=out;
  pwd.value=out; pwd.dispatchEvent(new Event('input'));
});
