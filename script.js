"use strict";
const cases={
  club:{title:"HEC Healthcare Club platform",lead:"Building a useful starting point for MBA students exploring healthcare.",sections:[["The challenge","Healthcare is a broad industry, and information about pathways, resources, events and opportunities can be fragmented. As Healthcare Club President, I wanted to make it easier for members to find the information they need."],["What I built","A web platform bringing learning resources, club events, curated career opportunities and career exploration into one place. I designed the experience and implemented the platform, including AI-enabled workflows to help discover and prepare content for review."],["Design decisions","I prioritized a simple public experience, a clear publishing workflow for council members, and human control over AI-generated content. The intent is to support informed exploration rather than replace individual career judgment."],["What’s next","Continue refining content based on member needs, maintain quality as the platform grows, and build more opportunities for members to connect with industry professionals."]],link:"https://hec-healthcare-club.vercel.app/",linkText:"Visit the live platform ↗"},
  compass:{title:"Compass — Personal AI Chief of Staff",lead:"A personal tool for translating goals into action and staying organized during a busy MBA.",sections:[["The challenge","Balancing coursework, recruiting, professional networking and club leadership means context lives across calendars, notes and separate task lists. I wanted to reduce the friction of managing them."],["What I built","A personal workspace with an interconnected backend that supports goal decomposition, task tracking, calendar-based planning, professional relationship notes, career discovery and application tracking."],["Design decisions","I use AI where it helps interpret unstructured input and surface useful suggestions, while retaining manual control over decisions, edits and approvals. The interface emphasizes a daily plan rather than an overwhelming collection of features."],["Privacy","Compass is a private personal tool. This portfolio's interactive preview uses fictional sample data and does not connect to my accounts or live calendar."]]},
  eye:{title:"Artificial Eye",lead:"Exploring computer vision as assistive technology while studying computer science at DTU.",sections:[["The challenge","Investigating how emerging computer vision capabilities might help people with visual impairments interpret their surroundings."],["What I contributed","Co-authored a peer-reviewed research paper on a visual aid for people with visual impairments. The project combined technical learning with a human-centered use case."],["What I took from it","A powerful technical idea is only useful when it addresses a real need. This experience helped shape my interest in technology applications across healthcare."]],link:"https://github.com/dhananjay1710/Artificial-Eye-for-the-Visually-Impaired",linkText:"View GitHub repository ↗"},
  yoga:{title:"Yoga & fitness with computer vision",lead:"Applying machine learning to remote physical activity and learning.",sections:[["The challenge","During the COVID-19 pandemic, access to in-person guidance for activities like yoga was limited."],["What I contributed","Co-authored a research paper exploring computer vision and pose estimation as a way to support remote yoga instruction. My interest in sports and health motivated the work."],["What I took from it","The project reinforced my interest in applying technology to practical health and wellness problems, and in making tools approachable for nontechnical users."]],link:"https://github.com/dhananjay1710/Yogaguru",linkText:"View GitHub repository ↗"}
};
const demoData={
 plan:{label:"Daily plan",heading:"A focused day.",badge:"3 priorities",rows:[["Review project goals","Focus block · 09:00","45m"],["Prepare for a meeting","Calendar · 11:30","30m"],["Follow up on applications","Career · 15:00","25m"]]},
 career:{label:"Career hub",heading:"From interest to action.",badge:"3 opportunities",rows:[["Healthcare strategy internship","Researching company","Explore"],["Commercial strategy role","Application in progress","Draft"],["Digital health opportunity","Follow-up scheduled","Next"]]},
 network:{label:"Network hub",heading:"Keep in touch.",badge:"3 connections",rows:[["Healthcare mentor","Last conversation: notes saved","Review"],["MBA alum","Follow-up this week","Reach out"],["Industry contact","Questions prepared","Plan"]]}
};
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".site-nav");
function closeMenu(){menu.setAttribute("aria-expanded","false");nav.classList.remove("open");menu.querySelector("span").textContent="+"}
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";if(open)closeMenu();else{menu.setAttribute("aria-expanded","true");nav.classList.add("open");menu.querySelector("span").textContent="−"}});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",ev=>{if(ev.key==="Escape")closeMenu()});
// Career chapter tabs: use one panel at a time after the page initializes.
const journey=document.querySelector(".journey");
const chapterTabs=[...document.querySelectorAll(".journey-nav [data-chapter]")];
const chapterPanels=[...document.querySelectorAll(".journey-panel")];
const chapterPrev=document.getElementById("journey-prev"),chapterNext=document.getElementById("journey-next");
let chapterIndex=3;
function selectChapter(index,focus=false){
  if(index<0||index>=chapterTabs.length)return;
  chapterIndex=index;
  journey.style.setProperty("--progress",String(index/(chapterTabs.length-1)*100)+"%");
  chapterTabs.forEach((tab,i)=>{
    const selected=i===index;
    tab.setAttribute("aria-selected",String(selected));
    tab.tabIndex=selected?0:-1;
    tab.classList.toggle("is-past",i<index);
  });
  chapterPanels.forEach(panel=>{panel.hidden=Number(panel.dataset.chapter)!==index});
  chapterPrev.disabled=index===0;
  chapterNext.disabled=index===chapterTabs.length-1;
  if(focus)chapterTabs[index].focus();
}
journey.querySelector(".journey-nav").hidden=false;
journey.querySelector(".journey-footer").hidden=false;
journey.classList.add("is-ready");
selectChapter(chapterIndex);
chapterTabs.forEach((tab,i)=>{
  tab.addEventListener("click",()=>selectChapter(i));
  tab.addEventListener("keydown",event=>{
    let next;
    if(event.key==="ArrowRight")next=(i+1)%chapterTabs.length;
    if(event.key==="ArrowLeft")next=(i-1+chapterTabs.length)%chapterTabs.length;
    if(event.key==="Home")next=0;
    if(event.key==="End")next=chapterTabs.length-1;
    if(next!==undefined){event.preventDefault();selectChapter(next,true)}
  });
});
chapterPrev.addEventListener("click",()=>selectChapter(chapterIndex-1));
chapterNext.addEventListener("click",()=>selectChapter(chapterIndex+1));

// Native scroll-snap carousel with gesture, direct selection, and previous/next controls.
const track=document.getElementById("project-grid"),slides=[...track.querySelectorAll(".project")];
const selectors=[...document.querySelectorAll(".project-selector")];
const projectPrev=document.getElementById("project-prev"),projectNext=document.getElementById("project-next");
const carouselStatus=document.getElementById("carousel-status");
let currentSlide=0,scrollFrame=0;
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
function updateProjectIndex(index){
  if(index<0||index>=slides.length)return;
  currentSlide=index;
  selectors.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
  projectPrev.disabled=index===0;projectNext.disabled=index===slides.length-1;
  const status=(index+1)+" / "+slides.length;
  if(carouselStatus.textContent!==status)carouselStatus.textContent=status;
}
function slideOffset(slide){return slide.getBoundingClientRect().left-track.getBoundingClientRect().left+track.scrollLeft}
function showProject(index){
  if(index<0||index>=slides.length)return;
  updateProjectIndex(index);
  track.scrollTo({left:slideOffset(slides[index]),behavior:reduceMotion.matches?"auto":"smooth"});
}
track.classList.add("is-carousel");
document.querySelector(".carousel-controls").hidden=false;
updateProjectIndex(0);
selectors.forEach((button,i)=>button.addEventListener("click",()=>showProject(i)));
projectPrev.addEventListener("click",()=>showProject(currentSlide-1));
projectNext.addEventListener("click",()=>showProject(currentSlide+1));
track.addEventListener("scroll",()=>{
  if(scrollFrame)return;
  scrollFrame=requestAnimationFrame(()=>{
    scrollFrame=0;
    let closest=0,dist=Infinity;
    slides.forEach((slide,i)=>{const d=Math.abs(slideOffset(slide)-track.scrollLeft);if(d<dist){dist=d;closest=i}});
    updateProjectIndex(closest);
  });
},{passive:true});
track.addEventListener("focusin",event=>{
  const slide=event.target.closest(".project");
  if(slide&&slides.includes(slide)&&slides.indexOf(slide)!==currentSlide)showProject(slides.indexOf(slide));
});

const tabs=[...document.querySelectorAll("[data-demo]")],panel=document.getElementById("demo-panel");
function activateTab(tab,focus=false){tabs.forEach(t=>{const on=t===tab;t.setAttribute("aria-selected",String(on));t.tabIndex=on?0:-1});panel.setAttribute("aria-labelledby",tab.id);const d=demoData[tab.dataset.demo];panel.innerHTML='<div class="demo-heading"><div><small>'+d.label+'</small><strong>'+d.heading+'</strong></div><span>'+d.badge+'</span></div>'+d.rows.map((r,i)=>'<div class="demo-item"><i class="demo-status '+["green","amber","blue"][i]+'"></i><div><b>'+r[0]+'</b><small>'+r[1]+'</small></div><span>'+r[2]+'</span></div>').join("");if(focus)tab.focus()}
tabs.forEach((tab,i)=>{tab.addEventListener("click",()=>activateTab(tab));tab.addEventListener("keydown",e=>{let ni=null;if(e.key==="ArrowRight")ni=(i+1)%tabs.length;if(e.key==="ArrowLeft")ni=(i-1+tabs.length)%tabs.length;if(e.key==="Home")ni=0;if(e.key==="End")ni=tabs.length-1;if(ni!==null){e.preventDefault();activateTab(tabs[ni],true)}})});
const dialog=document.getElementById("case-dialog"),caseContent=document.getElementById("case-content");let previousFocus=null;
document.querySelectorAll(".case-button").forEach(btn=>btn.addEventListener("click",()=>{const d=cases[btn.dataset.case];previousFocus=btn;caseContent.replaceChildren();let title=document.createElement("h2");title.id="case-title";title.textContent=d.title;caseContent.append(title);let lead=document.createElement("p");lead.className="case-lead";lead.textContent=d.lead;caseContent.append(lead);d.sections.forEach(([heading,body])=>{let h=document.createElement("h3");h.textContent=heading;let p=document.createElement("p");p.className="case-detail";p.textContent=body;caseContent.append(h,p)});if(d.link){let a=document.createElement("a");a.className="case-link";a.href=d.link;a.target="_blank";a.rel="noopener noreferrer";a.textContent=d.linkText;caseContent.append(a)}dialog.showModal();document.body.classList.add("modal-open");dialog.scrollTop=0;dialog.querySelector(".dialog-close").focus()}));
dialog.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener("close",()=>{document.body.classList.remove("modal-open");previousFocus?.focus()});
