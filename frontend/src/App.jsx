import { useCallback, useEffect, useMemo, useState } from 'react';
import { Search, RotateCcw, Plus, BriefcaseBusiness, AlertCircle } from 'lucide-react';
import Header from './components/Header.jsx';
import StageCard from './components/StageCard.jsx';
import StageForm from './components/StageForm.jsx';
import StageDetails from './components/StageDetails.jsx';
import { getStages, getStageById, createStage, updateStage, deleteStage } from './services/stageService.js';

export default function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('Toutes');
  const [selected, setSelected] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const loadStages = useCallback(async () => {
    setLoading(true); setError('');
    try { setStages(await getStages()); }
    catch (err) { setError(err.message || 'Une erreur est survenue lors du chargement.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { loadStages(); }, [loadStages]);

  const cities = useMemo(() => ['Toutes', ...new Set(stages.map(s => s.ville).filter(Boolean).sort())], [stages]);
  const filtered = useMemo(() => stages.filter(s => s.titre.toLowerCase().includes(search.toLowerCase()) && (city === 'Toutes' || s.ville === city)), [stages, search, city]);
  const viewStage = async (id) => { try { setError(''); setSelected(await getStageById(id)); } catch (err) { setError(err.message); } };
  const saveStage = async (values) => {
  console.log('Editing:', editing);
  console.log('Values:', values);

  setSaving(true);
  setError('');

  try {
    if (editing) {
      await updateStage(editing.id, values);
    } else {
      await createStage(values);
    }

    setFormOpen(false);
    setEditing(null);
    setSelected(null);
    await loadStages();

  } catch (err) {
    console.error('Erreur:', err);
    setError(err.message);

  } finally {
    setSaving(false);
  }
};
  const removeStage = async (stage) => {
    if (!window.confirm(`Voulez-vous vraiment supprimer « ${stage.titre} » ?`)) return;
    try { await deleteStage(stage.id); setSelected(null); await loadStages(); } catch (err) { setError(err.message); }
  };
  const openEdit = (stage) => { setEditing(stage); setSelected(null); setFormOpen(true); };
  const reset = () => { setSearch(''); setCity('Toutes'); };

  return <div className="min-h-screen"><Header/><main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
    <section className="mb-9 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-900 px-6 py-9 text-white shadow-xl sm:px-10"><p className="mb-2 text-sm font-bold uppercase tracking-[.2em] text-cyan-300">Votre prochaine expérience commence ici</p><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><h2 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">Explorez les opportunités de stage.</h2><p className="mt-3 max-w-xl text-slate-300">Découvrez les offres, filtrez par ville et trouvez une expérience qui fera évoluer vos compétences.</p></div><div className="flex items-center gap-2 text-sm text-cyan-100"><BriefcaseBusiness size={20}/><span>{stages.length} offre(s) disponible(s)</span></div></div></section>
    <section className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h2 className="text-2xl font-extrabold text-slate-900">Offres de stage</h2><p className="mt-1 text-sm text-slate-500">Recherchez et consultez les opportunités.</p></div><button onClick={() => { setEditing(null); setFormOpen(true); }} className="flex items-center justify-center gap-2 rounded-xl bg-cyan-700 px-5 py-3 font-bold text-white shadow-sm hover:bg-cyan-800"><Plus size={18}/> Ajouter une offre</button></section>
    <section className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_220px_auto] sm:items-end"><label className="text-sm font-semibold text-slate-700">Rechercher par titre<div className="relative mt-1.5"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Ex. Développeur React" className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3 font-normal outline-none focus:border-cyan-600"/></div></label><label className="text-sm font-semibold text-slate-700">Filtrer par ville<select value={city} onChange={e => setCity(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-cyan-600">{cities.map(c => <option key={c}>{c}</option>)}</select></label><button onClick={reset} className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"><RotateCcw size={16}/> Réinitialiser</button></section>
    <div className="mb-4 text-sm font-medium text-slate-500">{filtered.length} résultat(s)</div>
    {error && <div role="alert" className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><AlertCircle className="mt-0.5 shrink-0" size={18}/><div><p className="font-bold">Un problème est survenu</p><p>{error}</p><button onClick={loadStages} className="mt-2 font-bold underline">Réessayer</button></div></div>}
    {loading ? <div className="rounded-2xl bg-white p-12 text-center text-slate-500">Chargement des offres…</div> : filtered.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(stage => <StageCard key={stage.id} stage={stage} onView={viewStage}/>)}</div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center"><h3 className="text-lg font-bold">Aucune offre trouvée</h3><p className="mt-1 text-slate-500">Modifiez votre recherche ou réinitialisez les filtres.</p><button onClick={reset} className="mt-4 font-semibold text-cyan-800 underline">Réinitialiser les filtres</button></div>}
    </main><footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">© {new Date().getFullYear()} SmartStage · Plateforme de gestion des offres de stage</footer>
    <StageDetails stage={selected} onClose={() => setSelected(null)} onEdit={openEdit} onDelete={removeStage}/>
    {formOpen && <StageForm initialStage={editing} saving={saving} onClose={() => { setFormOpen(false); setEditing(null); }} onSubmit={saveStage}/>}
  </div>;
}
