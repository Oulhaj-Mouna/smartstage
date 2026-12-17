import {
  X,MapPin,Building2,Clock3,Pencil,Trash2} from 'lucide-react';

export default function StageDetails({
  stage,
  onClose,
  onEdit,
  onDelete
}) {
  // Vérifier si un stage existe
  if (!stage) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 p-4">

      <section className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">

        {/* En-tête : domaine et bouton fermer */}
        <div className="flex justify-between">
          <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800">
            {stage.domaine}
          </span>

          <button onClick={onClose} aria-label="Fermer">
            <X />
          </button>
        </div>

        {/* Titre du stage */}
        <h2 className="mt-5 text-2xl font-extrabold">
          {stage.titre}
        </h2>

        {/* Nom de l'entreprise */}
        <p className="mt-2 flex items-center gap-2 text-slate-600">
          <Building2 size={17} />
          {stage.entreprise}
        </p>

        {/* Ville et durée */}
        <div className="mt-4 flex gap-5 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <MapPin size={16} />
            {stage.ville}
          </span>

          <span className="flex items-center gap-1">
            <Clock3 size={16} />
            {stage.duree}
          </span>
        </div>

        {/* Description */}
        <h3 className="mt-7 font-bold">
          Description du stage
        </h3>

        <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600">
          {stage.description}
        </p>

        {/* Boutons d'action */}
        <div className="mt-8 flex flex-wrap justify-end gap-2">

          <button
            onClick={() => onDelete(stage)}
            className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 font-semibold text-red-700 hover:bg-red-50"
          >
            <Trash2 size={16} />
            Supprimer
          </button>

          <button
            onClick={() => onEdit(stage)}
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 font-semibold text-white hover:bg-slate-700"
          >
            <Pencil size={16} />
            Modifier
          </button>

        </div>
      </section>
    </div>
  );
}
