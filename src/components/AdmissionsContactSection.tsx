import { FormEvent, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  ADMISSION_STEPS,
  CONTACT_INFO,
  ESTM_SERVICES,
  PROGRAMS,
  REQUIRED_DOCUMENTS,
  StudyMode,
} from '../data/estmData';

interface AdmissionsContactSectionProps {
  preselectedProgramTitle?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  cycle: 'Licence' | 'Master';
  program: string;
  studyMode: StudyMode;
  message: string;
}

interface AppointmentState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  program?: string;
  preferredDate?: string;
}

export function AdmissionsContactSection({
  preselectedProgramTitle,
}: AdmissionsContactSectionProps) {
  const [docTab, setDocTab] = useState<'licence' | 'master'>('licence');
  const [formTab, setFormTab] = useState<'preinscription' | 'rdv'>('preinscription');
  const [submittedDossier, setSubmittedDossier] = useState<FormState | null>(null);
  const [submittedRdv, setSubmittedRdv] = useState<AppointmentState | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    cycle: 'Licence',
    program: PROGRAMS[0].title,
    studyMode: 'Formation initiale',
    message: '',
  });

  const [rdv, setRdv] = useState<AppointmentState>({
    fullName: '',
    email: '',
    phone: '',
    service: ESTM_SERVICES[0],
    preferredDate: '',
    notes: '',
  });

  useEffect(() => {
    if (!preselectedProgramTitle) return;
    const matched = PROGRAMS.find((p) => p.title === preselectedProgramTitle);
    if (matched) {
      setFormTab('preinscription');
      setForm((prev) => ({
        ...prev,
        cycle: matched.cycle,
        program: matched.title,
        studyMode: matched.modes[0],
      }));
      setDocTab(matched.cycle === 'Master' ? 'master' : 'licence');
      setSubmittedDossier(null);
    }
  }, [preselectedProgramTitle]);

  const validatePreinscription = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Veuillez indiquer votre nom complet.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Adresse e-mail invalide.';
    }
    if (form.phone.trim().replace(/\s+/g, '').length < 8) {
      nextErrors.phone = 'Numéro de téléphone ou WhatsApp requis.';
    }
    if (!form.program) {
      nextErrors.program = 'Veuillez sélectionner une filière.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateRdv = (): boolean => {
    const nextErrors: FormErrors = {};
    if (rdv.fullName.trim().length < 3) {
      nextErrors.fullName = 'Veuillez indiquer votre nom complet.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rdv.email.trim())) {
      nextErrors.email = 'Adresse e-mail invalide.';
    }
    if (rdv.phone.trim().replace(/\s+/g, '').length < 8) {
      nextErrors.phone = 'Numéro de téléphone ou WhatsApp requis.';
    }
    if (!rdv.preferredDate) {
      nextErrors.preferredDate = 'Veuillez choisir une date souhaitée.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validatePreinscription()) return;
    setSubmittedDossier(form);
  };

  const handleRdvSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateRdv()) return;
    setSubmittedRdv(rdv);
  };

  const filteredProgramsForSelect = PROGRAMS.filter((p) => p.cycle === form.cycle);

  return (
    <section id="admissions" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl pb-10 border-b border-slate-200">
          <p className="text-xs font-medium text-[#18428A] mb-2">
            Admissions, Rendez-vous &amp; Contact <span aria-hidden="true">·</span> ESTM Dakar
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1D3D]"
            style={{ textWrap: 'balance' }}
          >
            Rejoindre l’ESTM ou prendre rendez-vous avec un service
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Steps + Required documents + Contact info */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-6">
              {ADMISSION_STEPS.map((item) => (
                <div key={item.step} className="flex gap-4 items-start">
                  <span className="font-mono tabular-nums text-sm font-semibold text-[#18428A] pt-0.5 shrink-0">
                    {item.step}.
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#0A1D3D]">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Required documents checklist */}
            <div className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-lg">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <h3 className="font-display text-lg font-semibold text-[#0A1D3D]">
                  Pièces constitutives du dossier
                </h3>
                <div
                  role="group"
                  aria-label="Choisir le niveau de dossier"
                  className="inline-flex p-1 bg-slate-200/70 rounded-md"
                >
                  <button
                    type="button"
                    onClick={() => setDocTab('licence')}
                    className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                      docTab === 'licence'
                        ? 'bg-white text-[#18428A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0A1D3D]'
                    }`}
                  >
                    Licence (Bac+3)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDocTab('master')}
                    className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                      docTab === 'master'
                        ? 'bg-white text-[#18428A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0A1D3D]'
                    }`}
                  >
                    Master (Bac+5)
                  </button>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {REQUIRED_DOCUMENTS[docTab].map((doc) => (
                  <li key={doc} className="text-sm text-slate-700 flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#156B38] mt-0.5">—</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500">Portail officiel de candidature</span>
                <a
                  href={CONTACT_INFO.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18428A] hover:underline"
                >
                  <span>Accéder à candidat.estm.sn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Direct Dakar Contact Card */}
            <div id="contact" className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-lg space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#0A1D3D]">
                Campus &amp; Coordonnées directes
              </h3>

              <div className="space-y-3 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#18428A] mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-slate-900">{CONTACT_INFO.address}</p>
                    <p className="text-xs text-slate-500">{CONTACT_INFO.poBox}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#18428A] mt-1 shrink-0" />
                  <div className="space-y-0.5 tabular-nums">
                    <p>{CONTACT_INFO.phones.join(' · ')}</p>
                    <p className="text-xs text-slate-600">
                      WhatsApp Admissions :{' '}
                      <a
                        href={CONTACT_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#156B38] hover:underline"
                      >
                        {CONTACT_INFO.whatsapp}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#18428A] mt-1 shrink-0" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {CONTACT_INFO.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="text-[#18428A] hover:underline font-medium"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Tabbed interactive Préinscription / Prise de Rendez-vous */}
          <div className="lg:col-span-6 bg-[#F8FAFC] border border-slate-200 rounded-lg p-6 sm:p-8">
            <div
              role="tablist"
              aria-label="Type de démarche"
              className="grid grid-cols-2 p-1 bg-slate-200/70 rounded-md mb-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={formTab === 'preinscription'}
                onClick={() => {
                  setFormTab('preinscription');
                  setErrors({});
                }}
                className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-sm transition-colors cursor-pointer ${
                  formTab === 'preinscription'
                    ? 'bg-white text-[#18428A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0A1D3D]'
                }`}
              >
                Préinscription en ligne
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={formTab === 'rdv'}
                onClick={() => {
                  setFormTab('rdv');
                  setErrors({});
                }}
                className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-sm transition-colors cursor-pointer ${
                  formTab === 'rdv'
                    ? 'bg-white text-[#18428A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0A1D3D]'
                }`}
              >
                Prendre un rendez-vous
              </button>
            </div>

            {formTab === 'preinscription' ? (
              submittedDossier ? (
                <div className="py-4 space-y-5">
                  <div className="flex items-center gap-3 text-[#156B38]">
                    <CheckCircle2 className="w-7 h-7 shrink-0" />
                    <h3 className="font-display text-2xl font-semibold text-[#0A1D3D]">
                      Demande de préinscription préparée
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    Votre dossier préliminaire a été validé. Transmettez-le directement au Service
                    Admission-Inscription ou déposez vos pièces sur le portail officiel.
                  </p>

                  <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500">Candidat</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedDossier.fullName}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500">Filière souhaitée</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedDossier.cycle} — {submittedDossier.program}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500">Modalité</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedDossier.studyMode}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500">Contact</dt>
                      <dd className="font-medium text-slate-900 text-right tabular-nums">
                        {submittedDossier.email} · {submittedDossier.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:inscription@estm.edu.sn?subject=${encodeURIComponent(
                        `Préinscription ${submittedDossier.cycle} - ${submittedDossier.program}`
                      )}&body=${encodeURIComponent(
                        `Nom complet : ${submittedDossier.fullName}\nTéléphone : ${submittedDossier.phone}\nEmail : ${submittedDossier.email}\nNiveau : ${submittedDossier.cycle}\nFilière : ${submittedDossier.program}\nModalité : ${submittedDossier.studyMode}\n\nMessage :\n${submittedDossier.message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#18428A] hover:bg-[#0F2C5C] rounded-md transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Envoyer à inscription@estm.edu.sn</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedDossier(null)}
                      className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Modifier ma demande
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="pb-3 border-b border-slate-200">
                    <h3 className="font-display text-2xl font-semibold text-[#0A1D3D]">
                      Formulaire de préinscription
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Réponse de la Direction des Études sous 48h ouvrées
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="estm-fullname"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Nom et prénom
                    </label>
                    <input
                      id="estm-fullname"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Ex. Aminata Diallo"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A] focus:ring-1 focus:ring-[#18428A]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="estm-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Adresse e-mail
                      </label>
                      <input
                        id="estm-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="nom@exemple.sn"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A] focus:ring-1 focus:ring-[#18428A]"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="estm-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Téléphone / WhatsApp
                      </label>
                      <input
                        id="estm-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+221 77 000 00 00"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 tabular-nums focus:outline-none focus:border-[#18428A] focus:ring-1 focus:ring-[#18428A]"
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="estm-cycle"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Cycle visé
                      </label>
                      <select
                        id="estm-cycle"
                        value={form.cycle}
                        onChange={(e) => {
                          const nextCycle = e.target.value as 'Licence' | 'Master';
                          const firstProgram = PROGRAMS.find((p) => p.cycle === nextCycle);
                          setForm({
                            ...form,
                            cycle: nextCycle,
                            program: firstProgram ? firstProgram.title : '',
                          });
                        }}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A] focus:ring-1 focus:ring-[#18428A]"
                      >
                        <option value="Licence">Licence (Bac+3)</option>
                        <option value="Master">Master (Bac+5)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="estm-mode"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Modalité d’enseignement
                      </label>
                      <select
                        id="estm-mode"
                        value={form.studyMode}
                        onChange={(e) =>
                          setForm({ ...form, studyMode: e.target.value as StudyMode })
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A] focus:ring-1 focus:ring-[#18428A]"
                      >
                        <option value="Formation initiale">Formation initiale</option>
                        <option value="Formation continue">Formation continue</option>
                        <option value="Formation à distance">Formation à distance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="estm-program"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Filière souhaitée
                    </label>
                    <select
                      id="estm-program"
                      value={form.program}
                      onChange={(e) => setForm({ ...form, program: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A] focus:ring-1 focus:ring-[#18428A]"
                    >
                      {filteredProgramsForSelect.map((prog) => (
                        <option key={prog.id} value={prog.title}>
                          {prog.title} ({prog.departmentLabel})
                        </option>
                      ))}
                    </select>
                    {errors.program && (
                      <p className="mt-1 text-xs text-red-700">{errors.program}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="estm-message"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Précisions sur votre parcours (facultatif)
                    </label>
                    <textarea
                      id="estm-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Série du Baccalauréat, diplôme obtenu ou question sur les bourses..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A] focus:ring-1 focus:ring-[#18428A]"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 px-6 text-sm font-semibold text-white bg-[#18428A] hover:bg-[#0F2C5C] rounded-md transition-colors duration-150 cursor-pointer"
                    >
                      Valider ma demande de préinscription
                    </button>
                  </div>
                </form>
              )
            ) : submittedRdv ? (
              <div className="py-4 space-y-5">
                <div className="flex items-center gap-3 text-[#156B38]">
                  <CheckCircle2 className="w-7 h-7 shrink-0" />
                  <h3 className="font-display text-2xl font-semibold text-[#0A1D3D]">
                    Demande de rendez-vous préparée
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Votre créneau souhaité avec le{' '}
                  <span className="font-semibold text-slate-900">{submittedRdv.service}</span> pour
                  le <span className="font-semibold tabular-nums">{submittedRdv.preferredDate}</span>{' '}
                  est prêt à être envoyé.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:estm@estm.edu.sn?subject=${encodeURIComponent(
                      `Demande de rendez-vous — ${submittedRdv.service}`
                    )}&body=${encodeURIComponent(
                      `Nom : ${submittedRdv.fullName}\nTéléphone : ${submittedRdv.phone}\nEmail : ${submittedRdv.email}\nService sollicité : ${submittedRdv.service}\nDate souhaitée : ${submittedRdv.preferredDate}\n\nObjet :\n${submittedRdv.notes}`
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#18428A] hover:bg-[#0F2C5C] rounded-md transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Confirmer par e-mail à estm@estm.edu.sn</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRdv(null)}
                    className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Modifier
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRdvSubmit} noValidate className="space-y-4">
                <div className="pb-3 border-b border-slate-200">
                  <h3 className="font-display text-2xl font-semibold text-[#0A1D3D]">
                    Prise de rendez-vous sur le campus
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Rencontrez directement un service de l’ESTM à Dakar
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Service sollicité
                  </label>
                  <select
                    value={rdv.service}
                    onChange={(e) => setRdv({ ...rdv, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A]"
                  >
                    {ESTM_SERVICES.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Date souhaitée
                    </label>
                    <input
                      type="date"
                      value={rdv.preferredDate}
                      onChange={(e) => setRdv({ ...rdv, preferredDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A]"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1 text-xs text-red-700">{errors.preferredDate}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Nom et prénom
                    </label>
                    <input
                      type="text"
                      value={rdv.fullName}
                      onChange={(e) => setRdv({ ...rdv, fullName: e.target.value })}
                      placeholder="Ex. Moussa Ndiaye"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Adresse e-mail
                    </label>
                    <input
                      type="email"
                      value={rdv.email}
                      onChange={(e) => setRdv({ ...rdv, email: e.target.value })}
                      placeholder="nom@exemple.sn"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A]"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Téléphone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={rdv.phone}
                      onChange={(e) => setRdv({ ...rdv, phone: e.target.value })}
                      placeholder="+221 77 000 00 00"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 tabular-nums focus:outline-none focus:border-[#18428A]"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Objet du rendez-vous (facultatif)
                  </label>
                  <textarea
                    rows={3}
                    value={rdv.notes}
                    onChange={(e) => setRdv({ ...rdv, notes: e.target.value })}
                    placeholder="Orientation, dépôt de dossier, convention entreprise ou mobilité internationale..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#18428A]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 px-6 text-sm font-semibold text-white bg-[#18428A] hover:bg-[#0F2C5C] rounded-md transition-colors duration-150 cursor-pointer"
                  >
                    Demander ce rendez-vous
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
