import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import LatexRenderer from '@/components/ui/LatexRenderer';
import { Mistake,hubCall } from './api';
import { Quota,TestEmpty,ToolSkeleton } from './ToolShared';
import { MistakeExplanation } from './MistakeExplanation';
export function MistakesPanel(){
 const [mistakes,setMistakes]=useState<Mistake[]>([]);const [remaining,setRemaining]=useState<number|null>();const [loading,setLoading]=useState(true);const [error,setError]=useState('');const [retry,setRetry]=useState(0);
 useEffect(()=>{let active=true;setLoading(true);setError('');hubCall<{mistakes:Mistake[];remaining:number|null}>('ai-explain-mistake',{action:'list'}).then(d=>{if(active){setMistakes(d.mistakes);setRemaining(d.remaining);}}).catch(e=>{if(active)setError(e.message);}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[retry]);
 return <section className="space-y-5"><Quota remaining={remaining}/>{loading?<ToolSkeleton/>:error?<div role="alert"><p className="text-destructive">{error}</p><Button variant="ghost" onClick={()=>setRetry(v=>v+1)}>Qayta urinish</Button></div>:!mistakes.length?<TestEmpty text="Hozircha noto‘g‘ri belgilangan javoblar yo‘q."/>:<div className="space-y-4">{mistakes.map(m=><article key={m.attempt_id+m.question_id} className="rounded-lg border border-border bg-card p-4 space-y-4 min-w-0 overflow-x-auto"><div className="font-medium"><LatexRenderer text={m.question_text}/></div><div className="grid gap-3 sm:grid-cols-2 text-sm"><div><p className="text-xs text-muted-foreground mb-1">Sizning javobingiz</p><LatexRenderer text={m.options[m.user_option]??'Javob yo‘q'} className="text-destructive"/></div><div><p className="text-xs text-muted-foreground mb-1">To‘g‘ri javob</p><LatexRenderer text={m.options[m.correct_option]??''} className="text-success"/></div></div><MistakeExplanation attemptId={m.attempt_id} questionId={m.question_id} onRemaining={setRemaining}/></article>)}</div>}</section>;
}
