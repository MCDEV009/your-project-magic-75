import { z } from 'npm:zod@3.25.76';
import { authenticate, userAttemptIds, assertWithinLimit, consume, remainingFor, chat, json, errorResponse, corsHeaders, SAFETY_RULES, HttpError } from '../_shared/aiHub.ts';
import { extractJsonFromResponse } from '../_shared/questionGen.ts';
import { planSchema, subjectSchema } from '../_shared/hubSchemas.ts';
const schema=z.object({action:z.enum(['latest','generate']).default('generate'),subject:subjectSchema.optional()});
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:corsHeaders});
 try{
  const ctx=await authenticate(req); const parsed=schema.safeParse(await req.json().catch(()=>null));
  if(!parsed.success)throw new HttpError(400,'Fan yoki amal noto‘g‘ri.');
  const {action,subject}=parsed.data;
  if(action==='latest'){
   let query=ctx.admin.from('ai_study_plans').select('id,plan,created_at').eq('user_id',ctx.userId).order('created_at',{ascending:false}).limit(1);
   query=subject?query.eq('subject',subject):query.is('subject',null);
   const {data,error}=await query.maybeSingle(); if(error)throw error;
   return json({plan:data?.plan??null,remaining:await remainingFor(ctx,'plan')});
  }
  let ids=await userAttemptIds(ctx);
  if(subject && ids.length){
   const {data,error}=await ctx.admin.from('test_attempts').select('id,tests!inner(subjects!inner(name_uz))').in('id',ids).eq('tests.subjects.name_uz',subject); if(error)throw error; ids=(data??[]).map(a=>a.id);
  }
  if(!ids.length)return json({plan:null,empty:true,remaining:await remainingFor(ctx,'plan')});
  const {data:analyses,error}=await ctx.admin.from('question_analyses').select('question_id,is_correct,points_earned,max_points').in('attempt_id',ids).limit(500); if(error)throw error;
  const weak=(analyses??[]).filter(a=>a.is_correct===false || (a.points_earned!=null && a.max_points!=null && Number(a.points_earned)<Number(a.max_points)));
  const qids=[...new Set(weak.map(a=>a.question_id))];
  const {data:questions,error:qe}=qids.length?await ctx.admin.from('questions').select('id,question_text_uz').in('id',qids).limit(20):{data:[],error:null}; if(qe)throw qe;
  await assertWithinLimit(ctx,'plan');
  const raw=await chat([{role:'system',content:`${SAFETY_RULES}\nFaqat JSON qaytar: {"days":[{"day":1,"topic":"...","tasks":["...","..."],"minutes":40}]}. Aniq 7 kun, 1–7 tartibida; har kuni 2–3 aniq vazifa, 5–240 daqiqa. O‘zbekcha, LaTeX. Xatolar ko‘p mavzularga ustuvorlik ber.`},{role:'user',content:JSON.stringify({subject:subject??'Barcha fanlar',attempts:ids.length,weakCount:weak.length,weakQuestions:questions})}],{maxTokens:2200});
  const plan=planSchema.safeParse(extractJsonFromResponse(raw)); if(!plan.success)throw new HttpError(502,'AI reja shakli noto‘g‘ri. Qayta urinib ko‘ring.');
  const {error:se}=await ctx.admin.from('ai_study_plans').insert({user_id:ctx.userId,subject:subject??null,plan:plan.data}); if(se)throw se;
  return json({plan:plan.data,remaining:await consume(ctx,'plan')});
 }catch(e){return errorResponse(e);}
});
