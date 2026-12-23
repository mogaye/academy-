import React, { useMemo, useState } from 'react';
import { Award, Bookmark, Check, Plus, Trash2 } from 'lucide-react';
import { useEcosystem } from '../../ecosystem/store';

interface LearnerSpaceViewProps {
  onOpenSite: (slug: string) => void;
}

/**
 * Centralized learner dashboard syncing progress, bookmarks, goals,
 * certificates, and cross-academy recommendations.
 */
export const LearnerSpaceView: React.FC<LearnerSpaceViewProps> = ({ onOpenSite }) => {
  const {
    user,
    miniSites,
    academyMap,
    progressBySite,
    bookmarks,
    goals,
    certificates,
    signInGoogle,
    addGoal,
    toggleGoal,
    deleteGoal,
  } = useEcosystem();

  const [newGoal, setNewGoal] = useState('');
  const [newDate, setNewDate] = useState('');

  const startedSites = useMemo(
    () =>
      miniSites
        .filter((s) => progressBySite[s.id])
        .sort((a, b) => (progressBySite[b.id]?.percent ?? 0) - (progressBySite[a.id]?.percent ?? 0)),
    [miniSites, progressBySite]
  );

  const recommendedSites = useMemo(
    () => miniSites.filter((s) => s.status === 'published' && s.isRecommended && !progressBySite[s.id]).slice(0, 6),
    [miniSites, progressBySite]
  );

  const avgPercent = startedSites.length
    ? Math.round(
        startedSites.reduce((acc, s) => acc + (progressBySite[s.id]?.percent ?? 0), 0) /
          startedSites.length
      )
    : 0;

  const handleAddGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    await addGoal(newGoal, newDate);
    setNewGoal('');
    setNewDate('');
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col justify-between gap-6 border-b border-[#28332B]/16 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#53634C]">
            Espace personnel
          </p>
          <h1 className="font-display mt-3 text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
            {user ? `Bonjour, ${user.displayName || 'Apprenant'}` : 'Votre espace apprenant'}
          </h1>
          <p className="mt-2 max-w-[58ch] text-[15px] text-[#28332B]/78">
            {user
              ? 'Votre progression, vos favoris, vos objectifs et vos certificats sont synchronisés entre toutes vos formations.'
              : 'Vous parcourez actuellement en aperçu local. Connectez-vous avec Google pour sauvegarder votre progression sur tous vos appareils.'}
          </p>
        </div>

        {!user && (
          <button
            type="button"
            onClick={() => void signInGoogle()}
            className="h-[44px] shrink-0 cursor-pointer bg-[#28332B] px-6 text-[13px] font-semibold text-[#F7F1E5] transition-opacity hover:opacity-90"
          >
            Se connecter avec Google
          </button>
        )}
      </div>

      {/* Quiet Summary Metrics */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: 'Formations démarrées', value: startedSites.length },
          { label: 'Progression moyenne', value: `${avgPercent}%` },
          { label: 'Favoris enregistrés', value: bookmarks.length },
          { label: 'Certificats obtenus', value: certificates.length },
        ].map((stat) => (
          <div key={stat.label} className="border border-[#28332B]/16 bg-white/75 p-5">
            <p className="text-[12px] text-[#53634C]">{stat.label}</p>
            <p className="font-display mt-2 text-[28px] font-extrabold tabular-nums text-[#28332B]">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Active Mini-Sites */}
      <section className="space-y-4">
        <h2 className="font-display text-[22px] font-bold">Reprendre une formation</h2>
        {startedSites.length === 0 ? (
          <p className="border border-[#28332B]/16 bg-white/55 p-6 text-[14px] text-[#28332B]/75">
            Ouvrez n’importe quelle formation, terminez une leçon ou un quiz pour retrouver votre suivi ici.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {startedSites.map((site) => {
              const p = progressBySite[site.id];
              const acad = academyMap.get(site.academyId);
              return (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => onOpenSite(site.slug)}
                  className="cursor-pointer border border-[#28332B]/18 bg-white/80 p-5 text-start transition-transform hover:-translate-y-0.5"
                >
                  <p className="text-[12px] text-[#53634C]">{acad?.name}</p>
                  <h3 className="font-display mt-1 text-[17px] font-bold">{site.title}</h3>
                  <div className="mt-4 h-[4px] w-full bg-[#28332B]/12">
                    <div
                      className="h-full"
                      style={{ width: `${p?.percent ?? 0}%`, backgroundColor: site.theme.accent }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between font-mono text-[12px] tabular-nums text-[#53634C]">
                    <span>{p?.percent ?? 0}%</span>
                    <span>{p?.quizPassed ? 'Quiz validé' : 'En cours'}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Goals & Bookmarks */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="border border-[#28332B]/16 bg-white/75 p-6 lg:col-span-6">
          <h2 className="font-display text-[20px] font-bold">Mes objectifs</h2>
          <form onSubmit={(e) => void handleAddGoal(e)} className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder="Ajouter un objectif d’apprentissage..."
              className="flex-1 border border-[#28332B]/25 bg-white px-3 py-2 text-[14px]"
            />
            <input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="border border-[#28332B]/25 bg-white px-3 py-2 text-[13px]"
            />
            <button
              type="submit"
              className="inline-flex h-[40px] cursor-pointer items-center justify-center gap-1.5 bg-[#28332B] px-4 text-[13px] font-semibold text-[#F7F1E5]"
            >
              <Plus className="h-4 w-4" />
              <span>Ajouter</span>
            </button>
          </form>

          <div className="mt-5 divide-y divide-[#28332B]/12">
            {goals.length === 0 ? (
              <p className="py-4 text-[13px] text-[#53634C]">Aucun objectif défini pour le moment.</p>
            ) : (
              goals.map((g) => (
                <div key={g.id} className="flex items-center justify-between gap-3 py-3">
                  <button
                    type="button"
                    onClick={() => void toggleGoal(g.id)}
                    className="flex cursor-pointer items-center gap-3 text-start text-[14px]"
                  >
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center border ${
                        g.done ? 'border-[#53634C] bg-[#53634C] text-white' : 'border-[#28332B]/30'
                      }`}
                    >
                      {g.done && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span className={g.done ? 'line-through opacity-55' : ''}>
                      {g.label}
                      {g.targetDate ? ` · ${g.targetDate}` : ''}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteGoal(g.id)}
                    aria-label="Supprimer l’objectif"
                    className="cursor-pointer p-1 text-[#53634C] hover:text-[#28332B]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="border border-[#28332B]/16 bg-white/75 p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 font-display text-[20px] font-bold">
            <Bookmark className="h-4 w-4 text-[#53634C]" />
            <span>Favoris sauvegardés</span>
          </h2>
          <div className="mt-4 divide-y divide-[#28332B]/12">
            {bookmarks.length === 0 ? (
              <p className="py-4 text-[13px] text-[#53634C]">
                Utilisez le bouton « Sauvegarder » dans une formation pour la retrouver rapidement ici.
              </p>
            ) : (
              bookmarks.map((bm) => (
                <button
                  key={bm.id}
                  type="button"
                  onClick={() => onOpenSite(bm.siteId)}
                  className="flex w-full cursor-pointer items-center justify-between py-3 text-start text-[14px] hover:opacity-75"
                >
                  <span className="font-medium">{bm.title}</span>
                  <span className="text-[12px] text-[#53634C]">Ouvrir</span>
                </button>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Certificates */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 font-display text-[22px] font-bold">
          <Award className="h-5 w-5 text-[#53634C]" />
          <span>Certificats</span>
        </h2>
        {certificates.length === 0 ? (
          <p className="border border-[#28332B]/16 bg-white/55 p-6 text-[14px] text-[#28332B]/75">
            Réussissez le quiz d’une formation (60 % minimum) pour débloquer votre premier certificat.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <div key={cert.id} className="border border-[#53634C]/40 bg-white p-6">
                <p className="text-[12px] text-[#53634C]">{cert.academyName}</p>
                <h3 className="font-display mt-2 text-[18px] font-bold">{cert.siteTitle}</h3>
                <p className="mt-2 text-[13px] text-[#28332B]/80">{cert.holderName}</p>
                <p className="mt-3 font-mono text-[12px] tabular-nums text-[#53634C]">
                  Score validé : {cert.score}%
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recommendations */}
      <section className="space-y-4">
        <h2 className="font-display text-[22px] font-bold">Recommandé pour vous</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recommendedSites.map((site) => (
            <button
              key={site.id}
              type="button"
              onClick={() => onOpenSite(site.slug)}
              className="cursor-pointer border border-[#28332B]/16 bg-white/80 p-5 text-start transition-transform hover:-translate-y-0.5"
            >
              <p className="text-[12px] text-[#53634C]">{academyMap.get(site.academyId)?.name}</p>
              <h3 className="font-display mt-1 text-[17px] font-bold">{site.title}</h3>
              <p className="mt-1.5 text-[13px] text-[#28332B]/78">{site.tagline}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
