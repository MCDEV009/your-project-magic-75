import { practiceSchema,planSchema } from '../_shared/hubSchemas.ts';
import { AI_DAILY_LIMITS } from '../_shared/aiHub.ts';
import { assertEquals } from 'jsr:@std/assert@1';
Deno.test('student practice accepts five questions and rejects six',()=>{const b={subject:'Matematika',topic:'Algebra',difficulty:'medium'};assertEquals(practiceSchema.safeParse({...b,count:5}).success,true);assertEquals(practiceSchema.safeParse({...b,count:6}).success,false);});
Deno.test('tutor daily limit is 20',()=>assertEquals(AI_DAILY_LIMITS.tutor,20));
Deno.test('plan daily limit is 3',()=>assertEquals(AI_DAILY_LIMITS.plan,3));
Deno.test('mistake daily limit is 15',()=>assertEquals(AI_DAILY_LIMITS.mistake,15));
Deno.test('practice daily limit is 10',()=>assertEquals(AI_DAILY_LIMITS.practice,10));
Deno.test('study plans require seven distinct days with two to three tasks',()=>{const days=Array.from({length:7},(_,i)=>({day:i+1,topic:'Algebra',tasks:['Tenglamalarni yeching','Natijalarni tekshiring'],minutes:40}));assertEquals(planSchema.safeParse({days}).success,true);assertEquals(planSchema.safeParse({days:days.slice(1)}).success,false);assertEquals(planSchema.safeParse({days:days.map(d=>({...d,day:1}))}).success,false);assertEquals(planSchema.safeParse({days:days.map(d=>({...d,tasks:['Bitta']}))}).success,false);});
