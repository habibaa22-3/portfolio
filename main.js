/* ===== EDIT ME ===== */
// Replace YOUR_FORM_ID with your real Formspree form ID (formspree.io)
const FEEDBACK_ENDPOINT = "https://formspree.io/f/mbgonvny";
const EMAIL = "anwarhabiba086@gmail.com";

// Add approved feedback manually: {name:"", rating:5, message:"", date:"2026-12-01"}
const APPROVED_FEEDBACK = [];

// Prices & packages: edit here, cards render automatically
const PACKAGES = [
  {name:"Starter", price:45, features:["Up to 15 screens in Figma","Simple initial Wireframes","Clean UI Design (colors & fonts)","Organized & dev-ready Figma file","1 revision round","Delivered in 7 days"]},
  {name:"Standard", price:75, badge:"MOST POPULAR", features:["Up to 25 screens + User Flow","Quick competitor analysis","Wireframes before coloring","UI with Mini Style Guide (colors, fonts & buttons)","Clickable prototype","Arabic RTL design","2 revision rounds","Delivered in 10–14 days"]},
  {name:"Premium", price:180, features:["Up to 40 screens (full mobile app)","Everything in Standard package","Complete Design System (icons, components & states)","Dark Mode (or extra Light Mode) on request","Professional Developer Handoff (specs & interactions)","3 revision rounds","Delivered in 3 weeks"]}
];
const ADDONS = ["Extra screen: $3","Bilingual version: +$10","Rush delivery: +30%"];

// Projects. Put images in assets/projects/<folder>/ and list them in `gallery`.
const PROJECTS = [
  {id:"tahaduo", title:"Tahaduo", full:"Tahaduo — AI-Powered Gifting & Rewards App", cat:"Mobile App · UI/UX", type:"Individual Concept Project — UI/UX Design", role:"Sole UI/UX Designer",
   cover:"assets/tttt.jpg", gallery:[], // e.g. ["assets/projects/tahaduo/01.jpg"]
   desc:"An AI-powered gifting and rewards application designed to simplify the gift discovery and purchasing experience through personalized recommendations and smart assistance.",
   contrib:["Independent UX Research","User Personas","User Journey","User Flows","Wireframing","UI Design","Design System","Interactive Prototyping"],
   features:["AI Gift Assistant","Personalized Gift Recommendations","Wishlist","Occasions & Reminders","Gift Wrapping","Personalized Gift Cards","Same-Day Delivery","Order Tracking","Rewards & Cashback","Daily Surprise Wheel"],
   links:[["Behance","https://www.behance.net/gallery/258599289/Tahaduo-AI-Powered-Gifting-Rewards-App"],["Figma Prototype","https://www.figma.com/design/C0LHGWatYGd7yu9IXEhz58/Tahaduo-Project--Copy-?node-id=8-2&t=Fl2sYUvEQb1QcwOr-1"]]},
  {id:"planit", direct:"https://www.behance.net/gallery/259184439/PLAN-IT-Event-Planning-App-UIUX-Case-Study", title:"Planit", full:"Planit — All-in-One Event Planning & Booking App", cat:"Mobile App · UX", type:"Team Project (5–6 members)", role:"UX Designer",
   cover:"assets/plant.png", gallery:[],
   desc:"A digital platform that simplifies personal event planning by bringing venue booking, decoration customization, and event organization into one experience.",
   contrib:["User Flow","Wireframing","Information Architecture","User Journey","User Personas"],
   note:"This was a team project. The contributions listed above are my own; other deliverables were completed by the rest of the team.",
   features:["Venue Booking","Decoration Customization","AI-Assisted Design","Cashback Wallet","Optional Event Staff"], future:["3D Preview (planned future feature, not yet implemented)"], links:[["Behance","https://www.behance.net/gallery/259184439/PLAN-IT-Event-Planning-App-UIUX-Case-Study"]]}
];

const NAV = ["Home","About","Experience","Education","Skills","Projects","Database","Services","Pricing","Design Process:process","Feedback","Contact"];
const SKILLS = {"UX Design":["User Research","User Personas","User Journey Mapping","Information Architecture","User Flows"],
  "UI Design":["Wireframing","UI Design","Visual Design","Interface Design","Mobile-First Design","Responsive Website Design","Prototyping"],
  "Tools":["Figma","Canva"], "Soft Skills":["Creative Thinking","Problem Solving","Teamwork","Time Management","Presentation & Storytelling","Fast Learning"],
  "Additional Academic Skills":["Statistics","Data Analysis"]};
const SERVICES = [["UI Design","Polished, consistent interfaces with a clear visual language.","M4 5h16v14H4zM4 10h16M9 10v9"],
  ["UX Research","Understanding users, needs, and pain points before designing.","M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5"],
  ["Wireframing","Structuring content and layout before any color is added.","M4 4h16v16H4zM4 9h16M10 9v11"],
  ["Prototyping","Clickable flows to test ideas and decisions early.","M5 3l14 9-6 2-3 6z"],
  ["User Flow & Journey Mapping","Mapping how people move through a product, step by step.","M4 6h5v4H4zM15 14h5v4h-5zM9 8h4a2 2 0 012 2v4"],
  ["Responsive Website Design","Layouts that adapt thoughtfully from phone to desktop.","M3 5h14v10H3zM17 9h4v10h-4zM8 19h4"]];
const STEPS = [["Research","Understanding users, their needs, and their problems."],["Define","Identifying the core problem and project goals."],["Ideate","Exploring creative solutions and possible directions."],["Wireframe","Organizing content and defining the user experience."],["Design","Creating the visual interface and design system."],["Prototype","Building interactive experiences and testing design decisions."]];

/* ===== Helpers ===== */
const $ = s => document.querySelector(s);
function h(tag, props, ...kids){const e=document.createElement(tag);Object.assign(e,props||{});kids.flat().forEach(k=>e.append(k));return e}

/* ===== Render sections ===== */
$("#links").append(...NAV.map(n=>{const [t,id]=n.split(":");return h("li",{},h("a",{href:"#"+(id||t.toLowerCase()),textContent:t}))}));
$("#skillGroups").append(...Object.entries(SKILLS).map(([g,l])=>h("div",{className:"rv"},h("h3",{textContent:g}),h("ul",{},l.map(s=>h("li",{textContent:s}))))));
$("#serviceList").append(...SERVICES.map(([t,d,p])=>{const w=h("div",{className:"svc rv"});w.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;w.append(h("h3",{textContent:t}),h("p",{textContent:d}));return w}));
$("#steps").append(...STEPS.map(([t,d],i)=>h("li",{className:"rv"},h("b",{textContent:"0"+(i+1)}),h("h3",{textContent:t}),h("p",{textContent:d}))));
$("#packages").append(...PACKAGES.map(p=>{
  const href=`mailto:${EMAIL}?subject=${encodeURIComponent("Inquiry: "+p.name+" Package")}&body=${encodeURIComponent(`Hi Habiba, I'm interested in the ${p.name} Package ($${p.price}). Here are my project details: `)}`;
  const a=h("a",{className:"btn"+(p.badge?" light":""),href,textContent:"Choose Plan"});
  return h("article",{className:"pkg rv"+(p.badge?" pop":"")},p.badge?h("span",{className:"badge",textContent:p.badge}):"",h("h3",{textContent:p.name}),
    h("div",{className:"price"},"$"+p.price," ",h("small",{textContent:"/ per project"})),h("ul",{},p.features.map(f=>h("li",{textContent:f}))),a)}));
$("#addons").append(...ADDONS.map(a=>h("span",{textContent:a})));

PROJECTS.forEach((p,i)=>{
  const cover=h("div",{className:"cover"},h("span",{textContent:"Add cover image to "+p.cover}));
  const img=h("img",{src:p.cover,alt:p.title+" project preview"});img.onerror=()=>img.remove();cover.append(img);
  const btn=h("button",{className:"btn",textContent:"View Case Study"});btn.onclick=()=>p.direct?window.open(p.direct,"_blank","noopener"):openCase(i);
  $("#projectList").append(h("article",{className:"proj rv "+(i%2?"b":"a")},cover,
    h("div",{className:"info"},h("div",{className:"num",textContent:"0"+(i+1)}),h("h3",{textContent:p.title}),h("p",{className:"meta",textContent:`${p.cat} · ${p.type} · Role: ${p.role}`}),h("p",{textContent:p.desc}),h("p",{},btn))));
});

/* ===== Case study ===== */
let cur=0;
function chips(l){return h("ul",{className:"chips"},l.map(x=>h("li",{textContent:x})))}
function openCase(i){
  cur=i;const p=PROJECTS[i],c=$("#case");c.replaceChildren();
  const back=h("button",{className:"btn ghost",textContent:"← Back to Projects"});back.onclick=closeCase;
  c.append(back,h("p",{className:"label",textContent:p.cat}),h("h2",{textContent:p.full}),h("p",{textContent:p.type+" · Role: "+p.role}),
    h("h3",{textContent:"Project Overview"}),h("p",{textContent:p.desc}),
    h("h3",{textContent:"My Role & Contributions"}),chips(p.contrib));
  if(p.note)c.append(h("p",{className:"small",textContent:p.note}));
  c.append(h("h3",{textContent:"Key Features"}),chips(p.features));
  if(p.future)c.append(h("h3",{textContent:"Planned"}),chips(p.future));
  if(p.gallery.length){const g=h("div",{className:"gallery"});p.gallery.forEach((s,k)=>{const im=h("img",{src:s,alt:`${p.title} screen ${k+1}`,loading:"lazy"});im.onclick=()=>openLb(k);g.append(im)});c.append(h("h3",{textContent:"Screens"}),g)}
  if(p.links.length)c.append(h("h3",{textContent:"Links"}),h("div",{className:"cta"},p.links.map(([t,u])=>h("a",{className:"btn",href:u,target:"_blank",rel:"noopener noreferrer",textContent:t}))));
  const pr=h("button",{className:"btn ghost",textContent:"← Previous"}),nx=h("button",{className:"btn ghost",textContent:"Next →"});
  pr.onclick=()=>openCase((cur+PROJECTS.length-1)%PROJECTS.length);nx.onclick=()=>openCase((cur+1)%PROJECTS.length);
  c.append(h("div",{className:"cnav"},pr,back.cloneNode(true),nx));c.lastChild.children[1].onclick=closeCase;
  c.hidden=false;document.body.style.overflow="hidden";c.scrollTop=0;requestAnimationFrame(()=>c.classList.add("show"));
}
function closeCase(){const c=$("#case");c.classList.remove("show");document.body.style.overflow="";setTimeout(()=>c.hidden=true,400)}

/* ===== Lightbox ===== */
let li=0;const lb=$("#lb"),lbImg=lb.querySelector("img");
function openLb(i){li=i;showLb();lb.hidden=false}
function showLb(){const g=PROJECTS[cur].gallery;li=(li+g.length)%g.length;lbImg.src=g[li];lbImg.alt=`${PROJECTS[cur].title} screen ${li+1}`}
$("#lbX").onclick=()=>lb.hidden=true;$("#lbP").onclick=()=>{li--;showLb()};$("#lbN").onclick=()=>{li++;showLb()};
let sx=0;lb.addEventListener("touchstart",e=>sx=e.touches[0].clientX);
lb.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50){li+=d<0?1:-1;showLb()}});
document.addEventListener("keydown",e=>{
  if(!lb.hidden){if(e.key==="Escape")lb.hidden=true;if(e.key==="ArrowRight"){li++;showLb()}if(e.key==="ArrowLeft"){li--;showLb()}}
  else if(e.key==="Escape"&&!$("#case").hidden)closeCase();
});

/* ===== Nav ===== */
const burger=$("#burger"),links=$("#links");
burger.onclick=()=>{const o=links.classList.toggle("open");burger.setAttribute("aria-expanded",o)};
links.addEventListener("click",e=>{if(e.target.tagName==="A"){links.classList.remove("open");burger.setAttribute("aria-expanded",false)}});
addEventListener("scroll",()=>$("#nav").classList.toggle("scrolled",scrollY>30),{passive:true});
const navA=[...links.querySelectorAll("a")];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navA.forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section").forEach(s=>spy.observe(s));
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv,.sec .big,.sec .sub").forEach(el=>{el.classList.add("rv");rv.observe(el)});

/* ===== Feedback ===== */
// Stars: empty until chosen, filled up to the selected one (overrides old star colors)
document.head.append(h("style",{textContent:"#stars button{color:transparent;-webkit-text-stroke:1.5px #632B3A;background:none;border:0;font-size:2.2rem;line-height:1;padding:4px 6px;cursor:pointer}#stars button.on{color:#632B3A}"}));
let rating=0;const stars=$("#stars");
for(let i=1;i<=5;i++){const b=h("button",{type:"button",textContent:"★"});b.setAttribute("role","radio");b.setAttribute("aria-checked","false");b.setAttribute("aria-label",i+" star"+(i>1?"s":""));
  b.onclick=()=>{rating=i;paint()};b.onmouseenter=()=>paint(i);b.onmouseleave=()=>paint();stars.append(b)}
function paint(n){const v=n||rating;[...stars.children].forEach((b,i)=>{b.classList.toggle("on",i<v);b.setAttribute("aria-checked",i+1===rating)})}
stars.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowUp"){rating=Math.min(5,rating+1);paint();stars.children[rating-1].focus()}if(e.key==="ArrowLeft"||e.key==="ArrowDown"){rating=Math.max(1,rating-1);paint();stars.children[rating-1].focus()}});
const f=$("#fbForm"),st=$("#fbStatus");
f.message.addEventListener("input",()=>$("#count").textContent=f.message.value.length);
const err=(el,m)=>{const s=el.closest("label,fieldset").querySelector(".err");s.textContent=m;return !m};
f.addEventListener("submit",async e=>{
  e.preventDefault();st.textContent="";
  const ok=[err(f.name,f.name.value.trim()?"":"Please tell me your name."),
    err(f.email,!f.email.value||/^\S+@\S+\.\S+$/.test(f.email.value)?"":"That email doesn't look right."),
    err(stars,rating?"":"Please choose a rating."),
    err(f.message,f.message.value.trim()?"":"Please write a short message.")].every(Boolean);
  if(!ok||f._gotcha.value)return;
  // Form not connected yet: open the visitor's email app with the feedback filled in
  if(FEEDBACK_ENDPOINT.includes("YOUR_FORM_ID")){
    const body=`Rating: ${rating}/5\nName: ${f.name.value.trim()}${f.email.value?"\nEmail: "+f.email.value:""}\n\n${f.message.value.trim()}`;
    location.href=`mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio feedback — "+rating+"/5")}&body=${encodeURIComponent(body)}`;
    st.textContent="Your email app should open with the feedback ready to send.";
    return;
  }
  const btn=f.querySelector("button[type=submit]");btn.disabled=true;btn.textContent="Sending…";
  try{
    const r=await fetch(FEEDBACK_ENDPOINT,{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({name:f.name.value.trim(),email:f.email.value,rating,message:f.message.value.trim()})});
    if(!r.ok)throw 0;st.textContent="Thank you! Your feedback was sent.";f.reset();rating=0;paint();$("#count").textContent=0;
  }catch{st.textContent="Sorry, something went wrong and your feedback wasn't sent. Please try again later."}
  btn.disabled=false;btn.textContent="Send Feedback";
});
if(APPROVED_FEEDBACK.length){$("#noFb").hidden=true;$("#fbList").append(...APPROVED_FEEDBACK.map(q=>h("blockquote",{},h("p",{textContent:"“"+q.message+"”"}),h("footer",{style:"background:none;color:inherit;padding:.5rem 0;text-align:left",textContent:`${"★".repeat(q.rating)}${"☆".repeat(5-q.rating)} — ${q.name}${q.date?", "+q.date:""}`}))))}

/* ===== Intro (auto-hides, click to skip) ===== */
const intro=$("#intro"),hide=()=>intro.classList.add("done");
intro.onclick=hide;setTimeout(hide,1500);
