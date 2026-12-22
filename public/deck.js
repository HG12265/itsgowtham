;(()=>{
const area=$('#skills'),board=$('.keyboard'),info=$('#skillInfo'),keys=[]
const artwork=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return
 area.style.setProperty('--deck-image','url("/deck.webp")')
 artwork.disconnect()
},{rootMargin:'750px 0px'})
artwork.observe(area)
const groups=[
 ['Programming','Core general-purpose language foundation for backend logic and tooling.'],
 ['Frontend Development','Component interfaces, semantic structure, and responsive visual styling.'],
 ['Backend Development','Server runtimes, web frameworks, and structured API communication.'],
 ['Databases','Relational schemas and flexible document-oriented data persistence.'],
 ['Development & Deployment','Version control, collaborative workflows, containerization, and hosting.']
].map(([title,copy],i)=>{
 const group=document.createElement('div')
 group.className='keyGroup';group.setAttribute('role','group');group.setAttribute('aria-label',title)
 group.innerHTML='<h3><span>0'+(i+1)+'</span> '+title+'</h3>'
 board.append(group);return {group,title,copy}
})
// Artwork coordinates for each independently movable key and its phone icon.
const caps=[
 [0,'Python',271,267,233,145,396,300,56,'Write backend logic and automate data processing.'],
 [1,'React.js',576,267,183,145,675,299,60,'Build reusable interface components and manage their state.', 'React'],
 [1,'Next.js',787,267,197,145,883,299,56,'Organize React pages with file-based routing.'],
 [1,'HTML',997,267,202,145,1094,300,54,'Give pages semantic structure with headings, links and forms.'],
 [1,'CSS',1202,267,199,145,1309,300,54,'Style responsive layouts and animate interactive elements.'],
 [2,'Node.js',234,447,279,131,375,480,54,'Run JavaScript services and handle asynchronous requests.'],
 [2,'Express.js',526,447,238,131,653,480,64,'Route HTTP requests and share middleware between endpoints.','Express'],
 [2,'FastAPI',779,447,241,131,911,480,56,'Define Python API endpoints with typed inputs.'],
 [2,'RESTful APIs',1036,447,391,131,1254,480,80,'Connect clients and servers through resources, HTTP methods and status codes.'],
 [3,'MySQL',192,618,202,137,305,650,54,'Model relational data and query linked records with SQL.'],
 [3,'MongoDB',414,618,198,137,530,650,52,'Store and query changing data structures as documents.'],
 [4,'Git',653,618,170,137,750,650,54,'Track changes and merge work across branches.'],
 [4,'GitHub',841,618,186,137,957,650,52,'Share repositories and review code changes.'],
 [4,'Docker',1047,618,189,137,1159,650,68,'Package applications and their dependencies in containers.'],
 [4,'cPanel',1258,618,211,137,1376,650,68,'Manage hosting, domains and deployment files.']
]
const reduced=()=>stopped||matchMedia('(prefers-reduced-motion: reduce)').matches
let timer
function light(key,duration,delay){
 const overlay=key.lastElementChild
 overlay.getAnimations().forEach(a=>a.cancel())
 overlay.animate([{opacity:0},{opacity:1},{opacity:0}],{duration,delay})
}
caps.forEach(([g,name,x,y,w,h,cx,cy,iw,description,alias],i)=>{
 const {group,title,copy}=groups[g],key=document.createElement('button')
 key.className='deckKey';key.setAttribute('aria-label',name)
 key.style.cssText='left:'+(x-80)/15.12+'%;top:'+(y-205)/6.5+'%;width:'+w/15.12+'%;height:'+h/6.5+'%;--bg:'+167200/w+'% '+94100/h+'%;--pos:'+100*x/(1672-w)+'% '+100*y/(941-h)+'%;--iw:'+iw/50+';--icon:'+(.56*(iw/2-cx))+'px '+(.56*(25-cy))+'px;--is:936.32px 526.96px'
 key.innerHTML='<span class="cap"><i></i><strong>'+name+'</strong></span><span class="key-light" aria-hidden="true"></span>'
 group.append(key);keys.push(key)
 key.onclick=()=>{
 clearTimeout(timer)
 if(!reduced()){
 const x=key.offsetLeft,y=key.offsetTop,width=board.offsetWidth
 const delays=keys.map(k=>Math.hypot(k.offsetLeft-x,k.offsetTop-y)/width*370)
 keys.forEach((k,j)=>light(k,390,delays[j]))
 }
 const article=info.querySelector('article')
 article.innerHTML='<small>0'+(g+1)+' / '+title+'</small><h3 id="keyTitle">'+name+'</h3><p>'+description+'</p><p>'+copy+'</p>'
 const matches=records.map((r,j)=>({r,j})).filter(({r})=>{
 if(g===4&&/Git/.test(name))return r[5]?.includes('github.com/')
 return Object.values(r[6]).join(', ').toLowerCase().includes((alias||name).toLowerCase())
 })
 if(matches.length){
 article.insertAdjacentHTML('beforeend','<h4>Related projects</h4>')
 matches.forEach(({r,j})=>{
 const link=document.createElement('button')
 link.innerHTML='<img loading="lazy" decoding="async" alt="" src="'+r[7]+'"><span>'+r[0]+'</span> ↗'
 link.onclick=()=>{$('#projects').dispatchEvent(new CustomEvent('chooseproject',{detail:j}))}
 article.append(link)
 })
 }
 timer=setTimeout(()=>{if(!info.open&&area.getBoundingClientRect().top<innerHeight){info.showModal();article.scrollTop=0}},reduced()?0:380)
 }
})
info.onclick=e=>{if(e.target===info)info.close()}
const tiltBoard=nextFrame((x,y)=>{
 if(!decorativeMotion()||innerWidth<761)return
 const b=board.parentNode.getBoundingClientRect()
 board.style.transform='rotateX('+(0.5-(y-b.top)/b.height)*5+'deg) rotateY('+((x-b.left)/b.width-.5)*6+'deg)'
})
board.onpointermove=e=>{if(e.pointerType==='mouse'&&decorativeMotion())tiltBoard(e.clientX,e.clientY)}
board.onpointerleave=()=>{tiltBoard.cancel();board.style.transform=''}
board.onkeydown=e=>{
 const idx=keys.indexOf(e.target)
 if(idx<0||!e.key.startsWith('Arrow'))return
 e.preventDefault()
 const a=e.target.getBoundingClientRect()
 const dx=k=>k.getBoundingClientRect().left+k.offsetWidth/2-a.left-a.width/2
 const dy=k=>k.getBoundingClientRect().top-a.top
 const score=k=>Math.abs(dx(k))+Math.abs(dy(k))*2
 const next=keys.filter(k=>e.key==='ArrowUp'?dy(k)<-30:e.key==='ArrowDown'?dy(k)>30:Math.abs(dy(k))<30&&(e.key==='ArrowLeft'?dx(k)<-20:dx(k)>20)).sort((p,q)=>score(p)-score(q))[0]
 next?.focus()
}
// Reveal the keyboard once per visit, after the page settles. Avoid 15 live filter layers.
let ready=false,entered=false,entrance=[]
function reveal(){
 if(!ready||entered||!decorativeMotion())return
 entered=true
 entrance=[board.animate([{opacity:0,transform:'translateY(30px) rotateX(9deg)'},{opacity:1,transform:'none'}],{duration:550,easing:'ease-out'})]
 keys.forEach((k,j)=>light(k,420,j*40))
}
function cancelEntrance(){
 entrance.forEach(a=>a.cancel());entrance=[]
 keys.forEach(k=>k.lastElementChild.getAnimations().forEach(a=>a.cancel()))
}
new IntersectionObserver(([entry])=>{
 ready=entry.isIntersecting&&entry.intersectionRatio>=.12
 if(ready)reveal();else{entered=false;cancelEntrance()}
},{threshold:.12}).observe(area)
document.addEventListener('portfolio:motion',()=>{if(decorativeMotion())reveal();else cancelEntrance()})
})()
