/* إنترو v8: بيجاسوس يطير ويدخل بجناحاته، اللوجو يظهر، شريط تحميل، ثم اللوجو يحط في الهيدر */
(function(){
const html=document.documentElement;if(!html.classList.contains("intro-on"))return;
const q=s=>document.querySelector(s),intro=q("#intro"),logo=q("#introLogo"),tag=q(".i-tag"),glow=q(".i-glow"),ring=q(".i-ring"),skip=q("#introSkip"),target=q("header img");
if(!intro||!logo||!target){html.classList.remove("intro-on");return}
let over=false;const rnd=(a,b)=>a+Math.random()*(b-a),vw=innerWidth,vh=innerHeight;
const M=Math.min(vh*.36,vw*.8,300),W=Math.min(vw*.7,420),H=W*170/691,gap=18,tot=M+H+gap+60,T0=(vh-tot)/2;
const mas=document.createElement("div");mas.className="i-mas";mas.innerHTML='<img src="assets/pegasus-play.webp" alt="">';
Object.assign(mas.style,{width:M+"px",height:M+"px",left:(vw-M)/2+"px",top:T0+"px",opacity:0});document.body.appendChild(mas);
Object.assign(logo.style,{width:W+"px",height:H+"px",left:(vw-W)/2+"px",top:T0+M+gap+"px",opacity:0});
tag.style.top=T0+M+gap+H+16+"px";glow.style.top=T0+M/2+"px";ring.style.top=T0+M/2+"px";
const bar=document.createElement("div");bar.className="i-bar";bar.innerHTML="<b></b>";bar.style.top=T0+tot-8+"px";document.body.appendChild(bar);
function spark(x,y,dx,dy,s,d){const e=document.createElement("i");e.className="i-sp";e.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s}px`;document.body.appendChild(e);e.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${dx}px,${dy}px) scale(0)`,opacity:0}],{duration:d,easing:"ease-out"}).onfinish=()=>e.remove()}
for(let i=0;i<10;i++){const s=document.createElement("div");s.className="i-streak";s.style.top=rnd(vh*.15,vh*.85)+"px";s.style.width=rnd(26,56)+"vw";intro.appendChild(s);s.animate([{transform:"translateX(-70vw)",opacity:0},{opacity:.9,offset:.25},{transform:"translateX(125vw)",opacity:0}],{duration:rnd(650,1100),delay:rnd(0,900),easing:"cubic-bezier(.4,0,.8,.6)"})}
/* 1) بيجاسوس يطير من تحت يمين لفوق ويحط في النص */
const t0=performance.now();(function trail(){if(over)return;const r=mas.getBoundingClientRect();if(performance.now()-t0<1500){for(let i=0;i<2;i++)spark(r.left+r.width*rnd(.1,.9),r.top+r.height*rnd(.3,.95),rnd(-60,60),rnd(30,120),rnd(3,7),rnd(500,900));requestAnimationFrame(trail)}})();
const fly=mas.animate([
{transform:`translate(${vw*.55}px,${vh*.7}px) rotate(18deg) scale(.3)`,opacity:0,filter:"blur(10px)"},
{transform:`translate(${vw*.2}px,${-vh*.1}px) rotate(-10deg) scale(.8)`,opacity:1,filter:"blur(2px)",offset:.45},
{transform:`translate(${-vw*.06}px,${vh*.03}px) rotate(5deg) scale(1.12)`,opacity:1,filter:"blur(0)",offset:.78},
{transform:"translate(0,0) rotate(0) scale(1)",opacity:1,filter:"blur(0)"}],{duration:1250,easing:"cubic-bezier(.22,.75,.3,1)",fill:"forwards"});
glow.animate([{opacity:0,transform:"scale(.5)"},{opacity:1,transform:"scale(1)"}],{duration:1400,delay:250,fill:"forwards",easing:"ease-out"});
mas.animate([{translate:"0 0"},{translate:"0 -10px"},{translate:"0 0"}],{duration:1600,delay:1250,iterations:3,easing:"ease-in-out"});
/* 2) اللوجو يظهر + شريط + شعار */
fly.finished.then(()=>{if(over)return;
ring.animate([{opacity:.9,transform:"scale(.4)"},{opacity:0,transform:"scale(3.4)"}],{duration:1200,easing:"ease-out"});
logo.animate([{opacity:0,transform:"translateY(30px) scale(.8)",filter:"blur(10px)"},{opacity:1,transform:"none",filter:"blur(0) drop-shadow(0 0 30px rgba(168,85,247,.8))"}],{duration:800,fill:"forwards",easing:"cubic-bezier(.2,.8,.2,1)"}).finished.then(()=>logo.querySelector(".shine").animate([{backgroundPosition:"150% 0"},{backgroundPosition:"-150% 0"}],{duration:900}));
tag.animate([{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],{duration:600,delay:350,fill:"forwards"});
bar.animate({opacity:[0,1]},{duration:300,fill:"forwards"});bar.firstChild.animate({width:["0%","100%"]},{duration:1100,delay:200,fill:"forwards",easing:"ease-in-out"});
setTimeout(dock,1500)});
/* 3) الدخول للهيدر */
function dock(){if(over)return;
tag.animate({opacity:[1,0]},{duration:250,fill:"forwards"});bar.animate({opacity:[1,0]},{duration:250,fill:"forwards"});
mas.animate([{transform:"none",opacity:1},{transform:`translateY(${-vh*.3}px) scale(1.5)`,opacity:0}],{duration:800,fill:"forwards",easing:"ease-in"});
const r=logo.getBoundingClientRect(),t=target.getBoundingClientRect(),dx=t.left+t.width/2-(r.left+r.width/2),dy=t.top+t.height/2-(r.top+r.height/2),s=t.width/r.width;
const a=logo.animate([{transform:"none"},{transform:`translate(${dx*.5}px,${dy*.5-50}px) scale(${(1+s)/2})`,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(${s})`}],{duration:800,easing:"cubic-bezier(.65,0,.25,1)",fill:"forwards"});
intro.animate({opacity:[1,0]},{duration:800,delay:260,fill:"forwards",easing:"ease-in"});a.finished.then(()=>land(true))}
function land(burst){if(over)return;over=true;
const t=target.getBoundingClientRect(),cx=t.left+t.width/2,cy=t.top+t.height/2;
html.classList.remove("intro-on");target.classList.add("land");
[intro,logo,skip,mas,bar].forEach(e=>e&&e.remove());document.querySelectorAll(".i-sp").forEach(e=>e.remove());
if(!burst)return;
const b=document.createElement("div");b.className="i-burst";b.style.cssText=`left:${cx-30}px;top:${cy-30}px;width:60px;height:60px`;document.body.appendChild(b);
b.animate([{transform:"scale(.3)",opacity:1},{transform:"scale(4.5)",opacity:0}],{duration:900,easing:"ease-out"}).onfinish=()=>b.remove();
for(let i=0;i<20;i++){const g=i/20*6.283,d=rnd(50,130);spark(cx,cy,Math.cos(g)*d,Math.sin(g)*d,rnd(3,7),rnd(600,1000))}}
skip.addEventListener("click",()=>land(false));
addEventListener("keydown",e=>{if(!over&&(e.key==="Escape"||e.key==="Enter"))land(false)});
setTimeout(()=>land(false),5200);
})();
