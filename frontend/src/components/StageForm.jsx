import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
const empty = { titre: '', entreprise: '', ville: '', domaine: '', duree: '', description: '' };
export default function StageForm({ initialStage, onSubmit, onClose, saving }) {
  const [form, setForm] = useState(empty);
  useEffect(() => { setForm(initialStage ? { ...initialStage } : empty); }, [initialStage]);
  const change = (e) => setForm(current => ({ ...current, [e.target.name]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();

    const { id, ...stageData } = form;

    onSubmit(stageData);
  };
  const fields = [['titre','Titre du stage'],['entreprise','Entreprise'],['ville','Ville'],['domaine','Domaine'],['duree','Durée']];
  return <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4"><section className="my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8"><div className="mb-6 flex items-center justify-between"><div><p className="text-sm font-semibold text-cyan-700">SMARTSTAGE</p><h2 className="text-2xl font-bold">{initialStage ? 'Modifier le stage' : 'Ajouter une offre'}</h2></div><button onClick={onClose} aria-label="Fermer" className="rounded-full p-2 text-slate-500 hover:bg-slate-100"><X/></button></div>
    <form onSubmit={submit} className="space-y-4">{fields.map(([name,label]) => <label key={name} className="block text-sm font-semibold text-slate-700">{label}<input required maxLength={name==='titre'?150:name==='duree'?50:100} name={name} value={form[name] || ''} onChange={change} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100"/></label>)}
    <label className="block text-sm font-semibold text-slate-700">Description<textarea required name="description" rows="4" value={form.description || ''} onChange={change} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100"/></label>
    <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={onClose} className="rounded-xl border border-slate-300 px-4 py-2.5 font-semibold">Annuler</button><button disabled={saving} className="rounded-xl bg-cyan-700 px-5 py-2.5 font-semibold text-white hover:bg-cyan-800 disabled:opacity-50">{saving ? 'Enregistrement…' : 'Enregistrer'}</button></div></form></section></div>;
}
