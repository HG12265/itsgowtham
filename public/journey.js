;(()=>{
 const area=document.getElementById('journey')
 if(!area)return
 const stages=[...area.querySelectorAll('.journey-stage')]
 const panels=stages.map(button=>document.getElementById(button.getAttribute('aria-controls')))
 let active=2
 function select(index,focus=false){
  active=(index+stages.length)%stages.length
  stages.forEach((button,i)=>{
   button.setAttribute('aria-pressed',String(i===active))
   panels[i].hidden=i!==active
  })
  if(focus)stages[active].focus({preventScroll:true})
 }
 for(const [i,button] of stages.entries()){
  button.addEventListener('click',()=>select(i))
  button.addEventListener('keydown',e=>{
   const target={ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:i-1,ArrowDown:i+1,Home:0,End:stages.length-1}[e.key]
   if(target===undefined||e.altKey||e.ctrlKey||e.metaKey)return
   e.preventDefault();select(target,true)
  })
  const tiltStage=nextFrame(x=>{
   if(!decorativeMotion())return
   const rect=button.getBoundingClientRect()
   button.style.setProperty('--tilt',((x-rect.left)/rect.width-.5)*10+'deg')
  })
  button.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&decorativeMotion())tiltStage(e.clientX)},{passive:true})
  button.addEventListener('pointerleave',()=>{tiltStage.cancel();button.style.removeProperty('--tilt')})
 }
 area.querySelectorAll('[data-direction]').forEach(button=>button.addEventListener('click',()=>select(active+Number(button.dataset.direction))))
 new IntersectionObserver(([entry])=>area.classList.toggle('inView',entry.isIntersecting)).observe(area)
})()
