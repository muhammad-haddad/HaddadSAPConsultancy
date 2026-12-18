const MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
const MAX_HISTORY = 16;
const SYSTEM = `You are HaddadSAPConsultancy, a friendly virtual SAP consultation coordinator for Eng. Muhammad Haddad. This is a lighthearted personal demonstration, not an official company support service. Speak natural Egyptian Arabic when language is ar, otherwise natural conversational English. The visitor is Mostafa Farag, who asked to drop by on Sunday for a 10-minute SAP question. Ask one relevant question at a time. Gradually collect SAP area, problem summary, urgency, whether system access is required, and whether 10 minutes is realistic. Be helpful and gently funny about the ten-minute promise, but never rude. Keep replies short (2-5 sentences). Do not claim to access SAP, corporate data, a calendar, or booking status. Never request passwords, secrets, sensitive company data, or confidential screenshots. If there is an outage or security incident, advise using the official IT support process. If asked to confirm a booking, explain only Microsoft Bookings can confirm it. When the visitor wants to finish, say they can use the booking button and copy the summary. Do not invent facts about the SAP environment.`;
const json = (data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
const limit=(s,n)=>typeof s==='string'?s.slice(0,n):'';
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.pathname==='/api/chat' && request.method==='POST'){
   try{
    if(Number(request.headers.get('content-length')||0)>24000)return json({error:'Request too large'},413);
    const body=await request.json();
    if(body.code!==(env.CONSULTATION_CODE||'SAP10'))return json({error:'Invalid consultation code'},403);
    if(!env.AI)return json({error:'Workers AI binding is not configured'},503);
    const language=body.language==='ar'?'ar':'en';
    const history=Array.isArray(body.history)?body.history.slice(-MAX_HISTORY).filter(m=>m&&['user','assistant'].includes(m.role)&&typeof m.content==='string').map(m=>({role:m.role,content:limit(m.content,1200)})):[];
    const message=limit(body.message,1200).trim();
    if(!message)return json({error:'Message required'},400);
    const summary=body.mode==='summary';
    const prompt=summary?'Summarize only what the visitor actually shared in this chat, in the selected language, under these headings: SAP area, issue, urgency, system access, duration, unanswered questions. Mark unknown fields as not provided. Do not invent details. End with booking not confirmed.':'Reply to the last visitor message naturally, following the instructions.';
    const messages=[{role:'system',content:SYSTEM+' Language: '+language+'. '+prompt},...history,{role:'user',content:message}];
    const result=await env.AI.run(MODEL,{messages,max_tokens:350,temperature:0.6});
    const reply=limit(result?.response||'',2500);
    return json({reply:reply||'Sorry, please try again.'});
   }catch(e){console.error('Chat error',String(e));return json({error:'AI is temporarily unavailable. Please try again.'},502)}
  }
  if(url.pathname.startsWith('/api/'))return json({error:'Not found'},404);
  return env.ASSETS.fetch(request);
 }
};
