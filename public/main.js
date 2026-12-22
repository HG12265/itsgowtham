const $=s=>document.querySelector(s), body=document.body, menu=$('.menu'), nav=$('nav')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
let timeout
document.addEventListener('click',e=>{
 if(!e.target.closest('.menu')) toggle(false)
 let a=e.target.closest('a')
 if(!a||!a.hash||a.hash==="#home"||a.hash==="#about"||a.hash==="#projects"||a.hash==="#skills"||a.hash==="#achievements"||a.hash==="#journey"||a.hash==="#contact")return
 e.preventDefault()
 let out=$('output')
 out.textContent=({'#resume':'Resume','#contact':'Contact details','#github':'GitHub profile','#linkedin':'LinkedIn profile','#email':'Email','#projects':'Projects','#about':'About','#skills':'Skills'})[a.hash]+' coming soon'
 out.classList.add('show');clearTimeout(timeout);timeout=setTimeout(()=>out.classList.remove('show'),2000)
})
onkeydown=e=>{if(e.key==='Escape'){toggle(false);$('output').classList.remove('show')}}
// Keep native scrolling on the compositor. Suspend only decorative work while moving.
let scrolling=false,modalOpen=false,scrollTimer
function motionChanged(){document.dispatchEvent(new Event('portfolio:motion'))}
function setScrolling(next){
 if(scrolling===next)return
 scrolling=next
 document.documentElement.classList.toggle('is-scrolling',next)
 motionChanged()
}
addEventListener('scroll',()=>{
 setScrolling(true)
 clearTimeout(scrollTimer)
 scrollTimer=setTimeout(()=>setScrolling(false),130)
},{passive:true})
function updateModalState(){
 const next=!!document.querySelector('dialog[open]')
 if(modalOpen===next)return
 modalOpen=next
 document.documentElement.classList.toggle('modal-open',next)
 motionChanged()
}
const modalObserver=new MutationObserver(updateModalState)
document.querySelectorAll('dialog').forEach(el=>modalObserver.observe(el,{attributes:true,attributeFilter:['open']}))
document.addEventListener('visibilitychange',()=>{
 document.documentElement.classList.toggle('page-hidden',document.hidden)
 motionChanged()
})
const decorativeMotion=()=>!stopped&&!scrolling&&!modalOpen&&!document.hidden
// Coalesce high-frequency pointer events into at most one transform per frame.
function nextFrame(fn){
 let frame=0,latest
 const run=(...args)=>{latest=args;if(!frame)frame=requestAnimationFrame(()=>{frame=0;fn(...latest)})}
 run.cancel=()=>{cancelAnimationFrame(frame);frame=0}
 return run
}
const lines=['const developer = {','  name: "Gowtham",','  role: "Full Stack Developer",','  stack: [','    "React", "Node.js",','    "Python", "MySQL"','  ]','};','']
const full=lines.join('\n')
let previous=-1
const codePanel=$('.code')
function type(n){
 if(previous===n)return
 previous=n
 let part=full.slice(0,n).split('\n')
 codePanel.innerHTML=part.map((line,i)=>'<div class="line '+(i===part.length-1?'cursor':'')+'">'+line.replace(/"[^"]*"?/g,t=>'<em>'+t+'</em>').replace('const','<span>const</span>')+'</div>').join('')
}
const rig=$('.rig'),canvas=$('canvas'),ctx=canvas.getContext('2d'),pause=$('.pause')
let stopped=matchMedia('(prefers-reduced-motion: reduce)').matches,t=0,last=0,w,h,mx=0,my=0
function tilt(x,y){
 if(!decorativeMotion())return
 mx=x;my=y
 rig.style.setProperty('--x',5-y*7+'deg');rig.style.setProperty('--y',-12+x*9+'deg')
}
const tiltFrame=nextFrame(tilt)
addEventListener('pointermove',e=>{
 if(visible&&decorativeMotion()&&e.pointerType==='mouse'&&!e.target.closest('.bar'))tiltFrame(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1)
},{passive:true})
document.documentElement.onpointerleave=()=>{tiltFrame.cancel();tilt(0,0)}
const stars=Array.from({length:72},()=>[Math.random(),Math.random(),Math.random()])
let mobile,visible=false,frameId
function resize(){
 const nextMobile=$('main').offsetWidth<$('.stage').offsetWidth*1.3
 const width=document.documentElement.clientWidth,height=$(".hero").offsetHeight
 const d=Math.min(1.25,devicePixelRatio,1900/width,Math.sqrt(1600000/(width*height)))
 const pixelsW=Math.max(1,Math.round(width*d)),pixelsH=Math.max(1,Math.round(height*d))
 if(width===w&&height===h&&nextMobile===mobile&&canvas.width===pixelsW&&canvas.height===pixelsH)return
 mobile=nextMobile;w=width;h=height
 canvas.width=pixelsW;canvas.height=pixelsH;ctx.setTransform(pixelsW/w,0,0,pixelsH/h,0,0);paint()
}
function paint(){
 ctx.clearRect(0,0,w,h)

 let base=mobile?h*.55:0, height=h-base
 ctx.save();ctx.translate(0,base);ctx.scale(w/1600,height/900);ctx.globalCompositeOperation='lighter'
 let a=Math.sin(t*.85)*34+my*14,b=Math.cos(t*.77)*38,c=Math.sin(t*.58)*25
 for(let i=-14;i<=14;i+=mobile?2:1){
 let j=i/14, k=Math.abs(i),path=new Path2D()
 path.moveTo(-50,795+j*44+a)
 path.bezierCurveTo(180,754-125*j+b,175,660+135*j+a,410,712+40*j+c)
 path.bezierCurveTo(635,760-78*j+b,665,260+85*j+a,935,330+75*j+b)
 path.bezierCurveTo(1220,404-180*j+c,1330,485+250*j+b,1660,172+140*j+a)
 ctx.strokeStyle='rgba(255,0,36,'+(k===0?1:.68-.024*k)+')';ctx.lineWidth=k===0?4:1.25;ctx.stroke(path)
 if(k===0){
 for(let width of [9,19,40,85]){ctx.lineWidth=width;ctx.strokeStyle='rgba(220,0,24,'+(2.7/width)+')';ctx.stroke(path)}
 ctx.lineWidth=1.65;ctx.strokeStyle='#ff8596';ctx.stroke(path);ctx.setLineDash([100,420]);ctx.lineDashOffset=-t*125;ctx.strokeStyle='#ffd5da';ctx.stroke(path);ctx.setLineDash([])
 }
 }
 for(let [x,y,r] of stars){
 let X=x*1600+12*Math.sin(t+x*7)+mx*12,Y=(y*900-t*(5+r*10)%900+900)%900
 ctx.globalAlpha=(.6+.4*Math.sin(t*1.7+r*70))*(X<700&&Y<650?.18:1)
 ctx.beginPath();ctx.arc(X,Y,r*2.25,0,7);ctx.fillStyle='#ff2042';ctx.fill()
 }
 ctx.restore()
}
function frame(now){
 frameId=0
 if(!decorativeMotion()||!visible)return
 if(now-last>31){
 t+=Math.min(.06,(now-last)/1000);last=now;paint()
 const progress=t%18
 type(progress<2.5?Math.floor(full.length*progress/2.5):full.length)
 }
 frameId=requestAnimationFrame(frame)
}
function schedule(){
 cancelAnimationFrame(frameId);frameId=0
 if(visible&&decorativeMotion()){last=performance.now();frameId=requestAnimationFrame(frame)}
}
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting
 schedule()
}).observe($('.hero'))
document.addEventListener('portfolio:motion',schedule)
function state(){
 body.classList.toggle('paused',stopped);pause.textContent=stopped?'▶':'Ⅱ'
 pause.setAttribute('aria-label',stopped?'Play animations':'Pause animations')
 if(stopped)type(full.length)
 motionChanged()
}
pause.onclick=()=>{stopped=!stopped;body.classList.add('playing');state()}
new ResizeObserver(resize).observe($('.hero'));resize();state()
const motionObserver=new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.classList.toggle('inView',entry.isIntersecting)
})
document.querySelectorAll('.hero,#about,#projects,#skills,#journey,#achievements,#contact').forEach(el=>motionObserver.observe(el))
for(const panel of document.querySelectorAll('.caseStudy .story,#skillInfo article')){
 panel.tabIndex=0
 const modal=panel.closest('dialog')
 modal.addEventListener('keydown',event=>{
  if(!event.target.closest('form')||event.altKey||event.metaKey||event.ctrlKey)return
  const page=panel.clientHeight*.85
  const delta={ArrowDown:48,ArrowUp:-48,PageDown:page,PageUp:-page,End:panel.scrollHeight,Home:-panel.scrollHeight}[event.key]
  if(delta){event.preventDefault();panel.scrollTop+=delta}
 })
}
