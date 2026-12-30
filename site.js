const $=(s,r=document)=>r.querySelector(s),by=id=>MEN.find(m=>m.id===id),B=document.body;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let dark=false;

// the cast, in three bills
$(".bills").innerHTML=Object.keys(SIDES).map(k=>{const L=MEN.filter(m=>m.side===k);return `<div class="bill"><h3>${SIDES[k][0]}</h3><p>${SIDES[k][1]}</p><div class="row n${L.length}">${L.map(m=>`<a class="man" href="#${m.id}" style="--c:${m.color}"><span class="pic"><img src="img/men/${m.id}.jpg" alt="" width="800" height="1200" loading="lazy"></span><b>${m.name}</b><i>${m.title}</i><span class="off ink">${m.truth}</span></a>`).join("")}</div></div>`}).join("");
document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)location.hash=b.dataset.man;if(e.target.closest("[data-switch]"))flip()});

// the switch
const lamp=$("#lamp");
function label(){lamp.setAttribute("aria-pressed",dark);lamp.querySelector("span").textContent=dark?"Lights on":"Lights out (spoilers)"}
function flip(){const t=$("#thirteen"),r=t.getBoundingClientRect(),there=r.top<innerHeight*.6&&r.bottom>innerHeight*.3,anchor=[...document.querySelectorAll(".sec,.hero")].find(s=>s.getBoundingClientRect().bottom>innerHeight*.35),y=anchor?anchor.getBoundingClientRect().top:0;
 dark=!dark;B.classList.toggle("dark",dark);label();
 if(there)t.scrollIntoView({behavior:"instant",block:"start"});else if(anchor)scrollBy({top:anchor.getBoundingClientRect().top-y,behavior:"instant"});
 if(!still){B.classList.remove("flick");void B.offsetWidth;B.classList.add("flick");setTimeout(()=>B.classList.remove("flick"),520)}draw&&draw(performance.now(),true)}
label();

// twelve years of rain, and two searchlights, over the painting
let draw;(()=>{const c=$("#city"),x=c.getContext("2d");let w,h,on=true;
 const P=Array.from({length:110},()=>[Math.random(),Math.random(),.5+Math.random()]);
 function size(){const d=Math.min(2,devicePixelRatio||1);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)}
 size();addEventListener("resize",()=>{if(c.clientWidth!==w||Math.abs(c.clientHeight-h)>120){size();still&&draw(0,true)}});
 draw=(t,once)=>{if(!on&&!once)return;x.clearRect(0,0,w,h);
  if(!dark)for(const[p,o,col]of[[.18,0,"150,170,255"],[.82,2.4,"255,150,205"]]){const a=-1.57+Math.sin(t*.00022+o)*.42,X=w*p;x.beginPath();x.moveTo(X,h);x.lineTo(X+Math.cos(a-.07)*h*1.5,h+Math.sin(a-.07)*h*1.5);x.lineTo(X+Math.cos(a+.07)*h*1.5,h+Math.sin(a+.07)*h*1.5);x.fillStyle=`rgba(${col},.07)`;x.fill()}
  x.strokeStyle=dark?"rgba(150,150,190,.22)":"rgba(215,220,255,.4)";x.lineWidth=1;x.beginPath();for(const[a,b,v]of P){const Y=((b+t*.00075*v)%1.1-.05)*h,X=((a-t*.00009*v)%1+1)%1*w;x.moveTo(X,Y);x.lineTo(X-3*v,Y+20*v)}x.stroke();
  if(!still&&!once)requestAnimationFrame(draw)};
 new IntersectionObserver(e=>{const was=on;on=e[0].isIntersecting;if(on&&!was&&!still)requestAnimationFrame(draw)}).observe(c);still?draw(0,true):requestAnimationFrame(draw)})();

const ties=m=>`<ul class="ties">${Object.entries(m.ties).map(([k,v])=>`<li><button data-man="${k}">${by(k).name}</button><br>${v}</li>`).join("")}</ul>`;
const dlg=$("#prof");let home=0;
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const link=(window.BOT_LINKS||{})[m.id],pg=PAGES.find(p=>p[0]===m.id),pl=PLACES.find(p=>p.id===m.id),g=m.girl;dlg.style.setProperty("--c",m.color);
 dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="show"><video src="img/banners/${m.id}.mp4" poster="img/banners/${m.id}.jpg" muted loop playsinline ${still?"controls":"autoplay"}></video></div>
 <div class="prof"><span class="pic"><img src="img/men/${m.id}.jpg" alt="${m.full}" width="800" height="1200"></span><div class="info">
 <h2 id="pname" tabindex="-1" autofocus>${m.full}</h2><p class="sub">${m.alias===m.title?"":m.alias+". "}${m.title}. ${m.age}.</p><p class="hook">${m.hook}</p><p>${m.about}</p>
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.name}</a>`:""}
 <p class="said">"${m.quote}"</p>
 ${dark?`<div class="leak"><b>${pg[1]}</b>${pg[2]}</div>`:""}

 <h3>His pet</h3><p>${m.pet.replace(/[.]?$/,m.pet.endsWith('"')?"":".")}</p>
 <h3>Where to find him</h3><p>${pl.name}. ${pl.text}</p>
 <h3>Ten nights with ${m.name}</h3><ol class="prog">${PROGRAM[m.id].map(p=>`<li><div><b>${p[0]}</b><span>${p[1][0].toUpperCase()+p[1].slice(1)}</span></div></li>`).join("")}</ol>
 <h3>Who he knows</h3>${ties(m)}
 <button class="copy">Copy the link to this page</button></div></div>`;
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;document.title=m.full+" | No Heroes After Dark"}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{dlg.innerHTML="";document.title="No Heroes After Dark";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();

const mb=$(".mood"),io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:"80px"});
function mood(k){mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));io.disconnect();$(".say").textContent=MOODS[k][1];
 $(".picks").innerHTML=MOODS[k][2].map(by).map(m=>`<button class="pick" data-man="${m.id}" aria-label="${m.name}, ${m.title}"><video src="img/banners/${m.id}.mp4" poster="img/banners/${m.id}.jpg" muted loop playsinline preload="none"></video><span>${m.hook}</span></button>`).join("");
 if(!still)document.querySelectorAll(".picks video").forEach(v=>{v.muted=true;io.observe(v)})}
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("funny");

const NS="http://www.w3.org/2000/svg",ms=$("#mapsvg");
const press=(g,f)=>{g.setAttribute("role","button");g.setAttribute("tabindex","0");g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})};
{let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647;let o="";for(const[a,b,t]of[[52,102,176],[118,152,214],[174,226,138],[244,282,160],[304,340,204]])for(let X=a;X<b-3;X+=9)for(let Y=t;Y<336;Y+=13)if(R()<.42)o+=`<rect x="${X}" y="${Y}" width="4" height="6" opacity="${(.35+R()*.5).toFixed(2)}"/>`;$("#lit").innerHTML=o}
function place(p){ms.querySelectorAll(".pin").forEach(g=>g.setAttribute("aria-pressed",g.dataset.id===p.id));const m=by(p.id),b=$(".place");b.style.setProperty("--c",m.color);b.innerHTML=`<h3>${p.name}</h3><p>${p.text}</p><button class="meet" data-man="${m.id}">Meet ${m.name}</button>`}
for(const p of PLACES){const g=document.createElementNS(NS,"g");g.setAttribute("class","pin");g.dataset.id=p.id;g.setAttribute("aria-label",p.name);g.setAttribute("transform",`translate(${p.x} ${p.y})`);g.style.setProperty("--c",by(p.id).color);g.innerHTML='<circle r="22" fill="transparent"/><circle class="h" r="15"/><path class="w" d="M-6 8V-3a6 6 0 0112 0V8z"/>';press(g,()=>place(p));ms.append(g)}
place(PLACES[0]);

// the switchboard
const ws=$("#websvg"),pos={},seen=new Set;ws.innerHTML='<defs><clipPath id="disc"><circle r="60"/></clipPath></defs><g id="cords"></g>';
MEN.forEach((m,i)=>pos[m.id]=[110+(i%3)*210,92+Math.floor(i/3)*198]);
for(const m of MEN)for(const k in m.ties){const key=[m.id,k].sort().join();if(seen.has(key))continue;seen.add(key);const l=document.createElementNS(NS,"path"),[x,y]=pos[m.id],[u,v]=pos[k];l.setAttribute("d",`M${x} ${y}Q${(x+u)/2+(x===u?70:0)} ${Math.max(y,v)+(y===v?110:40)} ${u} ${v}`);l.setAttribute("class","cord");l.dataset.k=key;$("#cords").append(l)}
const linked=(a,b)=>seen.has([a,b].sort().join());
for(const m of MEN){const g=document.createElementNS(NS,"g"),[x,y]=pos[m.id];g.setAttribute("class","node");g.dataset.id=m.id;g.setAttribute("aria-label",m.name);g.setAttribute("transform",`translate(${x} ${y})`);g.innerHTML=`<circle r="64" fill="#1c0f14"/><image href="img/faces/${m.id}.jpg" x="-60" y="-60" width="120" height="120" clip-path="url(#disc)"/><circle class="r" r="60"/><text y="94">${m.name}</text>`;press(g,()=>web(m));ws.append(g)}
function web(m){ws.style.setProperty("--c",m.color);const cs=[...ws.querySelectorAll(".cord")];cs.forEach(l=>{const o=l.dataset.k.split(",").includes(m.id);l.classList.toggle("on2",o);if(o)l.parentNode.append(l)});
 ws.querySelectorAll(".node").forEach(g=>{g.classList.toggle("me",g.dataset.id===m.id);g.classList.toggle("dim",g.dataset.id!==m.id&&!linked(m.id,g.dataset.id))});
 const back=MEN.filter(o=>o.ties[m.id]&&!m.ties[o.id]),t=$(".webtext");t.style.setProperty("--c",m.color);
 t.innerHTML=`<h3>${m.name}</h3>${ties(m)}${back.length?`<p class="also">Also on the line: ${back.map(o=>`<button data-man="${o.id}">${o.name}</button>`).join(", ")}.</p>`:""}`}
web(MEN[0]);

$(".pages").innerHTML=PAGES.map(p=>`<button class="page" aria-expanded="false"><small>${by(p[0]).full}</small><strong>${p[1]}</strong><p>${p[2]}</p><em>Turn it over</em></button>`).join("");
$(".pages").addEventListener("click",e=>{const b=e.target.closest(".page");b&&b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")});
