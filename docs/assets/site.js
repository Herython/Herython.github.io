(()=>{"use strict";
const $=id=>document.getElementById(id);
const toggle=$('theme'),nav=$('nav'),menu=$('menu');
function dark(){return document.documentElement.dataset.theme==='dark'||(!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme:dark)').matches)}
function themeLabel(){toggle?.setAttribute('aria-label',dark()?'切换为浅色模式':'切换为深色模式')}
themeLabel();
toggle?.addEventListener('click',()=>{const theme=dark()?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('herython-theme',theme)}catch{}themeLabel()});
if (nav && menu) {
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  }
  function isOpen() {
    return menu.getAttribute('aria-expanded') === 'true';
  }
  nav.dataset.collapsible = '';
  menu.addEventListener('click', () => {
    const open = !isOpen();
    setMenu(open);
    if (open) nav.querySelector('a').focus();
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setMenu(false);
    menu.focus();
  });
  document.addEventListener('click', event => {
    if (isOpen() && !nav.contains(event.target) && !menu.contains(event.target)) {
      setMenu(false);
    }
  });
}
if($('year'))$('year').textContent=String(new Date().getFullYear());

// Original decorative globe: graticules, projected points, and an orbit.
const globe=$('orbit');
if(globe){const c=globe.getContext('2d'),w=globe.width,h=globe.height,rad=Math.min(w,h)*.33,cx=w*.5,cy=h*.50;
const pi=Math.PI,D=pi/180; let phase=-.65;const tilt=-.28;
function project(lat,lon){const a=lat*D,b=lon*D+phase,x=Math.cos(a)*Math.sin(b),y=Math.sin(a),z=Math.cos(a)*Math.cos(b);return[cx+rad*(x*Math.cos(tilt)-y*Math.sin(tilt)),cy-rad*(x*Math.sin(tilt)+y*Math.cos(tilt)),z]}
function curve(points,color,width=1){c.beginPath();let prev=false;for(const [a,b] of points){const [x,y,z]=project(a,b);if(z>=0){if(!prev)c.moveTo(x,y);else c.lineTo(x,y);prev=true}else prev=false}c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function draw(){c.clearRect(0,0,w,h);const grad=c.createRadialGradient(cx,cy,10,cx,cy,rad*1.75);grad.addColorStop(0,'#466858');grad.addColorStop(1,'#182b27');c.fillStyle=grad;c.fillRect(0,0,w,h);
for(let i=0;i<90;i++){const x=((i*177.619)%w),y=((i*89.283)%h);c.fillStyle=i%13===0?'#afc4ac':'#39554a';c.fillRect(x,y,i%13===0?2:1,i%13===0?2:1)}
c.strokeStyle='#647c6b';c.lineWidth=1;c.beginPath();c.ellipse(cx,cy,rad*1.42,rad*.48,-.55,0,pi*2);c.stroke();c.beginPath();c.ellipse(cx,cy,rad*1.3,rad*1.3,0,0,pi*2);c.setLineDash([3,8]);c.stroke();c.setLineDash([]);
c.fillStyle='#1b342e';c.beginPath();c.arc(cx,cy,rad,0,2*pi);c.fill();c.strokeStyle='#a3b39b';c.lineWidth=1.4;c.stroke();
for(let lat=-75;lat<=75;lat+=15)curve(Array.from({length:181},(_,i)=>[lat,i*2-180]),'#637f6e',.8);
for(let lon=-180;lon<180;lon+=15)curve(Array.from({length:91},(_,i)=>[i*2-90,lon]),'#637f6e',.8);
for(let a=-72;a<=72;a+=9)for(let b=-180;b<180;b+=10){const [x,y,z]=project(a,b);if(z>.07){c.fillStyle=z>.65?'#a4b8a0':'#607b69';c.beginPath();c.arc(x,y,1.35,0,2*pi);c.fill()}}
const cities=[[30.59,114.3],[-33.87,151.2],[26.21,127.68],[35.68,139.69],[51.5,-.12],[40.71,-74.0]];
for(let i=0;i<cities.length;i++){const [x,y,z]=project(...cities[i]);if(z>.05){c.strokeStyle='#f5936d';c.lineWidth=1;c.beginPath();c.arc(x,y,9,0,2*pi);c.stroke();c.fillStyle='#ff9e78';c.beginPath();c.arc(x,y,3.5,0,2*pi);c.fill()}}
c.strokeStyle='#f5936d';c.lineWidth=2;c.beginPath();c.ellipse(cx,cy,rad*1.42,rad*.48,-.55,.12,pi+.18);c.stroke();
const a=.4;c.fillStyle='#ff9e78';c.beginPath();c.arc(cx+rad*1.42*Math.cos(a)*Math.cos(-.55)-rad*.48*Math.sin(a)*Math.sin(-.55),cy+rad*1.42*Math.cos(a)*Math.sin(-.55)+rad*.48*Math.sin(a)*Math.cos(-.55),4,0,pi*2);c.fill();
c.strokeStyle='#93aa94';c.lineWidth=1;for(const [x,y] of [[cx-rad*1.5,cy],[cx+rad*1.5,cy],[cx,cy-rad*1.5],[cx,cy+rad*1.5]]){c.beginPath();c.moveTo(x-5,y);c.lineTo(x+5,y);c.moveTo(x,y-5);c.lineTo(x,y+5);c.stroke()}}
draw();
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let visible = false;
let frame = 0;
let previous = 0;
function updateAnimation() {
  if (!visible || motionPreference.matches || document.hidden) {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
  } else if (!frame) {
    frame = requestAnimationFrame(animate);
  }
}
function animate(time) {
  if (time - previous > 75) {
    phase += .008;
    draw();
    previous = time;
  }
  frame = requestAnimationFrame(animate);
}
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateAnimation();
  }).observe(globe);
  motionPreference.addEventListener('change', updateAnimation);
  document.addEventListener('visibilitychange', updateAnimation);
}
}

const ip=$('ip'),prefix=$('prefix');
if(ip&&prefix){function format(n){return [24,16,8,0].map(s=>(n>>>s)&255).join('.')}
function calc(){const p=Number(prefix.value);$('prefix-val').value='/'+p;const oct=ip.value.trim().split('.');const valid=oct.length===4&&oct.every(x=>/^\d{1,3}$/.test(x)&&Number(x)<=255);
if(!valid){ip.setAttribute('aria-invalid','true');$('ip-error').textContent='请输入四段 0–255 的 IPv4 地址。';$('bits').replaceChildren();$('subnet-results').replaceChildren();return}
ip.removeAttribute('aria-invalid');$('ip-error').textContent='';const n=oct.reduce((acc,x)=>(acc*256+Number(x))>>>0,0),mask=p===0?0:(0xffffffff<<(32-p))>>>0,network=(n&mask)>>>0,high=(network|(~mask))>>>0,total=2**(32-p);
$('bits').innerHTML=oct.map((o,k)=>'<div class="octet">'+Number(o).toString(2).padStart(8,'0').split('').map((b,i)=>'<span class="bit '+(k*8+i>=p?'host':'')+'">'+b+'</span>').join('')+'</div>').join('');
const results=[['子网掩码',format(mask)],['网络前缀',format(network)+'/'+p],['最高地址',format(high)],['地址总数',total.toLocaleString('en-US')],['常规可用主机数',p<31?(total-2).toLocaleString('en-US'):(p===31?'2（点对点）':'1（主机路由）')],['定向广播',p<31?format(high):'不适用']];
$('subnet-results').innerHTML=results.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')}
ip.addEventListener('input',calc);prefix.addEventListener('input',calc);calc()}
let owner='a',shared=0,mutable=false;
const ownership=$('ownership');
if(ownership){function render(msg){$('owner').textContent=owner;$('borrow-state').textContent=mutable?'1 个可变借用':shared?shared+' 个不可变借用':'无活跃借用';$('ownership-feedback').textContent=msg}
ownership.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>{let msg;switch(button.dataset.action){case'move':if(shared||mutable){msg='拒绝：还有活跃借用，不能移动所有权。'}else{owner=owner==='a'?'b':'a';msg='成功：所有权已经转移到 '+owner+'。'}break;case'shared':if(mutable){msg='拒绝：已经存在独占的可变借用。'}else{shared++;msg='成功：添加一个不可变借用。'}break;case'mutable':if(shared||mutable){msg='拒绝：独占借用要求当前不存在其他借用。'}else{mutable=true;msg='成功：建立独占的可变借用。'}break;case'release':shared=0;mutable=false;msg='所有活跃借用已结束。';break;default:owner='a';shared=0;mutable=false;msg='已重置为初始状态。'}render(msg)}))}

const map=$('atlas'),data=$('city-data');
if(map&&data){const cities=JSON.parse(data.textContent),c=map.getContext('2d'),w=map.width,h=map.height,pad=50,px=lon=>pad+(lon+180)/360*(w-2*pad),py=lat=>pad+(90-lat)/180*(h-2*pad);let active=0;
function draw(){c.clearRect(0,0,w,h);c.fillStyle='#182b27';c.fillRect(0,0,w,h);c.strokeStyle='#3e5b50';c.lineWidth=1;c.font='12px monospace';c.fillStyle='#8fae99';for(let lon=-180;lon<=180;lon+=30){const x=px(lon);c.beginPath();c.moveTo(x,pad);c.lineTo(x,h-pad);c.stroke();if(lon%60===0)c.fillText(lon+'°',x-13,h-pad+18)}
for(let lat=-90;lat<=90;lat+=30){const y=py(lat);c.beginPath();c.moveTo(pad,y);c.lineTo(w-pad,y);c.stroke();c.fillText(lat+'°',13,y+4)}c.strokeStyle='#a0b7a4';c.setLineDash([4,6]);c.beginPath();c.moveTo(px(0),pad);c.lineTo(px(0),h-pad);c.moveTo(pad,py(0));c.lineTo(w-pad,py(0));c.stroke();c.setLineDash([]);
c.font='bold 12px sans-serif';cities.forEach((city,i)=>{const x=px(city.lon),y=py(city.lat),sel=i===active;c.fillStyle=sel?'#ff936d':'#b7d3bd';c.beginPath();c.arc(x,y,sel?6:4,0,Math.PI*2);c.fill();if(sel){c.strokeStyle='#ff936d';c.beginPath();c.arc(x,y,15,0,Math.PI*2);c.stroke();c.fillText(city.en,x-90,y-20)}})}
function select(i){active=i;const city=cities[i];$('city-name').textContent=city.name+' / '+city.en;$('city-description').textContent=city.description;$('city-coordinates').textContent=city.lat.toFixed(4)+'°, '+city.lon.toFixed(4)+'°';document.querySelectorAll('[data-city]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.city)===i)));draw()}
document.querySelectorAll('[data-city]').forEach(b=>b.addEventListener('click',()=>select(Number(b.dataset.city))));select(0)}
})();
