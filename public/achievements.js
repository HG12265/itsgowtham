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
const select=q('#credentialSelect'), preview=q('#credentialPreview'), title=q('#credentialTitle'), description=q('#credentialMeta'), reward=q('#credentialReward'), count=q('#credentialCount'), dialog=document.getElementById('credentialDialog')
const fullLink=dialog.querySelector('#credentialOriginal'), fullImage=dialog.querySelector('#credentialFullImage')
const source='https://itsgowtham.vercel.app/'
let category=0,index=0,loaded=false
const group=()=>entries.filter(e=>e[0]===category)
const file=e=>'credential-'+e[6].replace(/\.[^.]+$/,'.webp')
function render(){
 const list=group(),e=list[index]
 title.textContent=e[1];description.textContent=e[2]+' · '+e[3];reward.textContent=e[4]
 count.textContent=String(index+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0')
 select.value=String(index)
 preview.alt='Certificate: '+e[1]
 if(loaded)preview.src=file(e)
 q('.credential-frame').setAttribute('aria-label','View certificate: '+e[1])
}
function choose(c){
 category=c;index=0;filters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===c)))
 select.replaceChildren(...group().map((e,i)=>new Option(e[1],String(i))))
 render()
}
function step(d){index=(index+d+group().length)%group().length;render()}
filters.forEach((b,i)=>b.addEventListener('click',()=>choose(i)))
select.addEventListener('change',()=>{index=Number(select.value);render()})
room.querySelectorAll('[data-credential-step]').forEach(b=>b.addEventListener('click',()=>step(Number(b.dataset.credentialStep))))
const open=()=>{const e=group()[index];dialog.querySelector('h3').textContent=e[1];dialog.querySelector('.credential-dialog-meta').textContent=e[2]+' · '+e[3];dialog.querySelector('.credential-dialog-award').textContent=e[4];dialog.querySelector('.credential-dialog-description').textContent=e[5];fullImage.src=file(e);fullImage.alt='Original certificate image: '+e[1];fullLink.href=e[6]==='nptel-python-elite.jpg'?source+'assets/NPTEL26CS84S46490101104522103.pdf':source+'certificates/'+e[6];fullLink.textContent=e[6]==='nptel-python-elite.jpg'?'Open original PDF':'Open original image';dialog.showModal()}
q('.credential-frame').addEventListener('click',open)
q('#openCredential').addEventListener('click',open)
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
choose(0)
new IntersectionObserver(([e],observer)=>{room.classList.toggle('inView',e.isIntersecting);if(e.isIntersecting&&!loaded){loaded=true;room.classList.add('art-loaded');render()}},{rootMargin:'150px'}).observe(room)
})()
