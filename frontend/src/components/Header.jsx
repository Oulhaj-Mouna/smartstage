import { GraduationCap, BriefcaseBusiness } from 'lucide-react';
export default function Header() {
  return <header className="bg-slate-950 text-white shadow-lg"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8"><div className="flex items-center gap-3"><div className="rounded-2xl bg-cyan-400 p-2 text-slate-950"><GraduationCap size={27}/></div><div><h1 className="text-2xl font-extrabold tracking-tight">SmartStage</h1><p className="text-sm text-slate-300">Trouvez le stage qui vous correspond</p></div></div><div className="hidden items-center gap-2 text-sm text-slate-300 sm:flex"><BriefcaseBusiness size={18}/> Espace stages</div></div></header>;
}
