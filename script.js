"use strict";
const cases={
  club:{title:"HEC Healthcare Club platform",lead:"Building a useful starting point for MBA students exploring healthcare.",sections:[["The challenge","Healthcare is a broad industry, and information about pathways, resources, events and opportunities can be fragmented. As Healthcare Club President, I wanted to make it easier for members to find the information they need."],["What I built","A web platform bringing learning resources, club events, curated career opportunities and career exploration into one place. I designed the experience and implemented the platform, including AI-enabled workflows to help discover and prepare content for review."],["Design decisions","I prioritized a simple public experience, a clear publishing workflow for council members, and human control over AI-generated content. The intent is to support informed exploration rather than replace individual career judgment."],["What’s next","Continue refining content based on member needs, maintain quality as the platform grows, and build more opportunities for members to connect with industry professionals."]],link:"https://hec-healthcare-club.vercel.app/",linkText:"Visit the live platform ↗"},
  compass:{title:"Compass — Personal AI Chief of Staff",lead:"A personal tool for translating goals into action and staying organized during a busy MBA.",sections:[["The challenge","Balancing coursework, recruiting, professional networking and club leadership means context lives across calendars, notes and separate task lists. I wanted to reduce the friction of managing them."],["What I built","A personal workspace with an interconnected backend that supports goal decomposition, task tracking, calendar-based planning, professional relationship notes, career discovery and application tracking."],["Design decisions","I use AI where it helps interpret unstructured input and surface useful suggestions, while retaining manual control over decisions, edits and approvals. The interface emphasizes a daily plan rather than an overwhelming collection of features."],["Privacy","Compass is a private personal tool. This portfolio's interactive preview uses fictional sample data and does not connect to my accounts or live calendar."]]},
  eye:{title:"Artificial Eye",lead:"Exploring computer vision as assistive technology while studying computer science at DTU.",sections:[["The challenge","Investigating how emerging computer vision capabilities might help people with visual impairments interpret their surroundings."],["What I contributed","Co-authored a peer-reviewed research paper on a visual aid for people with visual impairments. The project combined technical learning with a human-centered use case."],["What I took from it","A powerful technical idea is only useful when it addresses a real need. This experience helped shape my interest in technology applications across healthcare."]],link:"https://github.com/dhananjay1710/Artificial-Eye-for-the-Visually-Impaired",linkText:"View GitHub repository ↗"},
  yoga:{title:"Yoga & fitness with computer vision",lead:"Applying machine learning to remote physical activity and learning.",sections:[["The challenge","During the COVID-19 pandemic, access to in-person guidance for activities like yoga was limited."],["What I contributed","Co-authored a research paper exploring computer vision and pose estimation as a way to support remote yoga instruction. My interest in sports and health motivated the work."],["What I took from it","The project reinforced my interest in applying technology to practical health and wellness problems, and in making tools approachable for nontechnical users."]],link:"https://github.com/dhananjay1710/Yogaguru",linkText:"View GitHub repository ↗"}
};
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".site-nav");
function closeMenu(){menu.setAttribute("aria-expanded","false");nav.classList.remove("open");menu.querySelector("span").textContent="+"}
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";if(open)closeMenu();else{menu.setAttribute("aria-expanded","true");nav.classList.add("open");menu.querySelector("span").textContent="−"}});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",ev=>{if(ev.key==="Escape")closeMenu()});
// The timeline is the site's main navigation. Native details remain usable without JS.
const journey=document.querySelector(".journey");
const chapterTabs=[...document.querySelectorAll(".journey-nav [data-chapter]")];
const chapterPanels=[...document.querySelectorAll(".journey-panel")];
const chapterPrev=document.getElementById("journey-prev"),chapterNext=document.getElementById("journey-next");
const chapterHashes=["journey-dtu","journey-pharm","journey-mck","journey-hec"];
let chapterIndex=3;
function selectChapter(index,focus=false,updateHash=false){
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
  if(updateHash)history.replaceState(null,"","#"+chapterHashes[index]);
  if(focus)chapterTabs[index].focus();
}
journey.querySelector(".journey-nav").hidden=false;
journey.querySelector(".journey-footer").hidden=false;
journey.classList.add("is-ready");
function followHash(){
  const target=document.getElementById(location.hash.slice(1));
  if(!target)return false;
  const panel=target.closest(".journey-panel");
  if(!panel)return false;
  selectChapter(Number(panel.dataset.chapter));
  let node=target;
  while(node&&node!==panel){if(node.tagName==="DETAILS")node.open=true;node=node.parentElement}
  return true;
}
selectChapter(chapterIndex);
if(followHash())requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
window.addEventListener("hashchange",()=>{
  if(followHash())requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
});
chapterTabs.forEach((tab,i)=>{
  tab.addEventListener("click",()=>selectChapter(i,false,true));
  tab.addEventListener("keydown",event=>{
    let next;
    if(event.key==="ArrowRight")next=(i+1)%chapterTabs.length;
    if(event.key==="ArrowLeft")next=(i-1+chapterTabs.length)%chapterTabs.length;
    if(event.key==="Home")next=0;
    if(event.key==="End")next=chapterTabs.length-1;
    if(next!==undefined){event.preventDefault();selectChapter(next,true,true)}
  });
});
function pageChapter(index){selectChapter(index,true,true);journey.querySelector(".journey-nav").scrollIntoView({block:"start"})}
chapterPrev.addEventListener("click",()=>pageChapter(chapterIndex-1));
chapterNext.addEventListener("click",()=>pageChapter(chapterIndex+1));
// Deep links expand the right chapter even if another chapter was open.
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener("click",event=>{
    const hash=link.getAttribute("href");
    if(hash===location.hash){
      if(followHash())document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  });
});
document.querySelectorAll("[data-open-demo]").forEach(button=>button.addEventListener("click",()=>{
  const demo=document.getElementById("compass-demo");
  demo.open=true;
  demo.scrollIntoView({block:"nearest"});
  demo.querySelector("summary").focus({preventScroll:true});
}));

// A local-only, interactive representation of Compass. All records are fictional.
const tabs=[...document.querySelectorAll("[data-demo]")],panel=document.getElementById("demo-panel");
const compassRoot=document.querySelector(".compass-preview"),ann=document.getElementById("compass-announcement");
const examples=[
 {goal:"Prepare for a consulting internship interview",steps:[["Research the firm and role","Read the role description and identify key capabilities.",30],["Practice two consulting cases","Complete timed cases and capture feedback.",60],["Prepare behavioral stories","Outline three examples and rehearse them.",45],["Confirm interview logistics","Review the invitation, format and timing.",15]]},
 {goal:"Organize a healthcare club speaker event",steps:[["Define the event theme","Choose a topic and intended audience.",30],["Prepare speaker outreach","Draft the invitation and candidate shortlist.",45],["Coordinate logistics","Confirm a room or virtual platform and agenda.",30],["Prepare communications","Draft the event announcement and sign-up form.",30]]},
 {goal:"Prepare for a finance exam",steps:[["Review core concepts","Map key topics and identify areas to revisit.",45],["Work through practice questions","Complete a timed set and review mistakes.",60],["Create a revision sheet","Summarize major frameworks and common errors.",30],["Review remaining gaps","Revisit the concepts that need extra practice.",30]]}
];
const initial=()=>({view:"command",mode:"goal",step:1,goal:examples[0].goal,linked:"",proposal:[],tasks:[{id:1,title:"Review finance notes",next:"Summarize core concepts",minutes:30,priority:"High",category:"Academics",done:false},{id:2,title:"Prepare club event outline",next:"Draft questions and event objectives",minutes:45,priority:"Medium",category:"Clubs",done:false},{id:3,title:"Follow up with a mentor",next:"Draft a short thank-you note",minutes:15,priority:"Medium",category:"Network",done:false}],projects:[],id:4,career:[{company:"Northstar Health",role:"MBA Strategy Intern",location:"Europe",stage:"Researching"},{company:"Atlas Advisory",role:"Consulting Intern",location:"Paris",stage:"Draft"},{company:"Evergreen Digital",role:"Innovation Intern",location:"Remote",stage:"Saved"}],network:[{name:"Healthcare mentor",role:"Healthcare strategy professional",note:"Discussed how a payer evaluates technology adoption and how analysts can build commercial judgment.",next:"Send a thank-you and ask for suggested reading."},{name:"MBA alum",role:"Strategy consultant",note:"Discussed transitioning from an MBA into consulting, case practice and relationship building.",next:"Share a progress update and request a practice case."},{name:"Industry contact",role:"Digital health product manager",note:"Discussed how digital tools can improve patient access and which adoption measures matter.",next:"Prepare two thoughtful follow-up questions."}],noteOpen:null,discovered:false,scheduled:false,feedback:""});
let demo=initial();
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const heading=(title,sub)=>'<div class="compass-heading"><h3>'+esc(title)+'</h3><p>'+esc(sub)+'</p></div>';
const stats=(items)=>'<div class="compass-stats">'+items.map(([n,l])=>'<div class="compass-stat"><strong>'+esc(n)+'</strong><span>'+esc(l)+'</span></div>').join("")+'</div>';
const button=(action,label,secondary=false,extra="")=>'<button type="button" class="compass-btn'+(secondary?' secondary':'')+'" data-c-action="'+action+'" '+extra+'>'+esc(label)+'</button>';
const taskRow=(t,priority=false)=>'<div class="compass-task'+(t.done?' is-done':'')+'"><input type="checkbox" aria-label="Mark '+esc(t.title)+' complete" data-task-done="'+t.id+'" '+(t.done?'checked':'')+'><div><b>'+esc(t.title)+'</b><small>'+esc(t.category)+' · '+esc(t.next)+'</small></div>'+(priority?'<select class="compass-priority" data-task-priority="'+t.id+'" aria-label="Priority for '+esc(t.title)+'">'+["High","Medium","Low"].map(p=>'<option'+(t.priority===p?' selected':'')+'>'+p+'</option>').join("")+'</select>':'<span class="compass-tag '+(t.priority==="High"?"high":"neutral")+'">'+esc(t.priority)+'</span>')+'<span class="compass-tag neutral">'+t.minutes+'m</span></div>';
function announce(message){demo.feedback=message;ann.textContent=message}
function renderCommand(){
 const steps='<div class="compass-stepper">'+["Capture","Prioritize","Schedule"].map((v,i)=>'<button type="button" data-c-action="command-step" data-step="'+(i+1)+'" '+(demo.step===i+1?'aria-current="step"':'')+' '+(i>0&&demo.tasks.length<=3?'disabled':'')+'>'+ (i+1) +'. '+v+'</button>').join("")+'</div>';
 let out=heading("From thought to action.","Three steps. One connected workspace. Nothing changes until you approve it.")+steps;
 if(demo.step===2)return out+heading("Less noise. Better decisions.","Review priorities before placing work into your day.")+stats([[demo.tasks.filter(t=>!t.done).length,"Active tasks"],[demo.tasks.filter(t=>!t.done&&t.priority==="High").length,"High priority"],[demo.tasks.filter(t=>t.done).length,"Completed"]])+'<div class="compass-card">'+demo.tasks.filter(t=>!t.done).map(t=>taskRow(t,true)).join("")+'</div><div class="compass-result-actions">'+button("command-step","Back to capture",true,'data-step="1"')+button("command-step","Continue to scheduling →",false,'data-step="3"')+'</div>';
 if(demo.step===3)return out+heading("Make time for what matters.","Create a suggested plan around a fictional calendar.")+renderSchedule(false);
 if(demo.proposal.length){const selected=demo.proposal.filter(t=>t.selected).length;
  return out+'<div class="compass-card"><div class="compass-row"><h4>Proposed plan · not yet saved</h4><span class="compass-tag" id="compass-selected">'+selected+' / '+demo.proposal.length+' selected</span></div><p style="margin-top:8px">'+esc(demo.goal)+'</p><p class="compass-note">Edit the tasks, durations and priorities before approving.</p></div><div class="compass-grid" style="margin-top:10px">'+demo.proposal.map((t,i)=>'<div class="compass-card compass-plan-card"><div class="compass-row"><label><input type="checkbox" data-plan-selected="'+i+'" '+(t.selected?'checked':'')+'> Step '+(i+1)+'</label><span class="compass-tag '+(t.priority==="High"?"high":"neutral")+'" data-plan-badge="'+i+'">'+esc(t.priority)+'</span></div><label class="compass-field">Task<input data-plan-title="'+i+'" value="'+esc(t.title)+'" maxlength="120"></label><label class="compass-field">Next action<input data-plan-next="'+i+'" value="'+esc(t.next)+'" maxlength="160"></label><div class="compass-inline"><label class="compass-field">Minutes<input type="number" min="5" max="180" step="5" data-plan-minutes="'+i+'" value="'+t.minutes+'"></label><label class="compass-field">Priority<select data-plan-priority="'+i+'">'+["High","Medium","Low"].map(p=>'<option'+(t.priority===p?' selected':'')+'>'+p+'</option>').join("")+'</select></label></div></div>').join("")+'</div><div class="compass-result-actions">'+button("discard-plan","Change goal",true)+button("approve-plan","Approve and create "+selected+" tasks ↗",false,'id="compass-approve"'+(selected?'':' disabled'))+'</div><p class="compass-note">Approval creates demo records inside this preview only.</p>';
 }
 return out+'<h4 class="compass-subheading">Put it into words.</h4><p class="compass-note" style="margin:0 0 12px">Write a goal or capture a task; a structured suggestion appears for your review.</p><div class="compass-pills" style="margin:0 0 12px"><button type="button" class="compass-btn '+(demo.mode==="task"?"":"secondary")+'" data-c-action="mode" data-mode="task">Capture a task</button><button type="button" class="compass-btn '+(demo.mode==="goal"?"":"secondary")+'" data-c-action="mode" data-mode="goal">Plan a goal</button></div><div class="compass-card"><label class="compass-field">'+(demo.mode==="goal"?"What are you trying to achieve?":"What do you need to do?")+'<textarea id="compass-goal" maxlength="220">'+esc(demo.goal)+'</textarea></label><div class="compass-pills">'+examples.map((e,i)=>'<button type="button" class="compass-pill" data-c-action="example" data-example="'+i+'">'+esc(["Interview prep","Club event","Exam prep"][i])+'</button>').join("")+'</div><div class="compass-inline"><label class="compass-field">Linked project (optional)<select id="compass-linked"><option value="">Let Compass suggest a project</option>'+demo.projects.map(e=>'<option value="'+esc(e)+'"'+(demo.linked===e?" selected":"")+'>'+esc(e)+'</option>').join("")+'</select></label>'+button("generate",demo.mode==="goal"?"✦ Generate plan":"✦ Suggest task")+'</div><p class="compass-note">Try one of the example goals or type your own. This preview uses local, simulated suggestions.</p></div>';
}
function activeTasks(){return demo.tasks.filter(t=>!t.done)}
function renderTasks(){const active=activeTasks();return heading("Less noise. Better decisions.","Your active tasks, priorities and next actions in one place.")+stats([[active.length,"Active records"],[active.filter(t=>t.priority==="High").length,"High priority"],[demo.tasks.filter(t=>t.done).length,"Completed"]])+'<div class="compass-banner"><h4>A focused workspace.</h4><p>'+active.length+' tasks remaining. Prioritize and mark tasks complete below.</p></div><div class="compass-card">'+(demo.tasks.length?demo.tasks.map(t=>taskRow(t,true)).join(""):'<div class="compass-empty">No tasks yet.</div>')+'</div><div class="compass-result-actions">'+button("goto-command","Capture another task",true)+button("goto-plan","Open daily planner →")+'</div>'}
function scheduleRows(){
 const windows=[[540,600],[660,750],[840,960]],busy=[{start:600,end:660,title:"MBA class",busy:true},{start:750,end:840,title:"Team meeting & lunch",busy:true}];
 let remaining=windows.map(x=>x.slice()),rows=busy.slice(),unscheduled=0;
 const rank={High:0,Medium:1,Low:2};
 activeTasks().slice().sort((a,b)=>rank[a.priority]-rank[b.priority]).forEach(t=>{const win=remaining.find(w=>w[1]-w[0]>=t.minutes);if(win){rows.push({start:win[0],end:win[0]+t.minutes,title:t.title,busy:false});win[0]+=t.minutes}else unscheduled++});
 return {rows:rows.sort((a,b)=>a.start-b.start),unscheduled};
}
function fmtTime(m){return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")}
function renderSchedule(showHeading=true){let {rows,unscheduled}=scheduleRows();return (showHeading?heading("Your daily planner.","A sample calendar with focus blocks fitted between commitments."):"")+'<div class="compass-card"><div class="compass-row"><h4>Sample weekday</h4><span class="compass-tag neutral">Calendar preview</span></div><p style="margin:7px 0 12px">Calendar events are protected. Suggested task blocks fill available time.</p><div class="compass-schedule">'+rows.filter(r=>demo.scheduled||r.busy).map(r=>'<div class="compass-schedule-row'+(r.busy?' busy':'')+'"><time>'+fmtTime(r.start)+'</time><b>'+esc(r.title)+'</b><small>'+fmtTime(r.end)+'</small></div>').join("")+'</div>'+(demo.scheduled?'<div class="compass-insight">'+(rows.filter(r=>!r.busy).length)+' tasks placed around your existing commitments.'+(unscheduled?' '+unscheduled+' task(s) remain unscheduled.':'')+'</div>':'<p class="compass-note">Generate a sample day plan to see where active tasks can fit.</p>')+button("schedule",demo.scheduled?"↻ Refresh suggested schedule":"✦ Generate daily plan")+'</div><p class="compass-note">This is a simulated schedule. No real calendar is connected or modified.</p>'}
function renderProjects(){return heading("Your objectives.","Approved goals connect to their action steps.")+(demo.projects.length?'<div class="compass-stack">'+demo.projects.map(p=>{const linked=demo.tasks.filter(t=>t.project===p),complete=linked.filter(t=>t.done).length;return '<div class="compass-card"><h4>'+esc(p)+'</h4><p>'+complete+' of '+linked.length+' tasks completed</p><div style="height:6px;background:#e4eae5;border-radius:8px;margin:12px 0;overflow:hidden"><div style="height:100%;background:#528775;width:'+(linked.length?complete/linked.length*100:0)+'%"></div></div>'+button("goto-tasks","View tasks →",true)+'</div>'}).join("")+'</div>':'<div class="compass-card"><h4>No approved goals yet</h4><p>Generate and approve a plan to see an objective here.</p>'+button("goto-command","Plan your first goal →")+'</div>')}
function renderCareer(){return heading("Career pipeline.","One workspace for opportunities, application stages and next actions.")+stats([[demo.career.length,"Opportunities"],[demo.career.filter(c=>c.stage==="Applied").length,"Applied"],[demo.career.filter(c=>c.stage==="Draft").length,"In progress"]])+'<div class="compass-result-actions" style="margin:0 0 12px">'+button("discover",demo.discovered?"Discovered a sample opportunity":"✦ Discover sample opportunity",false,demo.discovered?"disabled":"")+'</div><div class="compass-grid">'+demo.career.map((c,i)=>'<div class="compass-card"><div class="compass-row"><span class="compass-tag neutral">Sample</span><span class="compass-tag">'+esc(c.stage)+'</span></div><h4 style="margin-top:11px">'+esc(c.company)+'</h4><p>'+esc(c.role)+' · '+esc(c.location)+'</p><label class="compass-field" style="margin-top:12px">Application stage<select data-career-stage="'+i+'">'+["Saved","Researching","Draft","Applied","Interview"].map(s=>'<option'+(c.stage===s?' selected':'')+'>'+s+'</option>').join("")+'</select></label>'+button("career-followup",c.followup?"✓ Task added":"Create next action",true,'data-index="'+i+'" '+(c.followup?"disabled":""))+'</div>').join("")+'</div><p class="compass-note">Companies and opportunities are fictional. No Gmail, job board or external system is connected.</p>'}
function renderNetwork(){return heading("Network Hub","Discover the right people. Track relationships. Never miss a follow-up.")+stats([[demo.network.length,"Contacts"],[demo.network.filter(n=>!n.followup).length,"Follow-ups due"],[3,"Conversations logged"]])+'<div class="compass-stack">'+demo.network.map((n,i)=>'<div class="compass-card"><div class="compass-row"><div><h4>'+esc(n.name)+'</h4><p>'+esc(n.role)+'</p></div><span class="compass-tag neutral">Sample</span></div>'+button("note",demo.noteOpen===i?"Hide summary":"Review conversation",true,'data-index="'+i+'"')+(demo.noteOpen===i?'<div class="compass-insight"><b>Sample conversation summary</b><p style="margin:5px 0">'+esc(n.note)+'</p><b>Suggested next action:</b> '+esc(n.next)+'</div>'+button("network-followup",n.followup?"✓ Task added":"Add follow-up task",false,'data-index="'+i+'" '+(n.followup?"disabled":"")):"")+'</div>').join("")+'</div><p class="compass-note">All contacts and conversations are fictional. No messages are sent.</p>'}
function renderDemo(){const renderer={command:renderCommand,tasks:renderTasks,plan:renderSchedule,projects:renderProjects,career:renderCareer,network:renderNetwork};panel.innerHTML=renderer[demo.view]();if(demo.feedback)ann.textContent=demo.feedback}
function activateTab(tab,focus=false){tabs.forEach(t=>{const on=t===tab;t.setAttribute("aria-selected",String(on));t.tabIndex=on?0:-1});panel.setAttribute("aria-labelledby",tab.id);demo.view=tab.dataset.demo;renderDemo();if(focus)tab.focus()}
function gotoView(v,focus=false){const tab=tabs.find(t=>t.dataset.demo===v);if(tab)activateTab(tab,focus)}
tabs.forEach((tab,i)=>{tab.addEventListener("click",()=>activateTab(tab));tab.addEventListener("keydown",e=>{let ni=null;if(e.key==="ArrowRight"||e.key==="ArrowDown")ni=(i+1)%tabs.length;if(e.key==="ArrowLeft"||e.key==="ArrowUp")ni=(i+tabs.length-1)%tabs.length;if(e.key==="Home")ni=0;if(e.key==="End")ni=tabs.length-1;if(ni!==null){e.preventDefault();activateTab(tabs[ni],true)}})});
function addTask(t){demo.tasks.push({id:demo.id++,category:t.category||"Projects",done:false,title:t.title,next:t.next||"Review the next step",minutes:Math.max(5,Math.min(180,Number(t.minutes)||30)),priority:t.priority||"Medium",project:t.project||null});demo.scheduled=false}
function planCount(){const n=demo.proposal.filter(t=>t.selected).length,d=document.getElementById("compass-selected"),b=document.getElementById("compass-approve");if(d)d.textContent=n+" / "+demo.proposal.length+" selected";if(b){b.textContent="Approve and create "+n+" tasks ↗";b.disabled=!n}}
panel.addEventListener("input",e=>{const el=e.target;if(el.id==="compass-goal")demo.goal=el.value;for(const [data,prop] of [["planTitle","title"],["planNext","next"],["planMinutes","minutes"]]){if(el.dataset[data]!==undefined){const t=demo.proposal[Number(el.dataset[data])];if(t)t[prop]=el.value}}});
panel.addEventListener("change",e=>{const el=e.target,d=el.dataset;if(el.id==="compass-linked")demo.linked=el.value;if(d.planSelected!==undefined){demo.proposal[Number(d.planSelected)].selected=el.checked;planCount()}if(d.planPriority!==undefined){demo.proposal[Number(d.planPriority)].priority=el.value;const badge=panel.querySelector('[data-plan-badge="'+Number(d.planPriority)+'"]');if(badge){badge.textContent=el.value;badge.className="compass-tag "+(el.value==="High"?"high":"neutral")}}if(d.taskDone!==undefined){const t=demo.tasks.find(t=>t.id===Number(d.taskDone));if(t)t.done=el.checked;renderDemo()}if(d.taskPriority!==undefined){const t=demo.tasks.find(t=>t.id===Number(d.taskPriority));if(t)t.priority=el.value;demo.scheduled=false;renderDemo()}if(d.careerStage!==undefined){demo.career[Number(d.careerStage)].stage=el.value;renderDemo()}});
compassRoot.addEventListener("click",e=>{
 const reset=e.target.closest("[data-demo-reset]");if(reset){demo=initial();gotoView("command");announce("Demo reset");return}
 const el=e.target.closest("[data-c-action]");if(!el||el.disabled)return;const action=el.dataset.cAction,i=Number(el.dataset.index);
 if(action==="mode"){demo.mode=el.dataset.mode;demo.goal=demo.mode==="goal"?examples[0].goal:"Send a follow-up note after a networking conversation";demo.proposal=[]}
 if(action==="example"){demo.mode="goal";demo.goal=examples[Number(el.dataset.example)].goal}
 if(action==="generate"){demo.goal=demo.goal.trim();if(!demo.goal){announce("Please describe a goal or task.");document.getElementById("compass-goal").focus();return}const match=examples.find(x=>x.goal.toLowerCase()===demo.goal.toLowerCase());const raw=demo.mode==="task"?[[demo.goal,"Review, clarify and complete the next action.",30]]:(match?match.steps:[["Clarify the goal and success criteria","Write the desired outcome and define a realistic deadline.",20],["Identify the first concrete step","List required information, resources and dependencies.",30],["Make focused progress","Block time for the most important activities.",45],["Review and adjust","Review results and determine the next action.",15]]);demo.proposal=raw.map(([title,next,minutes],i)=>({title,next,minutes,priority:i===0?"High":"Medium",selected:true}));announce("Sample plan generated. Review and approve tasks.")}
 if(action==="discard-plan")demo.proposal=[];
 if(action==="approve-plan"){const selected=demo.proposal.filter(t=>t.selected&&t.title.trim());if(!selected.length){announce("Select a task with a title first.");return}const project=demo.linked||(demo.mode==="goal"?demo.goal:null);if(project&&!demo.projects.includes(project))demo.projects.push(project);selected.forEach(t=>addTask({...t,project,category:project?"Projects":"Personal"}));demo.proposal=[];demo.linked="";demo.step=2;announce(selected.length+" demo tasks created.")}
 if(action==="command-step")demo.step=Number(el.dataset.step);
 if(action==="goto-command"){demo.step=1;gotoView("command");return}
 if(action==="goto-plan"){gotoView("plan");return}
 if(action==="goto-tasks"){gotoView("tasks");return}
 if(action==="schedule"){demo.scheduled=true;announce("Suggested daily plan generated.")}
 if(action==="discover"&&!demo.discovered){demo.discovered=true;demo.career.push({company:"Meridian Care",role:"Health Technology Strategy Intern",location:"Europe",stage:"Saved"});announce("Fictional opportunity added.")}
 if(action==="career-followup"){const c=demo.career[i];if(c&&!c.followup){c.followup=true;addTask({title:"Follow up: "+c.company,next:"Review requirements and prepare the next application action.",minutes:30,category:"Career"});announce("Career follow-up added to All Tasks.")}}
 if(action==="note")demo.noteOpen=demo.noteOpen===i?null:i;
 if(action==="network-followup"){const n=demo.network[i];if(n&&!n.followup){n.followup=true;addTask({title:"Follow up with "+n.name,next:n.next,minutes:15,category:"Network"});announce("Network follow-up added to All Tasks.")}}
 renderDemo();
});
renderDemo();
const dialog=document.getElementById("case-dialog"),caseContent=document.getElementById("case-content");let previousFocus=null;
document.querySelectorAll(".case-button").forEach(btn=>btn.addEventListener("click",()=>{const d=cases[btn.dataset.case];previousFocus=btn;caseContent.replaceChildren();let title=document.createElement("h2");title.id="case-title";title.textContent=d.title;caseContent.append(title);let lead=document.createElement("p");lead.className="case-lead";lead.textContent=d.lead;caseContent.append(lead);d.sections.forEach(([heading,body])=>{let h=document.createElement("h3");h.textContent=heading;let p=document.createElement("p");p.className="case-detail";p.textContent=body;caseContent.append(h,p)});if(d.link){let a=document.createElement("a");a.className="case-link";a.href=d.link;a.target="_blank";a.rel="noopener noreferrer";a.textContent=d.linkText;caseContent.append(a)}dialog.showModal();document.body.classList.add("modal-open");dialog.scrollTop=0;dialog.querySelector(".dialog-close").focus()}));
dialog.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener("close",()=>{document.body.classList.remove("modal-open");previousFocus?.focus()});
