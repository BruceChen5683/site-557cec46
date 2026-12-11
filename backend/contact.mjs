const paths = new Set(['/', '/daojia-sixiang/', '/daojia-yu-ruijia/', '/yanjiu-mulu/', '/methodology/', '/about/', '/contact/', '/privacy/', '/terms/', '/cookies/']);
function reply(status, data, extra = {}) {return Response.json(data,{status,headers:{'Cache-Control':'no-store',...extra}});}
export async function contact(request,env) {
  const bad=()=>reply(400,{error:'invalid_request'});
  if(request.method!=='POST')return reply(405,{error:'method_not_allowed'},{Allow:'POST'});
  if(new URL(request.url).search)return bad();
  if(request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase()!=='application/json')return reply(415,{error:'unsupported_media_type'});
  let data;
  try {
    const reader=request.body?.getReader(); if(!reader)return bad();
    const chunks=[];let length=0;
    while(true){const {done,value}=await reader.read();if(done)break;length+=value.length;if(length>32768){await reader.cancel();return reply(413,{error:'payload_too_large'});}chunks.push(value);}
    data=JSON.parse(await new Blob(chunks).text());
  }catch{return bad();}
  if(!data||typeof data!=='object'||Array.isArray(data)||Object.entries(data).some(([k,v])=> !['message','page_path','reply_email'].includes(k)||typeof v!=='string'))return bad();
  const message=data.message?.trim(),path=data.page_path?.trim()||null,email=data.reply_email?.trim()||null;
  if(!message||[...message].length>4000||(path&&!paths.has(path))||(email&&(email.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email))))return bad();
  try {
    const now=Math.floor(Date.now()/1000),window=Math.floor(now/900),end=(window+1)*900;
    const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(window+':'+(request.headers.get('CF-Connecting-IP')||'unknown')));
    const key=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
    const count=await env.DB.prepare('INSERT INTO contact_rate_windows(bucket_key,attempts,expires_at) VALUES(?,1,?) ON CONFLICT(bucket_key) DO UPDATE SET attempts=attempts+1 WHERE attempts<5 RETURNING attempts').bind(key,end).first();
    if(!count)return reply(429,{error:'rate_limited'},{'Retry-After':String(end-now)});
    const saved=await env.DB.prepare('INSERT INTO shipsite_contact_messages(id,message,page_path,reply_email) VALUES(?,?,?,?)').bind(crypto.randomUUID(),message,path,email).run();
    if(!saved.success||saved.meta.changes!==1)throw Error('insert');
    return reply(201,{ok:true});
  }catch{return reply(503,{error:'contact_unavailable'});}
}
