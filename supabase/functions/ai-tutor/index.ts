import { z } from 'npm:zod@3.25.76';
import { authenticate, assertWithinLimit, consume, remainingFor, chat, supportsVision, json, errorResponse, corsHeaders, SAFETY_RULES, HttpError } from '../_shared/aiHub.ts';
import { resolveAIProvider } from '../_shared/aiProvider.ts';
import { subjectSchema } from '../_shared/hubSchemas.ts';
const schema = z.object({ action:z.enum(['history','send']).default('send'), subject:subjectSchema, message:z.string().trim().max(6000).optional(), image:z.string().max(5600000).regex(/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/).optional() });
Deno.serve(async req => {
 if (req.method === 'OPTIONS') return new Response('ok',{headers:corsHeaders});
 try {
  const ctx=await authenticate(req); const parsed=schema.safeParse(await req.json().catch(()=>null));
  if (!parsed.success) throw new HttpError(400,'So‘rov noto‘g‘ri. Matn va fanni tekshiring.');
  const { action,subject,message,image }=parsed.data;
  const ai=await resolveAIProvider();
  const {data:history,error}=await ctx.admin.from('ai_tutor_messages').select('id,role,content,created_at').eq('user_id',ctx.userId).eq('subject',subject).order('created_at',{ascending:false}).limit(30);
  if(error) throw error;
  if(action==='history') return json({messages:(history??[]).reverse(),supportsVision:supportsVision(ai),remaining:await remainingFor(ctx,'tutor')});
  if(!message && !image) throw new HttpError(400,'Savol yozing yoki rasm tanlang.');
  if(image && !supportsVision(ai)) throw new HttpError(400,'Joriy AI modeli rasmlarni o‘qimaydi. Masalani matn bilan yozing.');
  await assertWithinLimit(ctx,'tutor');
  const content=image ? [{type:'text',text:message||'Rasmdagi masalani yeching.'},{type:'image_url',image_url:{url:image}}] : message;
  const answer=await chat([{role:'system',content:`${SAFETY_RULES}\nFan: ${subject}. O‘zbek tilida bosqichma-bosqich tushuntir. Formulalarni LaTeX $...$ yoki $$...$$ bilan yoz. Oxirida "Yakuniy javob:" va "Yana mashq beraymi?" bo‘lsin.`},...(history??[]).slice(0,10).reverse().map(m=>({role:m.role as 'user'|'assistant',content:m.content})),{role:'user',content}],{ai,maxTokens:1800});
  if(!answer) throw new HttpError(502,'AI bo‘sh javob qaytardi. Qayta urinib ko‘ring.');
  const {data:messages,error:saveError}=await ctx.admin.from('ai_tutor_messages').insert([{user_id:ctx.userId,subject,role:'user',content:message||(image?'[Rasmli masala]':'')},{user_id:ctx.userId,subject,role:'assistant',content:answer}]).select('id,role,content,created_at');
  if(saveError) throw saveError;
  return json({messages,answer,supportsVision:supportsVision(ai),remaining:await consume(ctx,'tutor')});
 }catch(e){return errorResponse(e);}
});
