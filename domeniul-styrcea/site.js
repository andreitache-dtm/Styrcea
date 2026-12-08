window.FILE=function(k){return k==="home"?"index.html":k+".html"};
const pages=[...document.querySelectorAll('[data-page]')];
const mainTitle='Hundreds of years of<br>legacy alive today at<br>the Stârcea Estate';const cultureTitle='A manor as it once was:<br>a cultural beacon for rural life';const titles={privacy:'Privacy Policy',cookies:'Cookie Policy',copyright:'Copyright',values:'Five keys for opening<br>the doors of the future',contact:'Heritage greets people,<br>ideas and possibilities',events:'A cultural centre open for experiences<br>and for your meaningful gatherings',accommodation:'The quiet pleasure of feeling<br>at home in a historic estate',history:'Generations of stories woven<br>into the fabric of the place',place:'Generations of stories woven<br>into the fabric of the place',park:'The ancient guardians of peace',attractions:'Cultural constellation<br>Attractions within one hour of the estate',map3d:'The estate in 3D<br>Explore the buildings and the park',culture:cultureTitle,valeni:'&nbsp;',stella:'&nbsp;',partners:cultureTitle,residencies:'Artists in residence at the estate<br>Discover and apply for residency'};

function setHero(key){const hd=document.querySelector('.estate-header'),pics=[...hd.querySelectorAll('.hero-pic')],pic=pics.find(e=>e.dataset.key===key);
  pics.forEach(e=>e.classList.toggle('on',e===pic));hd.classList.toggle('hero-alt-on',!!pic);hd.dataset.fx=pic?pic.dataset.fx:''}
function route(){let key=PAGE;let anchor=PAGE==='home'&&location.hash==='#experiences';if(!pages.some(p=>p.dataset.page===key))key='home';pages.forEach(p=>p.classList.toggle('hidden',p.dataset.page!==key));setHero(key==='place'?'history':key);let title=document.getElementById('hero-title');title.innerHTML=titles[key]||mainTitle;title.style.animation='none';void title.offsetWidth;title.style.animation='';document.querySelectorAll('.estate-nav a').forEach(a=>{if(a.getAttribute('href')===FILE(key==='place'?'history':key))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});{const sh=pages.find(p=>!p.classList.contains('hidden'));if(sh&&window.__pageEnter&&!anchor)window.__pageEnter(sh)}if(anchor)requestAnimationFrame(()=>document.getElementById('experiences').scrollIntoView({behavior:'smooth',block:'start'}));else window.scrollTo({top:0,behavior:'instant'})}
function photoFallback(img){if(img.dataset.failed)return;img.dataset.failed='true';const fig=img.closest('figure');fig.querySelector('.fallback-note').hidden=false;fig.querySelector('figcaption a').textContent='View original photograph';if(img.dataset.fallback){img.src=img.dataset.fallback;img.alt='View of the estate from the supplied reference';}else{const div=document.createElement('div');div.className='image-unavailable';const a=document.createElement('a');a.href=img.src;a.target='_blank';a.rel='noopener';a.textContent='View the belfry photograph';div.append(a);img.replaceWith(div);}}
const motion=document.querySelector('.motion-control');motion.addEventListener('click',()=>{let paused=document.querySelector('.estate-header').classList.toggle('motion-paused');motion.setAttribute('aria-pressed',String(paused));motion.setAttribute('aria-label',paused?'Resume stork animation':'Pause stork animation');motion.textContent=paused?'▶':'Ⅱ'});route();document.querySelectorAll('img[data-fallback]').forEach(i=>{if(i.complete&&i.naturalWidth===0)photoFallback(i)});

/* ===== V3: cinematic header, smooth reveals, sticky nav ===== */
(function(){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const header=document.querySelector('.estate-header');

/* ---------- sticky navigation (cloned from the header, no duplicated data) ---------- */
const bar=document.querySelector('.stickybar');
{const li=new Image();li.src='images/a14b74010017.webp';li.className='sb-logo-h';bar.querySelector('.sb-brand').append(li)}
bar.querySelector('nav').innerHTML=document.querySelector('.estate-nav').innerHTML;
bar.querySelector('.sb-brand img').alt='Domeniul Stârcea';
function syncCurrent(){const k=FILE(PAGE==='place'?'history':PAGE);bar.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')===k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
window.addEventListener('hashchange',syncCurrent);syncCurrent();

/* ---------- scroll: parallax vars, progress, sticky bar ---------- */
let ticking=false;
function onScroll(){
  if(ticking)return;ticking=true;
  requestAnimationFrame(()=>{
    ticking=false;const y=scrollY,hh=header.offsetHeight;
    if(y<hh*1.3)header.style.setProperty('--sy',y.toFixed(1));
    bar.classList.toggle('show',y>hh*.55);
    const max=document.documentElement.scrollHeight-innerHeight;
    bar.style.setProperty('--prog',max>0?(y/max).toFixed(4):0);
    if(!reduce)document.querySelectorAll('.manifesto').forEach(m=>{
      const r=m.getBoundingClientRect();
      if(r.bottom>0&&r.top<innerHeight)m.style.setProperty('--mp',((r.top+r.height/2-innerHeight/2)*-.09).toFixed(1));
    });
  });
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
document.querySelectorAll('a[href="index.html"]').forEach(a=>a.addEventListener('click',()=>{if(PAGE==='home')scrollTo({top:0,behavior:'smooth'})}));

/* ---------- fade-in on every section ---------- */
const sel=['.manifesto > *','.split > *','.text-grid > *','.features > .feature','.experience-grid > article','.timeline > article','.artist-grid > article',
 '.navy-section .wrap > *','.section.wrap > .eyebrow','.section.wrap > h2','.section.wrap > h3','.section.wrap > p','.section.wrap > .lead','.section.wrap > ul',
 '.section.wrap > .center','.section.wrap > .rooms','.section.wrap > .placeholder','.section.wrap > .page-links','.section.wrap > .link','.section.wrap > .subnav',
 '.c-row > *','.stella-title','.stella-text','.stella-photo','.stella-bio','.stella-wrap > .link','.stella-back','.gk-text > *','.orch > *','.bld > *','.fam > *','.hist-photo','.vp-title','.vp-index','.vp-main > *','.vp-num','.c-sep','.ornament','hr.rule','.footer-grid > *'].join(',');
const items=new Set([...document.querySelectorAll('main '+sel.split(',').join(',main ')),...document.querySelectorAll('.footer-grid > *')]);
document.querySelectorAll('.manifesto,.sage-section,.navy-section').forEach(e=>{e.classList.add('rv','rv-fade');items.add(e)});
const byParent=new Map();
items.forEach(el=>{el.classList.add('rv');const p=el.parentElement;const n=byParent.get(p)||0;byParent.set(p,n+1);if(!el.classList.contains('rv-fade'))el.style.setProperty('--d',(Math.min(n,5)*.13).toFixed(2)+'s')});
function done(el){el.addEventListener('transitionend',e=>{if(e.target===el&&e.propertyName==='opacity'){el.classList.remove('rv','rv-fade','in');el.style.removeProperty('--d')}})}
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');done(e.target);io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -7% 0px'});
  items.forEach(el=>io.observe(el));
}else items.forEach(el=>el.classList.add('in'));
window.__pageEnter=el=>{el.classList.remove('page-enter');void el.offsetWidth;el.classList.add('page-enter')};

/* ---------- storks: photographic wing-beat frames, flap bursts then soaring ---------- */
const sky=header.querySelector('.storks-sky');
const NF=12,FR=275/231,FH=242/275;           // frames in strip, frame width / sprite width, frame h / w
const hash=(n)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
/* dir 1 = left→right, -1 = right→left; size = body width as share of header width;
   P = cycle (s), D = crossing time (s), off = start offset, lag = delay behind the leader (share of crossing) */
const cfg=[
 {dir:-1,size:.028,y:.295,P:100,D:64,off:96,amp:.009,ph:.3,seed:3,rate:1.7,op:.85,blur:.3}
];
const birds=cfg.map(c=>{
  const el=document.createElement('div');el.className='stk';sky.append(el);
  if(c.blur)el.style.filter='blur('+c.blur+'px) brightness(1.03)';
  el.style.opacity=c.op;
  return Object.assign({el,flap:false,pp:0,next:2+hash(c.seed)*3,fr:-1,lag:0},c);
});
let W=header.clientWidth,H=header.clientHeight;
new ResizeObserver(()=>{W=header.clientWidth;H=header.clientHeight}).observe(header);
function pos(b,u){
  const x=(b.dir>0?-.12+1.24*u:1.12-1.24*u)*W;
  const y=(b.y+b.amp*Math.sin(u*Math.PI*2*1.15+b.ph*6)+.02*Math.sin(u*Math.PI*2*.45+b.seed))*H;
  return [x,y];
}
let T=0,last=performance.now(),mx=0,my=0,cx=0,cy=0,visible=true,running=false;
function start(){if(running)return;running=true;last=performance.now();requestAnimationFrame(loop)}
new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)start()}).observe(header);
header.addEventListener('pointermove',e=>{const r=header.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1});
header.addEventListener('pointerleave',()=>{mx=0;my=0});
function loop(now){
  if(!visible){running=false;return}
  now=now||performance.now();const dt=Math.min(.05,(now-last)/1000);last=now;
  const paused=header.classList.contains('motion-paused');
  if(!paused)T+=dt;
  cx+=(mx-cx)*.04;cy+=(my-cy)*.04;
  header.style.setProperty('--px',cx.toFixed(3));header.style.setProperty('--py',cy.toFixed(3));
  const mult=W<700?2.3:1;
  for(const b of birds){
    const tau=(T+b.off)%b.P;
    let u=tau/b.D-(b.lag||0);
    if(tau>b.D+(b.lag||0)*b.D||u<0||u>1){b.el.style.display='none';continue}
    b.el.style.display='block';
    /* alternate flapping bursts and long soaring glides; wings always return to the open glide pose */
    if(!paused){
      b.next-=dt;
      if(b.next<=0){b.flap=!b.flap;b.next=b.flap?3+hash(T*.37+b.seed)*3.5:5+hash(T*.53+b.seed)*6}
      if(b.flap||b.pp>0){b.pp+=dt*b.rate;if(b.pp>=1){b.pp=0;if(!b.flap)b.pp=0}}
    }
    const [x,y]=pos(b,u),[x2,y2]=pos(b,Math.min(1,u+.004));
    const slope=Math.atan2(y2-y,Math.abs(x2-x)||1)*57.2958;
    const bw=b.size*W*mult,fw=bw*FR,fh=fw*FH;
    const idx=Math.round(b.pp*NF)%NF;
    const wob=Math.sin(T*.55+b.seed*3)*2.2;                           // slow bank while soaring
    const bob=b.flap?-bw*.03*Math.cos(b.pp*6.2832-.4):0;              // body rises on the down-stroke
    if(b.fr!==idx){b.fr=idx;b.el.style.backgroundPositionX=(idx/(NF-1)*100).toFixed(2)+'%'}
    b.el.style.width=fw.toFixed(1)+'px';b.el.style.height=fh.toFixed(1)+'px';
    b.el.style.transform=`translate3d(${(x-fw/2).toFixed(1)}px,${(y-fh/2+bob).toFixed(1)}px,0) scale(${b.dir},1) rotate(${(slope*.8+wob+6).toFixed(2)}deg)`;
  }
  requestAnimationFrame(loop);
}
start();
})();

document.querySelectorAll('img[data-copy]').forEach(i=>{const src=document.querySelector('img.feature-photo[data-key="'+i.dataset.copy+'"]');if(src)i.src=src.src});

(function(){const home=document.querySelector('.manifesto[style*="--barn-image"]');const b=document.querySelector('.culture-banner');
document.querySelectorAll('[data-scroll]').forEach(btn=>btn.addEventListener('click',()=>{const t=document.getElementById(btn.dataset.scroll);if(t)t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}))})();

(function(){const rows=document.getElementById('culture-rows');const seps=[...document.querySelectorAll('.c-sep')];const vase=rows&&rows.querySelector('img.vase');if(!rows||!seps.length)return;
const K=1.8,N=seps.length,R=5,sm=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},cl=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,lerpA=(a,b,t)=>a+(((b-a+540)%360)-180)*t,deg=r=>r*180/Math.PI;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sign=el=>(el.classList.contains('s2')||el.classList.contains('s4'))?1:-1;
if(reduce){seps.forEach(el=>el.style.setProperty('--a',sign(el)*K));return}
const ball=document.createElement('i');ball.className='c-ball';ball.setAttribute('aria-hidden','true');ball.innerHTML='<b><u></u></b>';const bb=ball.firstChild;
rows.append(ball);
let t=false,last=scrollY,spd=0,cur=null,tgt=null,raf=0;
function geo(el,dg,sg){const w=el.offsetWidth,l=el.offsetLeft,tp=el.offsetTop,o=getComputedStyle(el).transformOrigin.split(' ').map(parseFloat),px=l+o[0],py=tp+o[1],c=Math.cos(dg*Math.PI/180),n=Math.sin(dg*Math.PI/180);
  const rot=(x,y)=>[px+(x-px)*c-(y-py)*n,py+(x-px)*n+(y-py)*c],L=rot(l,tp+.5),Rr=rot(l+w,tp+.5);
  return sg>0?{hi:L,lo:Rr,hx:l,lx:l+w}:{hi:Rr,lo:L,hx:l+w,lx:l}}
const landU=(a,b)=>cl((a.g.lo[0]-b.g.hx)/(b.g.lx-b.g.hx),0,1);
const at=(g,u)=>[g.hi[0]+(g.lo[0]-g.hi[0])*u,g.hi[1]+(g.lo[1]-g.hi[1])*u];
const tang=g=>deg(Math.atan2(g.lo[1]-g.hi[1],g.lo[0]-g.hi[0]));
function render(){raf=0;if(!tgt)return;const kp=.4,ks=1;
  cur.x+=(tgt.x-cur.x)*kp;cur.y+=(tgt.y-cur.y)*kp;cur.th=lerpA(cur.th,tgt.th,ks);cur.sy+=(tgt.sy-cur.sy)*ks;cur.tl+=(tgt.tl-cur.tl)*ks;cur.m+=(tgt.m-cur.m)*.3;
  const cut=tgt.lastFall?cl(cur.y+11-tgt.rim,0,22):0;
  ball.style.opacity=1;ball.style.translate=(cur.x-11).toFixed(1)+'px '+(cur.y-11).toFixed(1)+'px';ball.style.clipPath=cut>0?'inset(0 0 '+cut.toFixed(1)+'px 0)':'none';
  bb.style.scale=cur.m.toFixed(3);
  const dd=Math.abs(tgt.x-cur.x)+Math.abs(tgt.y-cur.y)+Math.abs(tgt.m-cur.m)*10;if(dd>.25)raf=requestAnimationFrame(render)}
function upd(){t=false;const H=innerHeight,d=[];
  const rr=rows.getBoundingClientRect(),sy0=scrollY;spd+=(Math.abs(sy0-last)-spd)*.35;last=sy0;
  let gap=1e9;for(let i=1;i<N;i++)gap=Math.min(gap,seps[i].offsetTop-seps[i-1].offsetTop);
  const band=Math.min(.34*H,.55*gap);
  for(const el of seps){if(!el.offsetParent)return;const r=el.getBoundingClientRect(),sg=sign(el);
    const p=sm((H*.82-r.top)/(H*.5)),dg=sg*K*p;el.style.setProperty('--a',dg.toFixed(3));
    d.push({q:(H*.62-(r.top+r.height/2))/band,doc:r.top+r.height/2+sy0,g:geo(el,dg,sg)})}
  /* vessel mouth, in the coordinates of the row container */
  let M=null;if(vase){const v=vase.getBoundingClientRect();M={x:v.left-rr.left+.465*v.width,rim:v.top-rr.top+.10*v.height,docRim:v.top+sy0+.10*v.height}}
  const u0of=i=>i?landU(d[i-1],d[i]):0;
  /* where the drop leaves line i, and where it lands */
  function fall(i){const e=d[i],last=i===N-1;let ue=1,T;
    if(last&&M){ue=Math.max(u0of(i)+.12,Math.min(1,(M.x-e.g.hi[0])/(e.g.lo[0]-e.g.hi[0])));T=[M.x,M.rim+14]}
    else if(!last){const lp=at(d[i+1].g,landU(e,d[i+1]));T=[lp[0],lp[1]-R]}
    else{T=[e.g.lo[0],e.g.lo[1]+120]}
    const P=at(e.g,ue);P[1]-=R;const dx=T[0]-P[0],dy=T[1]-P[1];return{ue,P,T,dx,dy,phi:deg(Math.atan2(.35*dy,2*dx))}}
  let k=-1;d.forEach((e,i)=>{if(e.q>0)k=i});
  let x,y,th,sy=1,tl=50,m=1,lastFall=0;
  if(k<0){const e=d[0];if(e.q<-.5){ball.style.opacity=0;cur=null;return}m=sm((e.q+.5)/.5);[x,y]=at(e.g,0);y-=R;th=tang(e.g)-90}
  else{const e=d[k],q=e.q,fl=fall(k),ph=tang(e.g);
    if(q<=1){const u0=u0of(k),u=u0+(fl.ue-u0)*Math.pow(Math.max(q,0),1.35);[x,y]=at(e.g,u);y-=R;
      th=ph-90;
      if(k){sy=lerp(.92,1,sm(q/.1));th=lerpA(0,ph-90,sm((q-.1)/.15))}
      sy*=lerp(1,1+Math.min(.3,spd*.014),sm((q-.2)/.2));
      const w=sm((q-.68)/.32);if(w>0){sy*=lerp(1,1.5,w);th=lerpA(th,fl.phi-90,w);tl=lerp(50,28,w)}}
    else{let f;const isLast=k===N-1;
      if(isLast){const sv0=e.doc-(H*.62-band),sv1=M?Math.max(M.docRim-H*.66,sv0+.3*H):sv0+.4*H,S1=Math.min(sv1,Math.max(sv0+1,document.documentElement.scrollHeight-H-2));f=cl((sy0-sv0)/(S1-sv0),0,1)}
      else{const a=q-1,b=Math.max(-d[k+1].q,1e-6);f=a/(a+b)}
      x=fl.P[0]+fl.dx*(1-Math.pow(1-f,2.2));y=fl.P[1]+fl.dy*Math.pow(f,2.1);
      const vx=2*(1-f)*fl.dx,vy=(.35+2*f)*fl.dy;th=deg(Math.atan2(vy,vx))-90;
      sy=1.5+.9*sm(f/.6);tl=lerp(28,0,sm(f/.35));
      if(!isLast){const w=sm((f-.8)/.2);sy=lerp(sy,1,w);tl=lerp(tl,50,w);th=lerpA(th,0,w)}
      else{lastFall=1}}}
  tgt={x,y,th,sy,tl,m,lastFall,rim:M?M.rim:0};if(!cur)cur=Object.assign({},tgt);
  if(!raf){raf=requestAnimationFrame(render)}
  if(spd>.3&&!t){t=true;requestAnimationFrame(upd)}}
addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);addEventListener('hashchange',()=>setTimeout(upd,50));upd();})();

(function(){const nl=document.querySelector('.nature-layer[data-manor]'),bd=document.querySelector('.estate-backdrop');if(nl&&bd){const set=()=>nl.style.setProperty('--img','url("'+bd.src+'")');set()}
const m=document.querySelector('.motes');if(m&&!m.children.length){const r=(a,b)=>a+Math.random()*(b-a);for(let i=0;i<20;i++){const e=document.createElement('i'),z=r(2,5.5);
 e.style.cssText='left:'+r(3,97).toFixed(1)+'%;top:'+r(38,94).toFixed(1)+'%;width:'+z.toFixed(1)+'px;height:'+z.toFixed(1)+'px;--dx:'+r(-70,70).toFixed(0)+'px;--dy:'+r(-110,-25).toFixed(0)+'px;--d:'+r(16,32).toFixed(1)+'s;--o:-'+r(0,30).toFixed(1)+'s;--op:'+r(.35,.7).toFixed(2);m.append(e)}}})();

;
(function(){var ps=[].slice.call(document.querySelectorAll('.vp'));function upd(){var pg=document.querySelector('[data-page=values]');if(!pg||pg.classList.contains('hidden'))return;var h=innerHeight;ps.forEach(function(a){var r=a.getBoundingClientRect(),p=(h*.62-r.top)/(r.height*.82);a.style.setProperty('--p',Math.max(0,Math.min(1,p)).toFixed(3))})}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);addEventListener('hashchange',function(){setTimeout(upd,120)});
document.addEventListener('click',function(e){var a=e.target.closest('[data-vp]');if(!a)return;e.preventDefault();var t=document.getElementById('vp'+a.dataset.vp);if(t){var y=t.getBoundingClientRect().top+scrollY-60;scrollTo({top:y,behavior:'smooth'})}});upd()})()
;
(function(){var mq=matchMedia('(min-width:768px)'),SEL='p,h1,h2,h3,h4,li,blockquote,figcaption,.lead,.vp-quote',list=[],seen=new WeakSet(),on=false,t;
function lastText(el){var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentNode.closest('cite,svg,script,style,textarea')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),n,l=null;while(n=w.nextNode()){if(n.nodeValue.trim())l=n}return l}
function fix(el){if(seen.has(el))return;seen.add(el);var n=lastText(el);if(!n)return;var v=n.nodeValue,m=v.match(/^([\s\S]*?\S)[ \t\n]+(\S+\s*)$/);if(!m||m[2].length>24)return;list.push([n,v]);n.nodeValue=m[1]+'\u00a0'+m[2]}
function all(root){(root||document).querySelectorAll(SEL).forEach(fix)}
function off(){list.forEach(function(r){r[0].nodeValue=r[1]});list=[];seen=new WeakSet()}
function sync(){if(mq.matches&&!on){on=true;all()}else if(!mq.matches&&on){on=false;off()}}
window.__runtOff=off;window.__runtOn=function(){on=true;all()};
var mo=new MutationObserver(function(){if(!on)return;clearTimeout(t);t=setTimeout(all,80)});mo.observe(document.body,{childList:true,subtree:true});
(mq.addEventListener?mq.addEventListener('change',sync):mq.addListener(sync));sync()})()
;
(function(){var g=document.querySelector('img.gk');if(!g)return;var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,ang=0,vel=0,last=scrollY,t0=performance.now(),run=false,vis=false,pg=document.querySelector('[data-page=park]');
function frame(t){var dt=Math.min(.05,(t-t0)/1000);t0=t;var y=scrollY,dy=y-last;last=y;
var target=Math.sin(y/260)*1.6+Math.sin(y/97+1.3)*.55;vel+=Math.max(-900,Math.min(900,dy*14))*dt*.35;
var k=7,c=1.7;vel+=((target-ang)*k-vel*c)*dt;ang+=vel*dt;
g.style.transform='rotate('+ang.toFixed(3)+'deg) skewX('+(ang*.35).toFixed(3)+'deg)';
if(vis&&!pg.classList.contains('hidden')&&(Math.abs(vel)>.004||Math.abs(target-ang)>.004))requestAnimationFrame(frame);else run=false}
function kick(){if(rm||run||!vis)return;run=true;t0=performance.now();requestAnimationFrame(frame)}
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick()},{rootMargin:'80px'}).observe(g);
addEventListener('scroll',kick,{passive:true});addEventListener('hashchange',function(){setTimeout(kick,100)})})()
;
(function(){[].slice.call(document.querySelectorAll('.gal')).forEach(function(g){var tr=g.querySelector('.gal-track'),sl=[].slice.call(g.querySelectorAll('.gal-s')),ds=[].slice.call(g.querySelectorAll('.gal-dots button')),n=sl.length,i=0,tm,view=g.querySelector('.gal-view'),pg=g.closest('[data-page]');
function go(k){i=(k+n)%n;tr.style.transform='translateX('+(-100*i)+'%)';sl.forEach(function(s,j){s.classList.toggle('on',j===i)});ds.forEach(function(d,j){d.classList.toggle('on',j===i)});auto()}
function auto(){clearTimeout(tm);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;tm=setTimeout(function(){if(pg.classList.contains('hidden')||document.hidden||g.matches(':hover'))auto();else go(i+1)},5500)}
g.querySelector('.prev').onclick=function(){go(i-1)};g.querySelector('.next').onclick=function(){go(i+1)};ds.forEach(function(d,j){d.onclick=function(){go(j)}});
var x0=null;view.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});view.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)go(i+(dx<0?1:-1))});
g.setAttribute('tabindex','0');g.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
go(0)})})()
;
(function(){var pg=document.querySelector('[data-page=valeni]'),lb=document.getElementById('lb');if(!pg||!lb)return;var im=lb.querySelector('img'),list=[],cur=0;
function show(i){cur=(i+list.length)%list.length;im.src=list[cur].src;im.alt=list[cur].alt}
function open(i){list=[].slice.call(pg.querySelectorAll('.vg-b img'));show(i);lb.hidden=false;document.documentElement.style.overflow='hidden'}
function close(){lb.hidden=true;document.documentElement.style.overflow=''}
pg.addEventListener('click',function(e){var b=e.target.closest('.vg-b');if(!b)return;var all=[].slice.call(pg.querySelectorAll('.vg-b img'));open(all.indexOf(b.querySelector('img')))});
lb.querySelector('.lb-x').onclick=close;lb.querySelector('.prev').onclick=function(){show(cur-1)};lb.querySelector('.next').onclick=function(){show(cur+1)};
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
addEventListener('hashchange',close)})()