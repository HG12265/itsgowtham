;(()=>{
const form=$('#messageForm'),status=$('#consoleStatus'),copy=$('#copyMail'),area=$('#contact')
const [git,linked,mail]=[...$('.social').querySelectorAll('a')].map(a=>a.cloneNode(true))
const address=mail.href.slice(7)
mail.lastChild.textContent=address
$('.mailRoute').prepend(mail)
for(const link of [git,linked]){
 link.insertAdjacentHTML('beforeend','<b aria-hidden="true">↗</b>')
 $('.routes').append(link)
}
copy.onclick=async()=>{
 try{
 await navigator.clipboard.writeText(address)
 status.textContent='Email copied'
 copy.classList.add('copied')
 setTimeout(()=>copy.classList.remove('copied'),1800)
 }catch{
 const r=document.createRange()
 r.selectNodeContents(mail.lastChild)
 getSelection().removeAllRanges();getSelection().addRange(r)
 status.textContent='Select Copy to save'
 }
}
const {sender,reply,note}=form.elements
form.oninput=()=>{
 note.setCustomValidity('')
 status.textContent=[sender,reply,note].some(f=>f.value)?'Editing':'Ready'
}
form.addEventListener('invalid',()=>status.textContent='Check fields',true)
form.onkeydown=e=>{
 if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();form.requestSubmit()}
}
const send=form.querySelector('button[type=submit]'),cap=$('.enterCap'),feedback=$('.dispatch')
let sending=false
form.onsubmit=async e=>{
 e.preventDefault()
 if(sending)return
 if(!note.value.trim()){note.setCustomValidity('Please enter a message.');note.reportValidity();return}
 const data={name:sender.value.trim(),email:reply.value.trim(),message:note.value.trim(),website:form.elements.website.value}
 sending=true
 send.disabled=cap.disabled=true
 for(const f of [sender,reply,note])f.readOnly=true
 status.textContent='Sending'
 feedback.textContent='Sending via Web3Forms…'
 if(!stopped)cap.animate([{translate:'0 0'},{translate:'0 9px'},{translate:'0 0'}],{duration:330})
 try{
  const controller=new AbortController()
  const timeout=setTimeout(()=>controller.abort(),25000)
  try{
   const sendJSON=(url,payload)=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),signal:controller.signal,credentials:'omit'})
   const check=await sendJSON('/api/contact',data)
   const {code,formId}=await check.json()
   if(!check.ok||!formId){
    status.textContent='Not sent'
    feedback.textContent=code==='wait'?'Wait 30 seconds before retrying.':code==='invalid'?'Check your name, email and message.':'Please try again later.'
    return
   }
   const response=await sendJSON('https://api.web3forms.com/submit',{
    access_key:formId,name:data.name,email:data.email,message:data.message,
    subject:'New portfolio enquiry',from_name:'Gowtham Portfolio',botcheck:false
   })
   const res=await response.json()
   if(response.ok&&res.success===true){
    form.reset();status.textContent='Sent';feedback.textContent='Thanks! Your message was submitted.'
   }else{
    status.textContent='Not sent'
    feedback.textContent=response.status===429?'Email service busy. Try again later.':'Please retry or copy the email address.'
   }
  }finally{clearTimeout(timeout)}
 }catch{status.textContent='Unconfirmed';feedback.textContent='Could not confirm delivery. Try again later.'}
 finally{
  sending=false;send.disabled=cap.disabled=false
  for(const f of [sender,reply,note])f.readOnly=false
 }
}
const observer=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return
 if(!stopped)area.querySelectorAll('.connect,.terminal,.source>*').forEach((el,i)=>el.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:480,delay:i*65,easing:'ease-out',fill:'backwards'}))
 observer.disconnect()
},{threshold:.15})
observer.observe(area)
})()
