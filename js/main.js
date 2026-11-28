(function(){
const D=window.PORTFOLIO,$=s=>document.querySelector(s);
const e=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const link=(u,t)=>u?`<a href="${e(u)}" target="_blank" rel="noopener">${e(t)}</a>`:"";
const C=D.contact;
document.title=`${D.name} | ${D.title}`;
$("#heroText").textContent=D.hero;
const av=$(".avatar");
if(D.photo){
  const im=new Image();
  im.onload=()=>{av.innerHTML="";av.appendChild(im);av.classList.add("photo");av.removeAttribute("aria-hidden");};
  im.alt="Portrait of "+D.name;
  im.src=D.photo;
}
$("#social").innerHTML=link(C.github,"GitHub")+link(C.linkedin,"LinkedIn");
$("#resumeBtn").href=C.resume;$("#resumeBtn").setAttribute("download","");
$("#aboutBox").innerHTML=D.about.map(p=>`<p class="lead">${e(p)}</p>`).join("");
$("#skillsBox").innerHTML=D.skills.map(g=>`<div class="card"><h3>${e(g.group)}</h3>${g.items.map(i=>`<span class="tag ${i[1]=="Proficient"?"pro":""}">${e(i[0])}${i[1]=="Proficient"?"":" (learning)"}</span>`).join("")}</div>`).join("");
$("#expBox").innerHTML=D.experience.map(x=>`<li><h3>${e(x.role)}, ${e(x.org)}</h3><p class="muted">${e(x.dates)}</p><p>${e(x.text)}</p></li>`).join("");
$("#expBox").insertAdjacentHTML("beforeend",`<li><p>Want more details? ${link(C.linkedin,"Visit my LinkedIn profile")}.</p></li>`);
const ed=D.education;$("#eduBox").innerHTML=`<div class="card"><h3>${e(ed.school)}</h3><p>${e(ed.degree)} · ${e(ed.years)}<br>${e(ed.place)}</p></div>`;
$("#certBox").innerHTML=D.certifications.map(c=>`<div class="card"><h3>${e(c.name)}</h3><p class="muted">${e(c.issuer)}</p>${link(c.link,"View certificate")}</div>`).join("");
$("#contactText").textContent=D.contactText;
const sub=encodeURIComponent("Portfolio enquiry");
$("#contactBox").innerHTML=`<a class="btn" href="mailto:${e(C.email)}?subject=${sub}">Email me</a><a class="btn ghost" target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&amp;to=${encodeURIComponent(C.email)}&amp;su=${sub}">Open in Gmail</a>${link(C.linkedin,"LinkedIn")}${link(C.github,"GitHub")}<span class="muted">${e(C.email)} · ${e(D.location)}</span>`;
$("#footText").textContent=`© ${new Date().getFullYear()} ${D.name} · ${D.title}`;
const cats=["All",...new Set(D.projects.flatMap(p=>p.categories))];
let cur="All";
function drawProjects(){
  $("#filters").innerHTML=cats.map(c=>`<button class="btn ghost fbtn" aria-pressed="${c==cur}" data-c="${e(c)}">${e(c)}</button>`).join("");
  $("#projectsBox").innerHTML=D.projects.filter(p=>cur=="All"||p.categories.includes(cur)).map(p=>`<article class="card">
    ${p.image?`<img src="${e(p.image)}" alt="Preview of ${e(p.title)}" onerror="this.outerHTML='<div class=ph>Preview coming soon</div>'">`:`<div class="ph">Preview coming soon</div>`}
    <span class="chip">${e(p.status)}</span><h3>${e(p.title)}</h3>
    <p><b>Problem:</b> ${e(p.problem)}</p><p><b>Goal:</b> ${e(p.objective)}</p>
    <ul>${p.tasks.map(t=>`<li>${e(t)}</li>`).join("")}</ul>
    <p><b>Outcome:</b> ${e(p.outcome)}</p>
    <div>${p.tools.map(t=>`<span class="tag">${e(t)}</span>`).join("")}</div>
    <div class="row"><button class="btn" data-id="${e(p.id)}">View Case Study</button>${link(p.github,"Code")}${link(p.demo,"Live demo")}</div></article>`).join("");
}
drawProjects();
$("#filters").addEventListener("click",ev=>{const b=ev.target.closest("[data-c]");if(b){cur=b.dataset.c;drawProjects();prepareReveals();}});
const LABELS=[["dataset","Dataset and sources"],["quality","Data quality issues"],["workflow","Tools and workflow"],["implementation","Technical implementation"],["methods","Analytical methods"],["kpis","KPIs and definitions"],["findings","Important findings"],["recommendations","Business recommendations"],["limitations","Limitations"],["learned","What I learned"]];
$("#projectsBox").addEventListener("click",ev=>{
  const b=ev.target.closest("[data-id]");if(!b)return;
  const p=D.projects.find(x=>x.id==b.dataset.id),c=p.case||{};
  $("#csBody").innerHTML=`<h3 id="csTitle">${e(p.title)}</h3><span class="chip">${e(p.status)}</span><h4>Business problem</h4><p>${e(p.problem)}</p><h4>Objectives</h4><p>${e(p.objective)}</p>`+
   LABELS.map(l=>`<h4>${l[1]}</h4><p class="muted">${e(c[l[0]]||"To be added.")}</p>`).join("")+
   `<h4>Links</h4><div class="row">${link(p.github,"Code")||'<span class="muted">Code link not added yet.</span>'}${link(p.demo,"Live demo")}</div>`;
  $("#cs").showModal();
});
$("#csClose").onclick=()=>$("#cs").close();
$("#cs").addEventListener("click",ev=>{if(ev.target.id=="cs")ev.target.close();});
$("#cs").addEventListener("keydown",ev=>{if(ev.key=="Escape"){ev.preventDefault();$("#cs").close();}});
const nav=$("#nav"),mb=$("#menuBtn");
const closeMenu=()=>{nav.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.setAttribute("aria-label","Open menu");};
mb.onclick=()=>{const o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu");};
nav.addEventListener("click",()=>closeMenu());
document.addEventListener("keydown",ev=>{if(ev.key=="Escape"&&nav.classList.contains("open"))closeMenu();});
let t="dark";try{t=localStorage.getItem("theme")||"dark";}catch(x){}
const themeBtn=$("#themeBtn");
const setT=v=>{document.documentElement.dataset.theme=v;themeBtn.setAttribute("aria-label",v=="dark"?"Switch to light theme":"Switch to dark theme");};setT(t);
themeBtn.onclick=()=>{t=t=="dark"?"light":"dark";setT(t);try{localStorage.setItem("theme",t);}catch(x){}};

const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const progress=$(".scroll-progress span"),backTop=$(".back-top");
let scrollQueued=false;
function updateScroll(){
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const amount=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
  progress.style.transform=`scaleX(${amount})`;
  backTop.classList.toggle("visible",window.scrollY>520);
  scrollQueued=false;
}
window.addEventListener("scroll",()=>{if(!scrollQueued){scrollQueued=true;window.requestAnimationFrame(updateScroll);}},{passive:true});
window.addEventListener("resize",updateScroll);
backTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:reducedMotion?"auto":"smooth"}));
updateScroll();

const sections=Array.from(document.querySelectorAll("main section[id]"));
if("IntersectionObserver" in window){
  const activeObserver=new IntersectionObserver(entries=>{
    const active=entries.filter(x=>x.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];
    if(!active)return;
    nav.querySelectorAll("a[href^='#']").forEach(a=>{
      const selected=a.getAttribute("href")==="#"+active.target.id;
      a.classList.toggle("active",selected);
      if(selected)a.setAttribute("aria-current","location");
      else a.removeAttribute("aria-current");
    });
  },{rootMargin:"-28% 0px -62% 0px",threshold:0});
  sections.forEach(section=>activeObserver.observe(section));
}

let revealObserver=null;
function prepareReveals(){
  const targets=document.querySelectorAll("main section > h2,#aboutBox > p,.grid .card,#expBox > li,#eduBox > .card,#contactBox > *");
  targets.forEach(el=>{
    if(el.classList.contains("reveal"))return;
    el.classList.add("reveal");
    const grid=el.closest(".grid");
    if(grid){
      const index=Array.prototype.indexOf.call(grid.children,el);
      el.style.setProperty("--reveal-delay",`${Math.min(index*65,325)}ms`);
    }
    if(revealObserver)revealObserver.observe(el);
    else el.classList.add("is-visible");
  });
}
document.documentElement.classList.add("js");
if(!reducedMotion&&"IntersectionObserver" in window){
  revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}
    });
  },{threshold:.12,rootMargin:"0px 0px -32px 0px"});
}
prepareReveals();
})();
