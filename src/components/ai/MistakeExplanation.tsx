import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LatexRenderer from '@/components/ui/LatexRenderer';
import { Explanation } from './api';
import { useHubRequest, ToolSkeleton } from './ToolShared';
export function ExplanationText({value}:{value:Explanation}){
 return <div className="space-y-3 border-l-2 border-accent pl-4 text-sm min-w-0 overflow-x-auto"><LatexRenderer text={value.explanation}/><div><p className="font-medium mb-1">Ehtimoliy xato sababi</p><LatexRenderer text={value.reason}/></div><div><p className="font-medium mb-1">O‘xshash mashq</p><LatexRenderer text={value.mini_task}/></div></div>;
}
export function MistakeExplanation({attemptId,questionId,onRemaining}:{attemptId:string;questionId:string;onRemaining?:(n:number|null)=>void}){
 const [explanation,setExplanation]=useState<Explanation|null>(null);const [info,setInfo]=useState<{cached:boolean;remaining:number|null}|null>(null);const request=useHubRequest();
 return <div className="space-y-3"><Button size="sm" variant="ghost" disabled={request.busy} onClick={()=>request.run<{explanation:Explanation;remaining:number|null;cached?:boolean}>('ai-explain-mistake',{action:'explain',attempt_id:attemptId,question_id:questionId},d=>{setExplanation(d.explanation);setInfo({cached:!!d.cached,remaining:d.remaining});onRemaining?.(d.remaining);})}><Sparkles className="mr-2 h-4 w-4"/>{request.busy?'Tushuntirilmoqda…':'AI tushuntirsin'}</Button>{request.busy&&<ToolSkeleton/>}{request.error&&<p role="alert" className="text-sm text-destructive">{request.error}</p>}{explanation&&<ExplanationText value={explanation}/>}{info&&<p className="text-xs text-muted-foreground">{info.cached?'Saqlangan tushuntirish — so‘rov sarflanmadi. ':''}{info.remaining!==null?`Bugun qolgan so‘rovlar: ${info.remaining}`:''}</p>}</div>;
}
