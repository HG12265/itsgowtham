const recent=new Map()
const result=(code,status=200)=>Response.json({code},{status,headers:{'Cache-Control':'no-store'}})
async function contact(req,env){
 if(req.method!=='POST')return result('method',405)
 const origin=req.headers.get('Origin')
 if(origin&&origin!==new URL(req.url).origin)return result('origin',403)
 if(!req.headers.get('Content-Type')?.startsWith('application/json'))return result('format',415)
 if(Number(req.headers.get('Content-Length'))>8192)return result('limit',413)
 let data
 try{
  const reader=req.body.getReader(),decoder=new TextDecoder()
  let input='',size=0
  for(;;){
   const {value,done}=await reader.read()
   if(done)break
   if((size+=value.length)>8192){reader.cancel();return result('limit',413)}
   input+=decoder.decode(value,{stream:true})
  }
  data=JSON.parse(input+decoder.decode())
 }catch{return result('invalid',400)}
 if(!data||data.website||!['name','email','message'].every(k=>typeof data[k]==='string'&&data[k].trim()))return result('invalid',400)
 const name=data.name.trim(),email=data.email.trim(),message=data.message.trim()
 if(name.length>80||email.length>160||message.length>1000||/[\r\n\x00<>]/.test(name)||!/^[-a-zA-Z0-9_+.]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email))return result('invalid',400)
 const ip=req.headers.get('cf-connecting-ip')||'unknown',now=Date.now()
 if(recent.size>2000)for(const [k,v] of recent)if(now-v>30000)recent.delete(k)
 if(now-recent.get(ip)<30000||recent.size>=5000)return result('wait',429)
 recent.set(ip,now)
 // Web3Forms accepts this public form ID in the visitor's browser.
 const id=env.PUBLIC_WEB3FORMS_ID ?? "46b77c72-cba7-423f-8a59-025d052fdb7f"
 if(!id)return result('unavailable',503)
 return Response.json({code:'ready',formId:id},{headers:{'Cache-Control':'no-store'}})
}

export function onRequest({request,env}) { return contact(request,env) }
