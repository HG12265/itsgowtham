;(()=>{
const room=document.getElementById('achievements')
if(!room)return
const entries=[
// category, title, organizer, date, recognition, description, original filename
[0,"TechSpark ’26 — Paper Presentation","AVS Arts & Science College, Omalur","TechSpark 2026","1st Prize","State-level technical paper presentation.","symposium-techspark-paper-presentation-1st.jpeg"],
[0,"TechSpark ’26 — Technical Quiz","AVS Arts & Science College, Omalur","TechSpark 2026","1st Prize","State-level competition in computer science fundamentals, algorithms and technical problem solving.","symposium-techspark-quiz-1st.jpeg"],
[0,"ELECTRONOVA ’26 — Circuit Cracker","Mahendra Institute of Technology · IEEE","11 September 2026","1st Prize","National-level technical symposium circuit logic and problem-solving event.","symposium-electronova-circuit-cracker-1st.jpeg"],
[0,"NEXORA 2K26 — Vision Vault","Vivekanandha Arts and Science College, Sankagiri","30 September 2026","2nd Prize","Technical symposium presentation and innovation event.","symposium-nexora-vision-vault-2nd.jpeg"],
[0,"ZENTRIX ’2K26 — Paper Presentation","The Kavery Engineering College","25 September 2026","2nd Prize","National-level technical paper presentation.","symposium-zentrix-paper-presentation-2nd.jpeg"],
[0,"TechSpark ’26 — Web Designing","AVS Arts & Science College, Omalur","TechSpark 2026","3rd Prize","State-level timed responsive web design competition.","symposium-techspark-web-designing-3rd.jpeg"],
[1,"The Joy of Computing using Python","NPTEL · IIT Madras","Jan – Apr 2026 · 12 weeks","Elite · 65%","National-level course in Python, computational thinking and algorithm design.","nptel-python-elite.jpg"],
[1,"Oracle Cloud Infrastructure 2023 Certified Foundations Associate","Oracle University","7 March 2024","Certified Associate","Foundational knowledge of cloud architecture, compute, networking, storage and security.","oracle-cloud-infrastructure-associate.jpg"],
[1,"Introduction to Cyber Security","Infosys Springboard","11 August 2024","Course Completion","Cybersecurity fundamentals and digital threat landscapes.","infosys-intro-cyber-security.jpg"],
[1,"Identity Governance and Administration","Infosys Springboard","31 August 2024","Course Completion","Identity, access management and compliance governance.","infosys-identity-governance.jpg"],
[1,"Ethical Hacker: Risk Assessment","Infosys Springboard","9 September 2024","Course Completion","Ethical hacking methodology and risk assessment.","infosys-ethical-hacker-risk-assessment.jpg"],
[1,"Cyber Security Audits","Infosys Springboard","9 September 2024","Course Completion","Security compliance auditing and access-control verification.","infosys-cyber-security-audits.jpg"],
[1,"Security Standards and Regulations","Infosys Springboard","19 September 2024","Course Completion","Security standards, regulatory compliance and data protection.","infosys-security-standards-regulations.jpg"],
[1,"One-Day Workshop on Android Application Development","AVS Arts & Science College, Omalur","13 August 2024","Workshop Participation","Hands-on Android application development workshop.","workshop-android-application-development.jpeg"],
[2,"University Website – Department Page Modification","Periyar University, Salem","12 May – 29 June 2026","Academic Internship Completion","Dynamic department content management solution using Next.js, Node.js and SQL.","periyar-university-web-internship.png"],
[2,"Full Stack Developer Internship Training","Tech S-Cube, Salem","1 – 17 June 2026","Best Award · Excellent","Hands-on full-stack developer training and project implementation.","tech-s-cube-fullstack-developer-internship.jpeg"],
[2,"Internship Training in Web Development","Optimus Technocrates (India), Salem","16 – 30 December 2023","Internship Completion","Practical web development training.","optimus-web-development-internship.jpeg"],
[3,"Smart India Hackathon (SIH) – 2025 (கனவு பாதை)","Shri Sakthikailassh College & Heartfulness Institute","SIH 2025 · World Students’ Day","Participation","Hackathon collaboration and prototyping.","smart-india-hackathon-sih-2025.jpeg"],
[3,"AURVEXX 2026 — National Hackathon","Excel Engineering College","9 October 2026","Participation","National hackathon organized by the M.Tech CSE department and Code Crafters Club.","aurvexx-2026-hackathon-excel-college.jpeg"],
[3,"District Level Neighbourhood Youth Parliament 2024","Nehru Yuva Kendra Salem & NSS AVS College","5 March 2024","Participation","District-level youth parliament and civic leadership event.","district-youth-parliament-2024.jpeg"]
]
const q=s=>room.querySelector(s), filters=[...room.querySelectorAll('[data-collection]')]
const preview=q('#credentialPreview'),dialog=document.getElementById('credentialDialog')
const fullLink=dialog.querySelector('#credentialOriginal'),fullImage=dialog.querySelector('#credentialFullImage')
const source='https://itsgowtham.vercel.app/'
const file=e=>'credential-'+e[6].replace(/\.[^.]+$/,'.webp')
const pages=filters.map((_,i)=>entries.filter(e=>e[0]===i))
const cover=q('.hb-cover'),spread=q('.hb-spread'),frame=q('.credential-frame'),art=q('.hb-art')
const mobile=matchMedia('(max-width:740px),(max-aspect-ratio:4/5)'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
let category=1,index=0,loaded=false,leaf
const group=()=>pages[category]
const num=n=>String(n).padStart(2,'0')
const animated=()=>!reduce.matches&&!document.body.classList.contains('paused')
function copyPage(page){
 const clone=page.cloneNode(true)
 clone.style.padding=getComputedStyle(page).padding
 clone.inert=true
 clone.querySelectorAll('[id]').forEach(el=>{el.dataset.copy=el.id;el.removeAttribute('id')})
 clone.classList.add('hb-copy')
 return clone
}
function turn(d){
 const [left,right]=spread.children
 const phone=mobile.matches
 const out=phone||d>0?right:left, incoming=d>0?left:right
 const old=copyPage(out)
 old.style.left=phone||d<0?'0':'50%'
 if(phone){old.style.top=right.offsetTop+'px';old.style.height=right.offsetHeight+'px'}
 const layers=[old],animations=[]
 function play(el,frames,ms){
  const a=el.animate(frames,{duration:ms,easing:'cubic-bezier(.4,.04,.22,1)',fill:'both'})
  animations.push(a)
  return a
 }
 if(!phone){
  const under=copyPage(incoming)
  under.style.left=d>0?'0':'50%'
  spread.append(under);layers.push(under)
 }
 spread.append(old)
 const finish=()=>{animations.forEach(a=>a.cancel());layers.forEach(l=>l.remove())}
 leaf=finish
 if(phone){
  const edge=d>0?'left':'right'
  old.style.transformOrigin=edge+' center'
  play(right,[{opacity:.35,transform:'scale(.97)'},{opacity:1,transform:'none'}],450)
  play(old,[{transform:'perspective(920px) rotateY(0deg)',opacity:1},{transform:'perspective(920px) rotateY('+(-d*55)+'deg)',opacity:.88,offset:.65},{transform:'perspective(920px) rotateY('+(-d*90)+'deg)',opacity:0}],460).onfinish=finish
 }else{
  old.style.transformOrigin=d>0?'left':'right'
  incoming.style.transformOrigin=d>0?'right':'left'
  const face=(angle,z)=>({transform:'translateZ('+z+'px) rotateY('+angle+'deg)'})
  play(old,[face(0,2),face(-d*90,6),face(-d*180,2)],720)
  play(incoming,[face(d*180,2),face(d*90,6),face(0,2)],720).onfinish=finish
 }
 const shade=document.createElement('div')
 shade.className='hb-shadow';old.append(shade)
 play(shade,[{opacity:0},{opacity:.9},{opacity:0}],phone?650:720)
}
function render(direction=0){
 const e=group()[index],motion=direction&&animated()&&!dialog.open
 leaf?.();leaf=null
 art.getAnimations().forEach(a=>a.cancel())
 if(motion)turn(direction)
 filters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===category)))
 q('#credentialTitle').textContent=e[1]
 q('#credentialMeta').textContent=e[2]
 q('#credentialReward').textContent=e[4]+'  ·  '+e[3]
 q('#credentialCount').textContent=num(index+1)+' / '+num(group().length)
 art.style.backgroundPosition=(category%2*100)+'% '+(category>1?100:0)+'%'
 frame.setAttribute('aria-label','View certificate: '+e[1])
 preview.alt=e[1]
 if(loaded){
  preview.style.visibility="hidden"
  const fit=()=>{if(!preview.naturalWidth)return
   const r=preview.naturalWidth/preview.naturalHeight
   preview.parentElement.style.width='min(100cqw,'+(100*r)+'cqh)'
   preview.parentElement.style.aspectRatio=String(r)
   preview.style.visibility='visible'
  }
  preview.onload=fit;preview.src=file(e);if(preview.complete)fit()
 }
 if(motion){
  art.animate([{transform:'perspective(650px) rotateX(-38deg)',opacity:.3},{transform:'none',opacity:1}],{duration:360,delay:mobile.matches?0:direction>0?420:0,fill:'backwards',easing:'ease-out'})
 }
}
function step(d){index=(index+d+group().length)%group().length;render(d)}
filters.forEach((b,i)=>b.onclick=()=>{if(i===category)return;const d=Math.sign(i-category);category=i;index=0;render(d)})
room.querySelectorAll('[data-credential-step]').forEach(b=>b.onclick=()=>step(Number(b.dataset.credentialStep)))
const input=q('.hb-find input'),results=q('#hb-results')
function search(){
 const matches=entries.filter(e=>e.slice(1,6).join(' ').toLowerCase().includes(input.value.trim().toLowerCase()))
 results.replaceChildren(...matches.map(e=>{
  const b=document.createElement('button');b.textContent=e[1]+' · '+e[2]
  b.onclick=()=>{category=e[0];index=group().indexOf(e);input.value='';results.hidden=true;render(1);frame.focus({preventScroll:true})}
  return b
 }))
 if(!matches.length)results.textContent='No matching credentials'
 results.hidden=false
}
input.oninput=input.onclick=search
q('.hb-find').onfocusout=e=>{if(!e.currentTarget.contains(e.relatedTarget))results.hidden=true}
room.onkeydown=e=>{
 if(e.target.closest('.hb-find')){
  if(e.key==='Escape'){results.hidden=true;input.focus()}
  if(e.target===input&&['ArrowDown','Enter'].includes(e.key)){e.preventDefault();if(results.hidden)search();results.firstElementChild?.focus()}
  return
 }
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
}
// Native vertical scrolling remains available on the book; swipe horizontally to turn pages.
let start,suppressClick=false
cover.addEventListener('pointerdown',e=>{
 suppressClick=false
 start=e.isPrimary&&e.pointerType==='touch'?{x:e.clientX,y:e.clientY,id:e.pointerId}:null
},{passive:true})
cover.addEventListener('pointercancel',()=>{start=null},{passive:true})
cover.addEventListener('pointerup',e=>{
 if(!start||e.pointerId!==start.id)return
 const dx=e.clientX-start.x,dy=e.clientY-start.y
 start=null
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6){suppressClick=true;step(dx>0?-1:1)}
},{passive:true})
cover.addEventListener('click',e=>{if(suppressClick&&e.detail){suppressClick=false;e.preventDefault();e.stopImmediatePropagation()}},true)
const zoom=dialog.querySelector('.hb-zoom'),[minus,reset,plus]=dialog.querySelectorAll('button')
let scale=1
const article=dialog.querySelector('article')
const nav=document.createElement('div')
nav.className='hb-browse'
nav.innerHTML='<button aria-label="Previous certificate">←</button><strong aria-live="polite"></strong><button aria-label="Next certificate">→</button>'
article.append(nav)
function show(d=0){
 const e=group()[index]
 dialog.querySelector('h3').textContent=e[1]
 dialog.querySelector('.credential-dialog-meta').textContent=e[2]+' · '+e[3]
 dialog.querySelector('.credential-dialog-award').textContent=e[4]
 dialog.querySelector('.credential-dialog-description').textContent=e[5]
 dialog.querySelector('.credential-dialog-bar strong').textContent=filters[category].firstChild.textContent.trim()
 fullImage.src=file(e);fullImage.alt='Original certificate image: '+e[1]
 fullLink.href=e[6]==='nptel-python-elite.jpg'?source+'assets/NPTEL26CS84S46490101104522103.pdf':source+'certificates/'+e[6]
 fullLink.textContent='Open original ↗'
 nav.querySelector('strong').textContent=q('#credentialCount').textContent
 if(!dialog.open)dialog.showModal()
 resize(1);article.scrollTop=0
 if(animated()){
  fullImage.getAnimations().forEach(a=>a.cancel())
  fullImage.animate([{opacity:.2,transform:'translateX('+d*18+'px) scale(.95)'},{opacity:1,transform:'none'}],{duration:290,easing:'ease-out'})
 }
}
function browse(d){step(d);show(d)}
nav.firstChild.onclick=()=>browse(-1);nav.lastChild.onclick=()=>browse(1)
frame.onclick=q('#openCredential').onclick=()=>show()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onkeydown=e=>{
 if(scale===1&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();browse(e.key==='ArrowLeft'?-1:1)}
}
let drag
zoom.onpointerdown=e=>{if(e.isPrimary){drag=[e.clientX,e.clientY,zoom.scrollLeft,zoom.scrollTop];zoom.setPointerCapture(e.pointerId)}}
zoom.onpointermove=e=>{if(drag&&scale>1){zoom.scrollLeft=drag[2]+drag[0]-e.clientX;zoom.scrollTop=drag[3]+drag[1]-e.clientY}}
zoom.onpointercancel=()=>drag=null
zoom.onpointerup=e=>{
 if(!drag)return
 const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=null
 if(scale===1&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)browse(dx>0?-1:1)
}
fullImage.draggable=false
zoom.ondblclick=()=>resize(scale===1?2:1)
function resize(n){
 scale=Math.max(1,Math.min(4,n));minus.disabled=scale===1;plus.disabled=scale===4
 zoom.classList.toggle("magnified",scale>1)
 reset.textContent=scale*100+'%'
 fullImage.style.width=fullImage.style.height=reset.textContent
 zoom.scrollLeft=(zoom.scrollWidth-zoom.clientWidth)/2;zoom.scrollTop=(zoom.scrollHeight-zoom.clientHeight)/2
}
minus.onclick=()=>resize(scale-.5);plus.onclick=()=>resize(scale+.5);reset.onclick=dialog.onclose=()=>resize(1)
resize(1);render()
new IntersectionObserver(([e],observer)=>{if(e.isIntersecting){loaded=true;observer.disconnect();room.classList.add('hb-ready');render()}},{rootMargin:'180px'}).observe(room)
})()
