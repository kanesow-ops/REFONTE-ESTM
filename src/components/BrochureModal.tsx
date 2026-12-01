import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, FileDown, X } from 'lucide-react';
import { PROGRAMS } from '../data/estmData';

interface BrochureModalProps {
  open: boolean;
  onClose: () => void;
}

export function BrochureModal({ open, onClose }: BrochureModalProps) {
  const [department, setDepartment] = useState<'tech' | 'management'>('tech');
  const [programId, setProgramId] = useState(PROGRAMS[0].id);
  const [email, setEmail] = useState('');
  const [source, setSource] = useState('Sur les réseaux sociaux');
  const [error, setError] = useState('');
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const deptPrograms = PROGRAMS.filter((p) => p.department === department);
  const selectedProgram = PROGRAMS.find((p) => p.id === programId) ?? deptPrograms[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Veuillez saisir une adresse e-mail valide pour recevoir la plaquette.');
      return;
    }
    setError('');
    setDownloaded(true);

    // Generate clean downloadable summary sheet of the ESTM digital brochure
    const content = [
      'ESTM DAKAR — ECOLE SUPERIEURE DE TECHNOLOGIE ET DE MANAGEMENT',
      'Plaquette Digitale Officielle · Avenue Cheikh Anta Diop, Point E, Dakar',
      'Site officiel : https://www.estm.sn | Portail candidat : https://candidat.estm.sn',
      '========================================================================',
      '',
      `Filière sélectionnée : ${selectedProgram.cycle} — ${selectedProgram.title}`,
      `Département : ${selectedProgram.departmentLabel}`,
      `Accréditation : ${selectedProgram.accreditation}`,
      `Modalités : ${selectedProgram.modes.join(', ')}`,
      '',
      'Présentation :',
      selectedProgram.summary,
      '',
      'Points forts :',
      ...selectedProgram.highlights.map((h) => `- ${h}`),
      '',
      'Débouchés métiers :',
      ...selectedProgram.careers.map((c) => `- ${c}`),
      '',
      'Contact Admissions : +221 33 825 28 89 / +221 71 062 00 55 · inscription@estm.edu.sn',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Plaquette-ESTM-${selectedProgram.id}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#18428A]">Documentation officielle</p>
            <h3
              id="brochure-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-[#0A1D3D]"
            >
              Télécharger la plaquette digitale
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {downloaded ? (
          <div className="py-6 space-y-4">
            <div className="flex items-center gap-3 text-[#156B38]">
              <CheckCircle2 className="w-6 h-6 shrink-0" />
              <p className="font-semibold text-[#0A1D3D]">Plaquette téléchargée avec succès</p>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              La fiche détaillée de la filière{' '}
              <span className="font-semibold text-slate-900">{selectedProgram.title}</span> a été
              générée et téléchargée sur votre appareil.
            </p>
            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDownloaded(false)}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Choisir une autre filière
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#18428A] hover:bg-[#0F2C5C] rounded-md cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Département
              </label>
              <select
                value={department}
                onChange={(e) => {
                  const next = e.target.value as 'tech' | 'management';
                  setDepartment(next);
                  const first = PROGRAMS.find((p) => p.department === next);
                  if (first) setProgramId(first.id);
                }}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A]"
              >
                <option value="tech">Sciences &amp; Technologies</option>
                <option value="management">Management &amp; Communication</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Filière
              </label>
              <select
                value={programId}
                onChange={(e) => setProgramId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A]"
              >
                {deptPrograms.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.cycle} — {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Adresse e-mail
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nom@exemple.sn"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A]"
              />
              {error && <p className="mt-1 text-xs text-red-700">{error}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Comment avez-vous connu l’ESTM ?
              </label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A]"
              >
                <option value="Sur les réseaux sociaux">Sur les réseaux sociaux</option>
                <option value="Par la télévision">Par la télévision</option>
                <option value="Par la radio">Par la radio</option>
                <option value="Par mon entourage ou amis">Par mon entourage ou amis</option>
                <option value="Autres">Autres</option>
              </select>
            </div>

            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#18428A] hover:bg-[#0F2C5C] rounded-md transition-colors cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                <span>Télécharger</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
