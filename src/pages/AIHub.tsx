import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { MessageSquare,CalendarDays,SearchCheck,Wand2,LogIn } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Tabs,TabsList,TabsTrigger,TabsContent } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { TutorPanel } from '@/components/ai/TutorPanel';
import { PlanPanel } from '@/components/ai/PlanPanel';
import { MistakesPanel } from '@/components/ai/MistakesPanel';
import { PracticePanel } from '@/components/ai/PracticePanel';
import { ToolSkeleton } from '@/components/ai/ToolShared';
const tools=[{id:'tutor',title:'AI repetitor',icon:MessageSquare,panel:TutorPanel},{id:'plan',title:'Tayyorgarlik rejasi',icon:CalendarDays,panel:PlanPanel},{id:'mistakes',title:'Xatolar tahlili',icon:SearchCheck,panel:MistakesPanel},{id:'practice',title:'Mashq generatori',icon:Wand2,panel:PracticePanel}];
export default function AIHub(){
 const {user,loading}=useAuth();
 return <div className="min-h-screen bg-background text-foreground"><Helmet><title>AI markaz — ALKHARAZMIY</title><meta name="description" content="AI repetitor, shaxsiy tayyorgarlik rejasi, xatolar tahlili va Milliy Sertifikat mashqlari."/><link rel="canonical" href="https://alkharazmiy.lovable.app/ai"/></Helmet><Header/><main className="test-container py-8 sm:py-12"><div className="mb-8"><p className="text-xs font-medium uppercase text-primary mb-3">ALKHARAZMIY</p><h1 className="font-serif text-3xl sm:text-4xl">AI markaz</h1></div><Tabs defaultValue="tutor" className="max-w-5xl"><TabsList className="grid h-auto grid-cols-2 gap-2 bg-transparent p-0 mb-8 sm:grid-cols-4">{tools.map(t=><TabsTrigger key={t.id} value={t.id} className="min-h-20 sm:min-h-14 flex flex-col sm:flex-row gap-2 whitespace-normal border border-border rounded-lg bg-card px-3 py-3 text-sm data-[state=active]:border-primary data-[state=active]:text-primary"><t.icon className="h-5 w-5 shrink-0"/><span>{t.title}</span></TabsTrigger>)}</TabsList>{tools.map(t=><TabsContent key={t.id} value={t.id} className="mt-0"><h2 className="text-xl font-semibold mb-5">{t.title}</h2>{loading?<ToolSkeleton/>:user&&!user.is_anonymous?<t.panel key={user.id}/>:<div className="border-y border-border py-12 space-y-4"><p className="text-muted-foreground">Bu vositadan foydalanish uchun tizimga kiring.</p><Button asChild><Link to="/auth"><LogIn className="mr-2 h-4 w-4"/>Kirish</Link></Button></div>}</TabsContent>)}</Tabs></main></div>;
}
