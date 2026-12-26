document.documentElement.classList.add('js');
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();
const nav=$('#nav'),menu=$('#menu');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.closest('a'))toggle(false)};
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}));
all('.reveal').forEach(el=>seen.observe(el));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)all('nav a:not(.btn)').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'});
all('main section').forEach(s=>spy.observe(s));
// Interactive node network
const c=$('#net'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let w,h,pts,m={x:-999,y:-999},visible=true;
function size(){w=c.width=c.clientWidth;h=c.height=c.clientHeight;pts=Array.from({length:Math.min(70,w/18|0)},()=>({x:Math.random()*w,y:Math.random()*h,a:Math.random()-.5,b:Math.random()-.5}));draw()}
function line(p,q,max,col){const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<max){x.strokeStyle=`rgba(${col},${(1-d/max)*.4})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
function draw(){x.clearRect(0,0,w,h);pts.forEach((p,i)=>{if(!still){p.x+=p.a*.4;p.y+=p.b*.4;if(p.x<0||p.x>w)p.a*=-1;if(p.y<0||p.y>h)p.b*=-1}
x.fillStyle='#5ee7e088';x.fillRect(p.x-1,p.y-1,3,3);pts.slice(i+1).forEach(q=>line(p,q,130,'109,124,255'));line(p,m,200,'94,231,224')})}
function loop(){if(visible)draw();requestAnimationFrame(loop)}
addEventListener('resize',size);
c.parentElement.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top}});
new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(c);
size();if(!still)loop();
