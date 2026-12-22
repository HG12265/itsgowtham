const about=$('#about'), card=$('.badge'), arm=$('.pendulum'), profile=$('dialog')
$('.more').onclick=()=>{profile.showModal();profile.scrollTop=0}
profile.querySelector("dl").after($(".bio p:not(.tag)").cloneNode(true))
profile.onclick=e=>{if(e.target===profile && !profile.matches(':hover'))profile.close()}
document.querySelectorAll('.chip').forEach((chip,i)=>{
 const item=chip.cloneNode(true);item.className=''
 if(i===2){item.querySelector('path').id='python2';item.querySelector('use').setAttribute('href','#python2')}
 if(i) $('.tools').append(document.createElement('i'))
 $('.tools').append(item)
})
// Rasterize the static glow separately from the moving highlight.
const ribbon=$('.ribbon'),ribbonGlow=document.createElementNS('http://www.w3.org/2000/svg','g')
ribbonGlow.setAttribute('class','ribbon-glow');ribbon.append(ribbonGlow)
for(let i=-12;i<=12;i++){
 let path=document.createElementNS('http://www.w3.org/2000/svg','path')
 path.setAttribute('d','M-40 '+(160+i*6)+' C220 '+(390-i*8)+' 130 '+(480+i*6)+' 520 600 S860 '+(825+i*5)+' 1170 760 S1410 '+(885-i*6)+' 1650 '+(705+i*3))
 path.setAttribute('opacity',i===12?1:.75-Math.abs(i)*.04)
 if(i===12){path.setAttribute('class','ribbon-tracer');ribbon.append(path)}else ribbonGlow.append(path)
}
let angle=-.14,omega=0,drag=null,active=false,lastTick=0,elapsed=0,raf=0,twist=0
const shadow=$('.shadow'),holder=$('.holder')
const limit=(n,m)=>Math.max(-m,Math.min(m,n))
function renderCard(){
 arm.style.transform='translateX(-50%) rotateZ('+angle+'rad) rotateY('+twist+'rad) rotateX(4deg)'
 shadow.style.transform='translateX('+Math.sin(-angle)*48+'%)'
}
function animate(now){
 raf=0
 let dt=Math.min(.035,(now-lastTick)/1000);lastTick=now
 if(!active||!decorativeMotion()||drag!==null)return
 elapsed+=dt
 const rest=-.09+.039*Math.sin(elapsed*1.65)
 omega+=(-21*Math.sin(angle-rest)-1.7*omega)*dt
 angle+=omega*dt
 twist+=(-.17+omega*.11-twist)*dt*6
 renderCard();raf=requestAnimationFrame(animate)
}
function startSwing(){
 if(raf||!active||!decorativeMotion()||drag!==null)return
 lastTick=performance.now();raf=requestAnimationFrame(animate)
}
function swingState(){if(!active||!decorativeMotion()){cancelAnimationFrame(raf);raf=0}else startSwing()}
document.addEventListener('portfolio:motion',swingState)
// Cache section positions on layout changes; never measure every section during a scroll frame.
const sections=[$('.hero'),...['about','projects','skills','journey','achievements','contact'].map(id=>document.getElementById(id))]
const navLinks=[...document.querySelectorAll('nav a')]
let lastSection,sectionOffsets=[],navFrame=0
function updateNav(){
 navFrame=0
 const line=scrollY+innerHeight*.48
 let index=0
 for(let i=1;i<sectionOffsets.length;i++)if(sectionOffsets[i]<=line)index=i;else break
 if(index===lastSection)return
 lastSection=index
 navLinks.forEach((a,i)=>{if(i===index)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
}
function queueNav(){if(!navFrame)navFrame=requestAnimationFrame(updateNav)}
function measureSections(){
 sectionOffsets=sections.map(node=>node.getBoundingClientRect().top+scrollY)
 queueNav()
}
addEventListener('scroll',queueNav,{passive:true})
addEventListener('resize',measureSections,{passive:true})
const geometryObserver=new ResizeObserver(measureSections)
sections.forEach(node=>geometryObserver.observe(node))
measureSections()
new IntersectionObserver(([entry])=>{if(entry.isIntersecting)about.classList.add('seen')}).observe(about)
new IntersectionObserver(([entry])=>{active=entry.isIntersecting;swingState()}).observe(holder)
pause.addEventListener('click',swingState)
let offset,prev,travel,holderBox
const renderFrame=nextFrame(renderCard)
function pointerAngle(e){
 const box=holderBox
 return Math.atan2(box.left+box.width/2-e.clientX,Math.max(35,e.clientY-box.top))
}
card.onpointerdown=e=>{
 if(drag!==null||e.button!==0)return
 card.setPointerCapture(e.pointerId);drag=e.pointerId;holderBox=holder.getBoundingClientRect();offset=angle-pointerAngle(e);prev=e.timeStamp;travel=0;omega=0
}
card.onpointermove=e=>{
 if(e.pointerId!==drag)return
 const next=limit(pointerAngle(e)+offset,innerWidth<821?.49:.66)
 travel+=Math.abs(next-angle)
 omega=limit((next-angle)*1000/Math.max(10,e.timeStamp-prev),2)
 angle=next;prev=e.timeStamp;twist=limit(-angle*.63,.42);renderFrame()
}
card.onpointerup=card.onpointercancel=card.onlostpointercapture=e=>{
 if(e.pointerId!==drag)return
 renderFrame.cancel();drag=null;holderBox=null;if(e.timeStamp-prev>80||e.type==='pointercancel')omega=0
 if(travel<.02&&e.type==='pointerup')omega=1.5
 if(stopped){angle=-.1;twist=-.17}
 renderCard();startSwing()
}
card.onclick=e=>{if(!e.detail){omega=1.7;startSwing()}}
card.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();omega=e.key==='ArrowLeft'?1.9:-1.9;startSwing()}}
renderCard()
