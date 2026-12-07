import { useState } from 'react';
import { toast } from 'sonner';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { HubError, hubCall } from './api';
export const SUBJECTS=['Matematika','Fizika','Kimyo','Biologiya','Tarix','Ona tili va adabiyot','Ingliz tili'];
export function SubjectSelect({value,onChange,all=false,disabled=false}:{value:string;onChange:(v:string)=>void;all?:boolean;disabled?:boolean}){
 return <div className="w-full sm:max-w-xs space-y-2"><Label>Fan</Label><Select value={value} onValueChange={onChange} disabled={disabled}><SelectTrigger aria-label="Fan"><SelectValue /></SelectTrigger><SelectContent>{all&&<SelectItem value="all">Barcha fanlar</SelectItem>}{SUBJECTS.map(s=><SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select></div>;
}
export function Quota({remaining}:{remaining:number|null|undefined}){
 return <div className="text-xs text-muted-foreground" aria-live="polite">{remaining===undefined?<Skeleton className="h-4 w-44"/>:remaining===null?'Bugun so‘rovlar cheklanmagan':`Bugun ${remaining} ta so'rov qoldi`}</div>;
}
export function ToolSkeleton(){return <div className="space-y-3 py-6"><Skeleton className="h-5 w-2/3"/><Skeleton className="h-16 w-full"/><Skeleton className="h-5 w-1/2"/></div>;}
export function TestEmpty({text}:{text:string}){return <div className="py-10 text-center space-y-4"><BookOpen className="mx-auto h-8 w-8 text-accent"/><p className="text-muted-foreground">{text}</p><Button asChild variant="outline"><Link to="/#tests">Test ishlash <ArrowRight className="ml-2 h-4 w-4"/></Link></Button></div>;}
export function useHubRequest(){
 const [busy,setBusy]=useState(false); const [remaining,setRemaining]=useState<number|null|undefined>(); const [error,setError]=useState('');
 async function run<T extends {remaining:number|null}>(name:string,body:Record<string,unknown>,update:(data:T)=>void){
  setBusy(true);setError('');
  try{const data=await hubCall<T>(name,body);setRemaining(data.remaining);update(data);}
  catch(e){const message=e instanceof Error?e.message:'Qayta urinib ko‘ring.';setError(message);if(e instanceof HubError&&e.remaining!==undefined)setRemaining(e.remaining);toast.error(message);}
  finally{setBusy(false);}
 }
 return {busy,remaining,setRemaining,error,run};
}
