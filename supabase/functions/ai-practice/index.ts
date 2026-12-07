import { z } from 'npm:zod@3.25.76';
import { authenticate,assertWithinLimit,consume,remainingFor,chat,json,errorResponse,corsHeaders,SAFETY_RULES,HttpError } from '../_shared/aiHub.ts';
import { extractJsonFromResponse,MATH_STYLE_GUIDE,goldExamplePrompt } from '../_shared/questionGen.ts';
import { practiceSchema,questionSchema } from '../_shared/hubSchemas.ts';
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:corsHeaders});
 try{
  const ctx=await authenticate(req);const body=await req.json().catch(()=>null);
  if(body?.action==='status')return json({remaining:await remainingFor(ctx,'practice')});
  const parsed=practiceSchema.safeParse(body);if(!parsed.success)throw new HttpError(400,'Fan, mavzu va savollar sonini (1–5) tekshiring.');
  const {subject,topic,difficulty,count}=parsed.data;
  await assertWithinLimit(ctx,'practice');
  const math=/matematik|math/i.test(subject);
  const examples=math?await goldExamplePrompt(ctx.admin,topic):'';
  const raw=await chat([{role:'system',content:`${SAFETY_RULES}\nSen Milliy Sertifikat mashq savollarini tuzasan. O‘zbekcha va LaTeX $...$. ${math?MATH_STYLE_GUIDE:''}\nFaqat JSON: {"questions":[{"question_text":"...","options":["A","B","C","D"],"correct_option":0,"explanation":"..."}]}. Aniq ${count} ta savol. Bitta to‘g‘ri variant (0–3). Yechim va hisob-kitoblarni tekshir.`},{role:'user',content:JSON.stringify({subject,topic,difficulty,count})+'\n'+examples}],{maxTokens:Math.min(3500,700*count+500)});
  const result=z.object({questions:z.array(questionSchema).length(count)}).safeParse(extractJsonFromResponse(raw));if(!result.success)throw new HttpError(502,'AI savollar shakli noto‘g‘ri. Qayta urinib ko‘ring.');
  return json({...result.data,remaining:await consume(ctx,'practice')});
 }catch(e){return errorResponse(e);}
});
