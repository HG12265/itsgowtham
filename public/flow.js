(()=>{
const names=['Campus Placement Portal','Bharath Delight Foods','Department & Faculty Portal','Ph.D. Entrance Exam','Mentor–Mentee Portal','Guest Faculty Portal','PG Entrance & Counselling','LearnMate AI','LifeDrop AI','Computer Centre']
const root=$('#projects'),flow=$('.flow'),track=$('.track'),detail=$('.caseStudy'),input=$('#find'),list=$('#matches')
const N=records.length,num=i=>String(i+1).padStart(2,'0')
const button=(parent,cls,label,fn)=>{
 const el=document.createElement('button')
 el.className=cls;if(label)el.setAttribute('aria-label',label);el.onclick=fn;parent.append(el);return el
}
let current=0,swiped=false,drag=null
const slides=records.map((r,i)=>{
 const el=button(flow,'slide',names[i],e=>{
 if(swiped&&e.detail)return
 if(i===current)openDetail();else show(i)
 })

 const img=new Image();img.decoding="async";img.alt=names[i]+' screenshot';img.draggable=false;el.append(img);return el
})
const numbers=names.map((name,i)=>{
 const el=button(track,'',num(i)+' '+name,()=>show(i))
 el.textContent=num(i);el.title=name;return el
})
let nearby=false
function loadSlide(j){
 const img=slides[j].firstChild
 if(img.hasAttribute('src'))return
 img.src=records[j][7]
 slides[j].style.setProperty('--shot','url('+img.src+')')
}
new IntersectionObserver(([entry])=>{
 nearby=entry.isIntersecting
 if(nearby)for(const offset of [0,1,-1])loadSlide((current+offset+N)%N)
},{rootMargin:'650px 0px'}).observe(root)
function show(i){
 current=(i+N)%N
 slides.forEach((el,j)=>{
 let d=(j-current+N)%N;if(d>N/2)d-=N
 if(nearby&&Math.abs(d)<=1)loadSlide(j)
 el.style.setProperty('--pos',Math.max(-2,Math.min(2,d)))
 el.classList.toggle('center',d===0);el.classList.toggle('far',Math.abs(d)>1)
 el.inert=Math.abs(d)>1;el.tabIndex=d===0?0:-1
 if(j===current)numbers[j].setAttribute('aria-current','true');else numbers[j].removeAttribute('aria-current')
 })
 track.style.setProperty('--fill',current*100/(N-1)+'%')
 $('#ordinal').textContent=num(current)+' / '+N
 $('#selected').textContent=names[current]
 if(!stopped)$('.selection div').animate([{opacity:.2,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:380})
}
function openDetail(){
 const [title,role,summary,text,url,git,stack,shot]=records[current]
 $('.story').innerHTML='<img src="'+shot+'" alt="'+names[current]+' screenshot"><article><h4>'+role+'</h4><h3 id="caseTitle">'+title+'</h3><p>'+summary+'</p><div class="actions">'+(url?'<a class="btn primary" href="'+url+'" target="_blank" rel="noopener">Live site ↗</a>':'<span>Campus network only</span>')+'<a class="btn" href="'+git+'" target="_blank" rel="noopener">GitHub ↗</a></div><h4 style="margin-top:28px">Tech stack</h4><dl>'+Object.entries(stack).map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl><p>'+text+'</p></article>'
 detail.showModal();detail.querySelector(".story").scrollTop=0
}
detail.onclick=e=>{const r=detail.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)detail.close()}
$('#view').onclick=openDetail
root.querySelectorAll('.step').forEach((b,j)=>b.onclick=()=>show(current+(j?1:-1)))
const toggleButton=$('#drop')
function setResultsOpen(open){
 list.hidden=!open
 toggleButton.setAttribute('aria-expanded',String(open))
}
function closeSearch(){setResultsOpen(false);input.value=''}
function search(){
 const q=input.value.trim().toLowerCase()
 list.replaceChildren();setResultsOpen(true)
 records.forEach((r,i)=>{
 if(!(num(i)+' '+names[i]+' '+r[0]+' '+r[1]+' '+Object.values(r[6]).join(' ')).toLowerCase().includes(q))return
 const b=button(list,'',null,()=>{show(i);closeSearch();$('#view').focus({preventScroll:true})})
 b.innerHTML='<span>'+num(i)+'</span>'+names[i]
 if(current===i)b.setAttribute('aria-current','true')
 })
 if(!list.children.length)list.textContent='No matching projects'
}
input.oninput=input.onclick=search
toggleButton.onclick=()=>{if(list.hidden){input.focus();search()}else closeSearch()}
document.addEventListener('click',e=>{if(!e.target.closest('.finder'))closeSearch()})
$('.finder').addEventListener('focusout',e=>{if(!e.currentTarget.contains(e.relatedTarget)&&e.relatedTarget)closeSearch()})
document.addEventListener('keydown',e=>{
 if(root.getBoundingClientRect().bottom<innerHeight*.48||detail.open||$('dialog[open]')||root.getBoundingClientRect().top>innerHeight*.52)return
 if(e.target.closest('.finder')){
 if(e.key==='Escape'){closeSearch();input.focus()}
 if(e.target===input&&e.key==='Enter'){e.preventDefault();if(list.hidden)search();list.firstElementChild?.click()}
 if(['ArrowDown','ArrowUp'].includes(e.key)){
 e.preventDefault();if(list.hidden)search()
 const options=[...list.children],k=options.indexOf(e.target)
 options[k<0?0:(k+(e.key==='ArrowDown'?1:-1)+options.length)%options.length]?.focus()
 }
 return
 }
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
 e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1))
 if(track.contains(e.target))numbers[current].focus({preventScroll:true})
 }
})
flow.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;swiped=false;drag=e}
flow.onpointermove=e=>{
 if(drag&&drag.pointerId===e.pointerId){
 const x=e.clientX-drag.clientX
 if(Math.abs(x)>8){flow.setPointerCapture(e.pointerId);swiped=true}
 if(swiped&&!stopped)flow.style.translate=limit(x*.45,100)+'px'
 }else if(e.pointerType==='mouse'&&!stopped){
 const box=flow.getBoundingClientRect()
 flow.style.setProperty('--yaw',((e.clientX/innerWidth-.5)*6)+'deg')
 flow.style.setProperty('--pitch',((.5-(e.clientY-box.top)/box.height)*5)+'deg')
 }
}
flow.onpointerleave=()=>{flow.style.removeProperty('--yaw');flow.style.removeProperty('--pitch')}
flow.onpointerup=flow.onpointercancel=e=>{
 if(!drag)return
 const x=e.clientX-drag.clientX
 if(e.type==='pointerup'&&Math.abs(x)>35)show(current+(x<0?1:-1))
 if(swiped&&!stopped)flow.animate([{translate:flow.style.translate},{translate:'0px'}],{duration:280,easing:'ease-out'})
 flow.style.translate='';drag=null
}
root.addEventListener("chooseproject",e=>{show(e.detail);openDetail()})
show(0)
})()
