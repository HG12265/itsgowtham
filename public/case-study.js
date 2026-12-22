// The case study UI is loaded only on demand, leaving the Galaxy and home critical path unchanged.
const chapterContent=[
 {challenge:'Two recruiters could record offers for the same student at once.',solution:'A database transaction checks the two-offer limit before saving each offer.',contribution:'I built the recruitment portal, from Excel imports to offer tracking.',steps:['Import and validate student records','Schedule drives and notify eligible students','Track applications and attendance','Register offers and generate records'],decision:'Prevent conflicting offers',detail:'The offer-limit check runs inside a database transaction. Concurrent updates must check the latest offer count before recording another offer.'},
 {challenge:'Two shoppers could check out the last pack at the same time.',solution:'Reserve the selected pack for 15 minutes and release expired holds.',contribution:'I built the storefront, integrated PhonePe and added GST invoices.',steps:['Browse products and choose pack size','Reserve the selected stock at checkout','Confirm payment and create order','Fulfil order and generate invoice'],decision:'Avoid overselling stock',detail:'A 15-minute reservation protects selected inventory at checkout. Expired reservations are released automatically; payment updates determine order status.'},
 {challenge:'Faculty profiles and downloadable résumés need consistent information.',solution:'Generate PDF résumés from the same records that editors maintain online.',contribution:'I helped build the department portal and faculty résumé system.',steps:['Browse schools and departments','Explore academic and faculty records','Edit content through the CMS','Generate formatted faculty résumés'],decision:'Structured content publishing',detail:'Authorized editors manage 13 academic record categories. Faculty résumé generation and browser-based syllabus viewing reuse the curated content.'},
 {challenge:'Timed exams need to display Tamil, equations and diagrams accurately.',solution:'The portal preserves diagrams during import and renders equations with MathJax.',contribution:'I worked with the team on the Ph.D. entrance exam portal.',steps:['Import candidate records and question banks','Configure examination sessions','Render Tamil, mathematics and diagrams','Autosave answers and review results'],decision:'Handle interrupted connections',detail:'The portal detects connection issues and resynchronises the exam timer. The question importer preserves illustrations and supports Tamil and MathJax rendering.'},
 {challenge:'Coordinators need to spot uneven workloads before assigning students.',solution:'A preview shows how many students each mentor will receive.',contribution:'I built mentor allocation, access checks and progress reports.',steps:['Import student records','Preview and confirm mentor allocations','Review academic records and meetings','Generate individual or department reports'],decision:'Role and record ownership',detail:'The system checks both user role and record ownership. Coordinators preview workload distribution before committing student assignments.'},
 {challenge:'Faculty need public CVs that keep personal contact details private.',solution:'Faculty can publish a CV that omits private contact fields.',contribution:'I built the faculty records system, CV generator and exports.',steps:['Create guest faculty accounts','Maintain records across academic modules','Attach supporting certificates','Generate CVs and accreditation exports'],decision:'Public and private record separation',detail:'Faculty choose whether to publish a printable CV; the public view omits private contact fields. Shared validation rules keep records and exports consistent.'},
 {challenge:'One candidate can apply to several programmes and receive conflicting seats.',solution:'Link applications before ranking candidates and allocating seats.',contribution:'I helped develop the PG entrance exam and counselling portal.',steps:['Import and link programme applications','Complete timed entrance examination','Calculate merit rankings and tie breaks','Allocate seats during counselling'],decision:'Resilient exams and allocation',detail:'Unsent answers are stored in the browser and retried after connection issues. Merit ranking combines undergraduate and entrance marks equally; linked applications prevent conflicting seat allocations.'},
 {challenge:'Learners need to identify which skills their target role requires.',solution:'A five-phase plan connects skill gaps to study labs and quizzes.',contribution:'I built the roadmap generator and added fallback study material.',steps:['Define a target role and current skills','Generate a personalised roadmap','Explore study labs and complete quizzes','Track milestones and revisit progress'],decision:'AI provider resilience',detail:'When a provider returns unusable content, the system can retry another model or use prepared learning material. Study content remains organised around roadmap milestones.'},
 {challenge:'Requesters need to find available donors nearby while protecting privacy.',solution:'Filter by location, blood group and availability while masking phone numbers.',contribution:'I built donor registration, request tracking and matching.',steps:['Register donors and update availability','Submit hospital and blood request details','Suggest potential donors by matching criteria','Coordinate contact and inventory views'],decision:'Coordinate responsibly and protect contact data',detail:'Matching considers blood group, location and availability and masks phone numbers. Medical professionals remain responsible for screening and final compatibility decisions.'},
 {challenge:'Applicants need to print their details on official university forms.',solution:'The browser validates entries and aligns them with the original templates.',contribution:'I built the service directory, form previews and print layouts.',steps:['Find a campus IT service','Choose the relevant application form','Validate and preview applicant details','Print completed form or download blank template'],decision:'Template-aligned printing',detail:'Client-side form validation and print CSS place applicant details on the university’s existing templates; the portal does not require a backend or database for this workflow.'}
]
const number=i=>String(i+1).padStart(2,'0')
const cssReady=new Promise((resolve,reject)=>{
 const link=document.createElement('link');link.rel='stylesheet';link.href='case-study.css'
 link.onload=resolve;link.onerror=()=>{link.remove();reject(new Error('Case study stylesheet failed'))}
 document.head.append(link)
})
const icon=type=>({challenge:'<circle cx="12" cy="12" r="7"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/>',solution:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5"/>',contribution:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16"/>'})[type]
function story(label,value,type){const div=document.createElement('div');div.className='cs-story-line';div.innerHTML='<div class="cs-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+icon(type)+'</svg></div><div><h4>'+label+'</h4><p></p></div>';div.querySelector('p').textContent=value;return div}
export function createCaseStudy({detail,records,names,onSelect}){
 detail.innerHTML=`<div class="cs-top">
 <div class="cs-brand"><svg viewBox="0 0 52 42" aria-hidden="true"><path fill="currentColor" d="M0 16 17 1H51L43 8H20L11 16 26 31 37 20H21L28 13H45L49 17 26 41Z"/></svg><strong>Gowtham<span>.</span></strong></div>
 <button type="button" class="cs-back" aria-label="Back to Project Galaxy">← <span>Project Galaxy</span></button>
 <div class="cs-top-actions"><button type="button" class="cs-square cs-prev" aria-label="Previous case study">‹</button><span id="caseCount" aria-live="polite">01 / 10</span><button type="button" class="cs-square cs-next" aria-label="Next case study">›</button><button type="button" class="cs-square cs-motion" aria-label="Pause case study animations" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button><button type="button" class="cs-square cs-close" aria-label="Close project" autofocus>×</button></div>
 </div>
 <div class="cs-scroll" tabindex="0" aria-label="Case study content">
  <div class="cs-heading">
    <div class="cs-eyebrow">Cinematic interactive case study</div>
    <h2 id="caseTitle"></h2><p class="cs-subtitle"></p>
    <div class="cs-actions"><span class="cs-role"></span><a class="cs-link cs-live" target="_blank" rel="noopener noreferrer">Live project <b aria-hidden="true">↗</b></a><span class="cs-private" hidden>Campus network only</span><a class="cs-link" id="caseSource" target="_blank" rel="noopener noreferrer">Source code <b aria-hidden="true">↗</b></a></div>
  </div>
  <div class="cs-scene">
    <div class="cs-monitor-area"><button class="cs-monitor" type="button" aria-label="Enlarge project screenshot"><span class="cs-screen"><img id="caseShot" alt="" width="2048" height="1280" decoding="async"></span><span class="cs-stand" aria-hidden="true"></span></button><span class="cs-screen-hint">Click image to enlarge</span></div>
    <div class="cs-center">
     <div id="cs-panel-overview" class="cs-panel" role="tabpanel" aria-labelledby="cs-tab-overview" hidden><div class="cs-info-panel"><h3>Project overview</h3><p class="cs-overview-text"></p><h4>Technology stack</h4><dl class="cs-overview-stack"></dl></div></div>
     <div id="cs-panel-architecture" class="cs-panel cs-architecture" role="tabpanel" aria-labelledby="cs-tab-architecture"><div class="cs-system" aria-label="Illustrated software architecture"><div class="cs-model" aria-hidden="true"></div><div class="cs-beam" aria-hidden="true"></div><div class="cs-layers" role="group" aria-label="Inspect architecture layers"></div></div></div>
     <div id="cs-panel-workflow" class="cs-panel" role="tabpanel" aria-labelledby="cs-tab-workflow" hidden><div class="cs-info-panel cs-workflow"><h3>How it works</h3><ol class="cs-steps"></ol></div></div>
     <div id="cs-panel-implementation" class="cs-panel" role="tabpanel" aria-labelledby="cs-tab-implementation" hidden><div class="cs-info-panel"><h4>Engineering decision</h4><h3 class="cs-decision-title"></h3><p class="cs-decision-text"></p><h4>Tools &amp; services</h4><p class="cs-tools"></p></div></div>
    </div>
    <aside class="cs-narrative" aria-label="Case study summary"><div class="cs-story"></div><div class="cs-layer-detail" hidden><button type="button" class="cs-layer-back">← Case summary</button><h4>Architecture layer</h4><h3></h3><p></p><small>Technology details from the project’s documented stack.</small></div></aside>
  </div>
 </div>
 <div class="cs-bottom">
  <div class="cs-tabs" role="tablist" aria-label="Case study chapters"></div>
  <div class="cs-nav"><div class="cs-projects" role="group" aria-label="Jump to project"></div><label class="cs-picker"><span class="cs-sr">Find project</span><select id="caseProjectSelect" aria-label="Find project"></select></label></div>
 </div>
 <div class="cs-image-overlay" hidden role="group" aria-label="Enlarged screenshot"><button type="button" class="cs-square cs-image-close" aria-label="Close enlarged screenshot">×</button><img alt="" decoding="async"></div>`
 const q=s=>detail.querySelector(s),qa=s=>[...detail.querySelectorAll(s)]
 const projectSelect=q('#caseProjectSelect'),shot=q('#caseShot'),panels=qa('.cs-panel'),sections=['Overview','Architecture','Workflow','Implementation']
 let current=0,chapter=1,activeLayer=-1,paused=false
 const tabs=sections.map((name,i)=>{
  const b=document.createElement('button');b.type='button';b.id='cs-tab-'+name.toLowerCase();b.setAttribute('role','tab');b.setAttribute('aria-controls','cs-panel-'+name.toLowerCase());b.textContent=name;b.onclick=()=>setChapter(i);q('.cs-tabs').append(b)
  b.onkeydown=e=>{const dest={ArrowLeft:(i+3)%4,ArrowRight:(i+1)%4,Home:0,End:3}[e.key];if(dest!==undefined){e.preventDefault();setChapter(dest);tabs[dest].focus()}}
  return b
 })
 const nums=names.map((name,i)=>{
  const b=document.createElement('button');b.type='button';b.textContent=number(i);b.title=name;b.setAttribute('aria-label',number(i)+' '+name);b.onclick=()=>render(i);q('.cs-projects').append(b);projectSelect.add(new Option(name+' · '+number(i),String(i)));return b
 })
 function showStory(){activeLayer=-1;q('.cs-layer-detail').hidden=true;q('.cs-story').hidden=false;qa('.cs-layer').forEach(b=>b.setAttribute('aria-pressed','false'))}
 function setChapter(i){chapter=i;tabs.forEach((t,k)=>{t.setAttribute('aria-selected',String(k===i));t.tabIndex=k===i?0:-1;panels[k].hidden=k!==i});showStory()}
 function animate(){
  if(paused||document.body.classList.contains('paused')||matchMedia('(prefers-reduced-motion:reduce)').matches)return
  q('.cs-scene').animate([{opacity:.55,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'})
 }
 function render(i){
  current=(i+records.length)%records.length;const r=records[current],extra=chapterContent[current],stack=r[6]
  const [title,role,summary,text,url,git,,img]=r
  q('#caseTitle').textContent=names[current];q('.cs-subtitle').textContent=title
  q('.cs-role').textContent=role.split('/').pop().trim()
  const live=q('.cs-live');live.hidden=!url;if(url)live.href=url;else live.removeAttribute('href')
  q('.cs-private').hidden=!!url;q('#caseSource').href=git
  shot.src=img;shot.alt=names[current]+' original project screenshot'
  q('#caseCount').textContent=number(current)+' / '+records.length
  projectSelect.value=String(current);nums.forEach((b,k)=>{if(k===current)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})
  q('.cs-story').replaceChildren(story('The challenge',extra.challenge,'challenge'),story('The solution',extra.solution,'solution'),story('My contribution',extra.contribution,'contribution'))
  q('.cs-overview-text').textContent=summary
  const dl=q('.cs-overview-stack');dl.replaceChildren();Object.entries(stack).forEach(([k,v])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd)})
  q('.cs-steps').replaceChildren(...extra.steps.map((s,k)=>{const li=document.createElement('li');li.innerHTML='<span aria-hidden="true">'+number(k)+'</span><div></div>';li.lastChild.textContent=s;return li}))
  q('.cs-decision-title').textContent=extra.decision;q('.cs-decision-text').textContent=extra.detail;q('.cs-tools').textContent=stack['Tools & services']||stack['Build & hosting']||''
  const clientOnly=!stack.Backend&&!stack.Database
  q('.cs-system').classList.toggle('client-only',clientOnly)
  const layerEntries=clientOnly?Object.entries(stack).slice(0,3):[['Frontend',stack.Frontend],['REST API',stack.Backend],['Database',stack.Database]]
  const short=v=>v.split(',').slice(0,2).join(' ·').trim()
  q('.cs-layers').replaceChildren(...layerEntries.map(([key,value],k)=>{
   const b=document.createElement('button');b.type='button';b.className='cs-layer';b.setAttribute('aria-pressed','false');b.innerHTML='<span class="cs-layer-name"></span><strong></strong>';b.firstChild.textContent=key;b.lastChild.textContent=short(value);b.onclick=()=>{activeLayer=k;qa('.cs-layer').forEach((item,j)=>item.setAttribute('aria-pressed',String(j===k)));q('.cs-story').hidden=true;const panel=q('.cs-layer-detail');panel.hidden=false;panel.querySelector('h3').textContent=key;panel.querySelector('p').textContent=value};return b
  }))
  setChapter(chapter);q('.cs-scroll').scrollTop=0;onSelect(current);animate()
 }
 function setImageOpen(open){q('.cs-image-overlay').hidden=!open;qa('.cs-top,.cs-scroll,.cs-bottom').forEach(el=>el.inert=open)}
 function closeImage(){setImageOpen(false);q('.cs-monitor').focus({preventScroll:true})}
 q('.cs-monitor').onclick=()=>{const overlay=q('.cs-image-overlay');const im=overlay.querySelector('img');im.src=shot.src;im.alt=shot.alt;setImageOpen(true);q('.cs-image-close').focus()}
 q('.cs-image-close').onclick=closeImage
 q('.cs-layer-back').onclick=()=>{const k=activeLayer;showStory();qa('.cs-layer')[k]?.focus()}
 q('.cs-prev').onclick=()=>render(current-1);q('.cs-next').onclick=()=>render(current+1)
 projectSelect.onchange=()=>render(Number(projectSelect.value))
 q('.cs-motion').onclick=()=>{paused=!paused;detail.classList.toggle('cs-paused',paused);const b=q('.cs-motion');b.querySelector('path').setAttribute('d',paused?'M9 5l11 7-11 7z':'M9 5v14M15 5v14');b.setAttribute('aria-pressed',String(paused));b.setAttribute('aria-label',paused?'Play case study animations':'Pause case study animations')}
 q('.cs-back').onclick=q('.cs-close').onclick=()=>detail.close()
 detail.addEventListener('cancel',e=>{if(!q('.cs-image-overlay').hidden){e.preventDefault();closeImage()}})
 detail.addEventListener('close',()=>{setImageOpen(false);document.getElementById('view').focus({preventScroll:true})})
 return {async open(i){await cssReady;chapter=1;render(i);detail.showModal();q('.cs-close').focus({preventScroll:true});animate()}}
}
