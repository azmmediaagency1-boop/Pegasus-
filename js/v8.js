/* v8: عجلة بيجاسوس + رفيق + حركات لعب */
(function(){
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- الحركات العامة ---------- */
$$(".why-grid article,.p,.sites a.sc,.mv>div,.portfolio-links article,.vals>div").forEach((e,i)=>{e.classList.add("rv","stg");e.style.setProperty("--d",i%4);if(i%3==1)e.classList.add("z");if(i%3==2)e.classList.add("f");io.observe(e)});
document.addEventListener("pointerdown",e=>{const b=e.target.closest(".btn");if(!b||rm)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),i=document.createElement("i");i.className="rip";i.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.appendChild(i);setTimeout(()=>i.remove(),650)});
let lastS=0;addEventListener("pointermove",e=>{if(rm||performance.now()-lastS<70)return;lastS=performance.now();const s=document.createElement("i");s.className="spk";s.textContent="✦";s.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--x:${rnd(-30,30)}px;--y:${rnd(14,48)}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),900)},{passive:true});
/* ---------- بيانات العجلة ---------- */
const PR=[
{l:"10%",s:"خصم",t:"خصم 10% على أول شهر لك مع بيجاسوس",w:24,c:"#6d28d9"},
{l:"حظ أوفر",s:"المرة القادمة",t:"",w:30,c:"#2e1065",lose:1},
{l:"15%",s:"خصم",t:"خصم 15% على أول شهر لك مع بيجاسوس",w:18,c:"#7c3aed"},
{l:"30%",s:"خصم",t:"خصم 30% على أول شهر لك مع بيجاسوس",w:8,c:"#a21caf"},
{l:"50%",s:"هوية + ملف",t:"هوية بصرية وملف تعريفي للشركة بخصم 50%",w:2,c:"#b45309",gold:1},
{l:"20%",s:"خصم",t:"خصم 20% على أول شهر لك مع بيجاسوس",w:14,c:"#5b21b6"}];
const N=PR.length,A=360/N,box=$("#wheelbox");if(!box)return;
const P=(a,r)=>[200+r*Math.sin(a*Math.PI/180),200-r*Math.cos(a*Math.PI/180)];
let g="";PR.forEach((p,i)=>{const a0=i*A,a1=a0+A,[x0,y0]=P(a0,196),[x1,y1]=P(a1,196),m=a0+A/2,[tx,ty]=P(m,128);
g+=`<path d="M200 200L${x0} ${y0}A196 196 0 0 1 ${x1} ${y1}Z" fill="${p.c}" stroke="#f0d9ff" stroke-opacity=".5" stroke-width="2"/><g transform="translate(${tx} ${ty}) rotate(${m})" fill="${p.gold?"#fff3c4":"#fff"}" text-anchor="middle" font-family="Alexandria,sans-serif"><text y="-4" font-size="${p.lose?25:36}" font-weight="800">${p.l}</text><text y="22" font-size="14" opacity=".85">${p.s}</text></g>`});
for(let i=0;i<N*2;i++){const[x,y]=P(i*A/2,190);g+=`<circle cx="${x}" cy="${y}" r="3.4" fill="#f0d9ff"/>`}
box.innerHTML=`<svg viewBox="0 0 400 400" aria-label="عجلة الحظ"><g class="rot" id="rot">${g}</g></svg><div class="hub"><img src="assets/pegasus-play.webp" alt="بيجاسوس"></div><svg class="ptr" id="ptr" viewBox="0 0 40 52"><path d="M20 50L4 14A18 18 0 1 1 36 14Z" fill="#fff3c4" stroke="#7c3aed" stroke-width="3"/><circle cx="20" cy="17" r="6" fill="#7c3aed"/></svg>`;
$("#chips").innerHTML=PR.map(p=>`<span>${p.lose?"حظ أوفر 🍀":p.gold?"هوية + ملف 50% 👑":"خصم "+p.l}</span>`).join("");
const rot=$("#rot"),ptr=$("#ptr"),btn=$("#spinbtn"),say=$("#say"),tk=$("#tick"),ch=$$("#chips span");
const day=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const K="pegasus_wheel_v1",ld=()=>{try{return JSON.parse(localStorage.getItem(K))}catch(e){return null}},sv=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
let busy=false,cur=0;const setR=a=>{cur=a;rot.style.transform=`rotate(${a}deg)`};
const idxAt=a=>Math.floor((((360-a)%360)+360)%360/A);
const say_=t=>{say.style.opacity=0;setTimeout(()=>{say.textContent=t;say.style.opacity=1},150)};
/* ---------- النتيجة ---------- */
function showRes(i,code,d){const p=PR[i];ch.forEach((c,j)=>c.classList.toggle("hit",j==i));tk.hidden=false;
if(p.lose){tk.className="tick lose";tk.innerHTML=`<b>حظ أوفر المرة القادمة 🍀</b><small>بيجاسوس بيقولك: كل لفّة بتقرّبك من الجايزة. ارجع بكرة وجرّب تاني، وممكن تكسب الخصم الأكبر!</small><a class="btn ghost" target="_blank" rel="noopener" href="${wa("هلا والله، لعبت مع بيجاسوس وما حالفني الحظ، أبغى أعرف عن عروضكم")}">كلمنا على واتساب</a>`;return}
const msg=`هلا والله 🦄\nلعبت مع بيجاسوس وكسبت:\n${p.t}\n\nكود الجائزة: ${code}\nالتاريخ: ${d}\n\n📸 مرفق سكرين شوت إثبات الفوز`;
tk.className="tick";tk.innerHTML=`<small>🎉 مبروك! جايزتك:</small><b>${p.t}</b><code>${code}</code><small>${d}<br>1) خد سكرين شوت للشاشة دي كإثبات 📸<br>2) اضغط الزر وارفق الصورة في الواتساب</small><a class="btn" id="claim" target="_blank" rel="noopener" href="${wa(msg)}">أرسل جايزتك على واتساب</a>`}
function lock(){const t=new Date();t.setHours(24,0,0,0);const s=Math.max(0,t-Date.now()),h=Math.floor(s/36e5),m=Math.floor(s%36e5/6e4);btn.disabled=true;btn.textContent=`لفّتك خلصت، ارجع بعد ${h} ساعة و ${m} دقيقة ⏳`}
/* ---------- الكونفيتي ---------- */
function confetti(){if(rm)return;const c=document.createElement("canvas");c.id="confetti";document.body.appendChild(c);const x=c.getContext("2d"),w=c.width=innerWidth,h=c.height=innerHeight,cl=["#a855f7","#f0d9ff","#fde68a","#fff","#7c3aed","#f472b6"],ps=Array.from({length:150},()=>({x:w/2+rnd(-60,60),y:h*.55,vx:rnd(-9,9),vy:rnd(-17,-5),s:rnd(5,11),r:rnd(0,6),vr:rnd(-.3,.3),c:cl[Math.random()*6|0]})),t0=performance.now();
(function f(t){const e=t-t0;x.clearRect(0,0,w,h);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.34;p.vx*=.992;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6);x.restore()});e<3600?requestAnimationFrame(f):c.remove()})(t0)}
/* ---------- اللفّة ---------- */
function spin(){if(busy)return;const old=ld();if(old&&old.d==day())return;busy=true;btn.disabled=true;tk.hidden=true;ch.forEach(c=>c.classList.remove("hit"));
let r=Math.random()*PR.reduce((a,p)=>a+p.w,0),i=0;for(;i<N;i++){r-=PR[i].w;if(r<=0)break}i=Math.min(i,N-1);
const sec=["بيجاسوس بيسخّن جناحاته... 🦄","استعد... العجلة بتلف! 🎡","قلبي بيدق... هتكون 50%؟! 👑","ثانية واحدة... بتبطّأ... 😱"];
const from=cur%360,target=from+360*6+((360-(i*A+A/2+rnd(-A*.36,A*.36)))-from%360+360)%360,dur=rm?600:6400;let k=0,last=idxAt(from);
say_("3... 2... 1... انطلق! 🚀");box.classList.add("go");const t0=performance.now()+(rm?0:900);
const si=setInterval(()=>say_(sec[Math.min(k++,3)]),1500);
(function f(now){if(now<t0)return requestAnimationFrame(f);const u=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-u,4.2);setR(from+(target-from)*e);const j=idxAt(cur);if(j!=last){last=j;ptr.classList.remove("tk");void ptr.offsetWidth;ptr.classList.add("tk")}
if(u<1)requestAnimationFrame(f);else{clearInterval(si);box.classList.remove("go");const d=new Date().toLocaleDateString("ar-EG"),code="PG-"+Math.random().toString(36).slice(2,6).toUpperCase()+"-"+String(new Date().getDate()).padStart(2,"0");
sv({d:day(),i,code,dt:d});busy=false;lock();
setTimeout(()=>{if(PR[i].lose){say_("ولا يهمك! حظ أوفر المرة القادمة 💜")}else{say_(["يا سلام! بيجاسوس طار بيك للسما! 🦄✨","كسبت! أنت محظوظ جدًا! 🔥","جايزة تستاهلها، أرسلها قبل ما تروح! 🎁"][Math.random()*3|0]);confetti()}showRes(i,code,d);tk.scrollIntoView({behavior:"smooth",block:"center"})},500)}})(performance.now())}
btn.addEventListener("click",spin);
const o=ld();if(o&&o.d==day()){setR(360*3+(360-(o.i*A+A/2)));lock();say_("لفّتك اليوم خلصت، ارجع بكرة لفرصة جديدة 💜");showRes(o.i,o.code,o.dt)}
else say_("اضغط وخلّي بيجاسوس يلفّ العجلة لك 🦄");
/* ---------- رفيق بيجاسوس ---------- */
const b=document.createElement("a");b.className="buddy";b.href="#play";b.setAttribute("aria-label","العب مع بيجاسوس");b.innerHTML='<span class="h"></span><img src="assets/pegasus-play.webp" alt="">';document.body.appendChild(b);
const bs=b.firstChild,tips=["العب معايا واكسب خصم! 🎡","لفّة مجانية كل يوم 🎁","تعالى نلعب! 🦄","ممكن تكسب 50%! 👑"];let ti=0;
setInterval(()=>{if(document.hidden)return;const p=$("#play").getBoundingClientRect();if(p.top<innerHeight*.6&&p.bottom>0){bs.classList.add("h");return}bs.textContent=tips[ti++%4];bs.classList.remove("h");setTimeout(()=>bs.classList.add("h"),3800)},7000);
setTimeout(()=>{bs.textContent=tips[0];bs.classList.remove("h");setTimeout(()=>bs.classList.add("h"),4000)},6500);
/* نجوم عايمة في القسم */
$("#play .fl").innerHTML=Array.from({length:12},(_,i)=>`<i style="left:${rnd(2,96)}%;top:${rnd(3,94)}%;font-size:${rnd(14,30)}px;--t:${rnd(6,12)}s">${["✦","🎁","⭐","💜","🎡","✨"][i%6]}</i>`).join("");
})();

