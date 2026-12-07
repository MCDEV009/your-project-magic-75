import { z } from 'npm:zod@3.25.76';
import { authenticate,userAttemptIds,assertWithinLimit,consume,remainingFor,chat,json,errorResponse,corsHeaders,SAFETY_RULES,HttpError,type HubContext } from '../_shared/aiHub.ts';
import { extractJsonFromResponse } from '../_shared/questionGen.ts';
import { explanationSchema } from '../_shared/hubSchemas.ts';
const schema=z.discriminatedUnion('action',[z.object({action:z.literal('list')}),z.object({action:z.literal('explain'),attempt_id:z.string().uuid(),question_id:z.string().uuid()})]);
async function ownedAttempt(ctx:HubContext,id:string){
 const {data:a,error}=await ctx.admin.from('test_attempts').select('id,test_id,participant_id,answers,status').eq('id',id).maybeSingle(); if(error)throw error;
 if(!a || a.status!=='finished')throw new HttpError(404,'Yakunlangan natija topilmadi.');
 const {data:p,error:pe}=await ctx.admin.from('test_participants').select('id').eq('participant_id',a.participant_id).eq('user_id',ctx.userId).maybeSingle(); if(pe)throw pe;
 if(!p)throw new HttpError(403,'Bu natija sizga tegishli emas.'); return a;
}
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:corsHeaders});
 try{
  const ctx=await authenticate(req); const parsed=schema.safeParse(await req.json().catch(()=>null)); if(!parsed.success)throw new HttpError(400,'Savol yoki natija raqami noto‘g‘ri.');
  const body=parsed.data;
  if(body.action==='list'){
   const ids=await userAttemptIds(ctx,10); if(!ids.length)return json({mistakes:[],remaining:await remainingFor(ctx,'mistake')});
   const {data:attempts,error}=await ctx.admin.from('test_attempts').select('id,test_id,answers,finished_at').in('id',ids).order('finished_at',{ascending:false});if(error)throw error;
   const {data:questions,error:qe}=await ctx.admin.from('questions').select('id,test_id,question_text_uz,options,correct_option').in('test_id',[...new Set((attempts??[]).map(a=>a.test_id))]).eq('question_type','single_choice');if(qe)throw qe;
   const mistakes=(attempts??[]).flatMap(a=>(questions??[]).filter(q=>q.test_id===a.test_id && Number.isInteger(a.answers?.[q.id]) && a.answers[q.id]!==q.correct_option).map(q=>({attempt_id:a.id,question_id:q.id,question_text:q.question_text_uz,options:q.options,user_option:a.answers[q.id],correct_option:q.correct_option}))).slice(0,30);
   return json({mistakes,remaining:await remainingFor(ctx,'mistake')});
  }
  const a=await ownedAttempt(ctx,body.attempt_id);
  const {data:q,error:qe}=await ctx.admin.from('questions').select('id,question_text_uz,options,correct_option').eq('id',body.question_id).eq('test_id',a.test_id).eq('question_type','single_choice').maybeSingle();if(qe)throw qe;
  const answer=a.answers?.[body.question_id];
  if(!q || !Number.isInteger(answer) || answer===q.correct_option)throw new HttpError(400,'Bu savolda noto‘g‘ri belgilangan javob topilmadi.');
  const {data:cached,error:ce}=await ctx.admin.from('ai_mistake_explanations').select('explanation').eq('user_id',ctx.userId).eq('attempt_id',a.id).eq('question_id',q.id).maybeSingle();if(ce)throw ce;
  if(cached)return json({explanation:cached.explanation,cached:true,remaining:await remainingFor(ctx,'mistake')});
  await assertWithinLimit(ctx,'mistake');
  const raw=await chat([{role:'system',content:`${SAFETY_RULES}\nO‘zbekcha qisqa tushuntir, LaTeX ishlat. Faqat JSON: {"explanation":"to‘g‘ri yechim","reason":"ehtimoliy xato sababi","mini_task":"o‘xshash kichik mashq"}.`},{role:'user',content:JSON.stringify({question:q.question_text_uz,options:q.options,user_option:answer,correct_option:q.correct_option})}],{maxTokens:1200});
  const result=explanationSchema.safeParse(extractJsonFromResponse(raw));if(!result.success)throw new HttpError(502,'AI tushuntirish shakli noto‘g‘ri. Qayta urinib ko‘ring.');
  const {error:se}=await ctx.admin.from('ai_mistake_explanations').upsert({user_id:ctx.userId,attempt_id:a.id,question_id:q.id,explanation:result.data},{onConflict:'user_id,question_id,attempt_id',ignoreDuplicates:true});if(se)throw se;
  return json({explanation:result.data,cached:false,remaining:await consume(ctx,'mistake')});
 }catch(e){return errorResponse(e);}
});
