import { supabase } from '@/integrations/supabase/client';
import { readFunctionError } from '@/components/common/readFunctionError';
export type Explanation = { explanation: string; reason: string; mini_task: string };
export type Mistake = { attempt_id: string; question_id: string; question_text: string; options: string[]; user_option: number; correct_option: number };
export type PracticeQuestion = { question_text: string; options: string[]; correct_option: number; explanation: string };
export type StudyPlan = { days: { day: number; topic: string; tasks: string[]; minutes: number }[] };
export class HubError extends Error { constructor(message: string, public remaining?: number) { super(message); } }
export async function hubCall<T>(name: string, body: Record<string, unknown>): Promise<T> {
 const {data,error}=await supabase.functions.invoke(name,{body});
 if(error){
  let remaining: number | undefined;
  try { const b=await error.context?.clone().json(); if(typeof b?.remaining==='number')remaining=b.remaining; }catch{ /* no response */ }
  throw new HubError(await readFunctionError(error,'Xatolik yuz berdi. Qayta urinib ko‘ring.'),remaining);
 }
 return data as T;
}
