import { MapPin, Building2, Clock3, ArrowUpRight } from 'lucide-react';
export default function StageCard({ stage, onView }) {
  return <article onClick={() => onView(stage.id)} className="group flex cursor-pointer flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg">
    <div className="mb-4 flex items-start justify-between gap-3"><span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800">{stage.domaine}</span><span className="text-xs font-medium text-slate-400">#{stage.id}</span></div>
    <h3 className="text-lg font-bold text-slate-900 group-hover:text-cyan-800">{stage.titre}</h3>
    <p className="mt-2 flex items-center gap-2 text-sm text-slate-600"><Building2 size={16}/>{stage.entreprise}</p>
    <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500"><span className="flex items-center gap-1.5"><MapPin size={15}/>{stage.ville}</span><span className="flex items-center gap-1.5"><Clock3 size={15}/>{stage.duree}</span></div>
    <button onClick={(event) => { event.stopPropagation(); onView(stage.id); }} className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800">Consulter les détails <ArrowUpRight size={16}/></button>
  </article>;
}
