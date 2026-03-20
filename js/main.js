// ── CURSOR ──
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx=0,my=0,rx=0,ry=0;

document.addEventListener('mousemove', e => {
  mx=e.clientX; my=e.clientY;
  cur.style.left=mx+'px'; cur.style.top=my+'px';
});
(function loop(){
  rx+=(mx-rx)*.12; ry+=(my-ry)*.12;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(loop);
})();
document.querySelectorAll('a,button,.d,.th,.scard').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('ch'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('ch'));
});

// ── SCROLL BAR + NAV ──
const sbar = document.getElementById('scroll-bar');
const nav  = document.getElementById('navbar');
window.addEventListener('scroll',()=>{
  sbar.style.width=(window.scrollY/(document.body.scrollHeight-window.innerHeight)*100)+'%';
  nav.classList.toggle('scrolled', window.scrollY>40);
});

// ── SCROLL REVEAL ──
const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    e.target.classList.add('visible');
    const b=e.target.querySelector('.bar');
    if(b) b.style.width=b.dataset.p+'%';
    obs.unobserve(e.target);
  });
},{threshold:.2});
document.querySelectorAll('.rcard').forEach(c=>obs.observe(c));

// ── ACORDEÓN ──
document.querySelectorAll('.abtn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const panel=document.getElementById(btn.dataset.t);
    const open=panel.classList.contains('on');
    document.querySelectorAll('.apanel').forEach(p=>p.classList.remove('on'));
    document.querySelectorAll('.abtn').forEach(b=>b.classList.remove('on'));
    if(!open){ panel.classList.add('on'); btn.classList.add('on'); }
  });
});

// ── MODAL ──
const overlay=document.getElementById('modal');
document.getElementById('abrir').onclick=()=>overlay.classList.add('on');
document.getElementById('cerrar').onclick=()=>overlay.classList.remove('on');
overlay.addEventListener('click',e=>{ if(e.target===overlay) overlay.classList.remove('on'); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') overlay.classList.remove('on'); });

// ── MOUSE ARENA ──
const arena=document.getElementById('arena');
const coords=document.getElementById('coords');
arena.addEventListener('mousemove',e=>{
  const r=arena.getBoundingClientRect();
  const x=e.clientX-r.left, y=e.clientY-r.top;
  coords.textContent=`x: ${Math.round(x)} | y: ${Math.round(y)}`;
  const d=document.createElement('div');
  d.className='trail';
  const s=Math.random()*8+3;
  d.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${Math.random()>.5?'#cff040':'#5bc4f5'};opacity:.6`;
  arena.appendChild(d); setTimeout(()=>d.remove(),500);
});
arena.addEventListener('click',e=>{
  const r=arena.getBoundingClientRect();
  const x=e.clientX-r.left, y=e.clientY-r.top;
  const rpl=document.createElement('div');
  rpl.className='ripple';
  rpl.style.cssText=`left:${x-35}px;top:${y-35}px;width:70px;height:70px`;
  arena.appendChild(rpl); setTimeout(()=>rpl.remove(),700);
});
document.querySelectorAll('.scard').forEach(c=>{
  c.addEventListener('mousemove',e=>{
    const r=c.getBoundingClientRect();
    c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
    c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');
  });
});

// ── CARRUSEL ──
let cur2=0; const TOT=5;
const track=document.getElementById('ct');
const dots=document.querySelectorAll('.d');
const thumbs=document.querySelectorAll('.th');
const cpb=document.getElementById('cpb');
let timer;

function go(i){
  cur2=(i+TOT)%TOT;
  track.style.transform=`translateX(-${cur2*100}%)`;
  dots.forEach((d,j)=>d.classList.toggle('on',j===cur2));
  thumbs.forEach((t,j)=>t.classList.toggle('on',j===cur2));
  cpb.style.width=((cur2+1)/TOT*100)+'%';
}
document.getElementById('prev').onclick=()=>{go(cur2-1);reset()};
document.getElementById('next').onclick=()=>{go(cur2+1);reset()};
dots.forEach(d=>d.addEventListener('click',()=>{go(+d.dataset.i);reset()}));
thumbs.forEach(t=>t.addEventListener('click',()=>{go(+t.dataset.i);reset()}));
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'){go(cur2-1);reset()}
  if(e.key==='ArrowRight'){go(cur2+1);reset()}
});
const cc=document.querySelector('.cc');
cc.addEventListener('mouseenter',()=>clearInterval(timer));
cc.addEventListener('mouseleave',start);
let tx=0;
track.addEventListener('touchstart',e=>tx=e.touches[0].clientX);
track.addEventListener('touchend',e=>{
  const d=tx-e.changedTouches[0].clientX;
  if(Math.abs(d)>50){go(d>0?cur2+1:cur2-1);reset();}
});
function start(){timer=setInterval(()=>go(cur2+1),3800)}
function reset(){clearInterval(timer);start()}
go(0); start();