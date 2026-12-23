import React, { useMemo, useState } from 'react';
import type { LabKind, ThemeTokens } from '../../ecosystem/types';

interface LabProps {
  kind: LabKind;
  siteTitle: string;
  theme: ThemeTokens;
}

const CANDLES = [
  { o: 102, h: 106, l: 100, c: 105 },
  { o: 105, h: 108, l: 103, c: 104 },
  { o: 104, h: 109, l: 102, c: 108 },
  { o: 108, h: 112, l: 107, c: 111 },
  { o: 111, h: 113, l: 107, c: 109 },
  { o: 109, h: 114, l: 108, c: 113 },
  { o: 113, h: 116, l: 111, c: 115 },
  { o: 115, h: 118, l: 112, c: 114 },
  { o: 114, h: 119, l: 113, c: 118 },
  { o: 118, h: 122, l: 116, c: 121 },
];

/**
 * Interactive discipline-native laboratory/simulator rendered inside each
 * mini-site using its own independent color tokens and surface geometry.
 */
export const InteractiveLab: React.FC<LabProps> = ({ kind, siteTitle, theme }) => {
  // AI Prompt state
  const [role, setRole] = useState('Architecte pédagogique');
  const [goal, setGoal] = useState('Expliquer les bases en 4 points concrets');
  const [temp, setTemp] = useState(0.4);

  // Trading / Risk state
  const [capital, setCapital] = useState(10000);
  const [riskPct, setRiskPct] = useState(1);
  const [entry, setEntry] = useState(118);
  const [stop, setStop] = useState(113);
  const [target, setTarget] = useState(130);

  // Finance / Compound state
  const [monthly, setMonthly] = useState(300);
  const [years, setYears] = useState(12);
  const [rate, setRate] = useState(6);

  // E-commerce / Margin state
  const [price, setPrice] = useState(68);
  const [cogs, setCogs] = useState(21);
  const [shipping, setShipping] = useState(7);
  const [cac, setCac] = useState(16);

  // Cyber / Password & Risk state
  const [pw, setPw] = useState('Elevate#2026!');

  // Language flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Project Kanban state
  const [tasks, setTasks] = useState([
    { id: 't1', label: 'Clarifier le périmètre', col: 'todo' as 'todo' | 'doing' | 'done' },
    { id: 't2', label: 'Valider le prototype', col: 'doing' as 'todo' | 'doing' | 'done' },
    { id: 't3', label: 'Rédiger le bilan', col: 'done' as 'todo' | 'doing' | 'done' },
  ]);

  // Marketing funnel state
  const [visitors, setVisitors] = useState(12000);
  const [leadRate, setLeadRate] = useState(4.5);
  const [closeRate, setCloseRate] = useState(12);
  const [avgOrder, setAvgOrder] = useState(95);

  const surfaceStyle: React.CSSProperties = {
    backgroundColor: theme.surface,
    borderColor: `${theme.ink}20`,
    borderRadius: theme.radius === 'sharp' ? 0 : theme.radius === 'soft' ? 14 : 4,
  };

  const labelStyle: React.CSSProperties = {
    color: theme.ink,
    opacity: 0.72,
  };

  const compoundSeries = useMemo(() => {
    const r = rate / 100 / 12;
    const points: { year: number; value: number }[] = [];
    for (let y = 0; y <= years; y++) {
      const m = y * 12;
      const val = r === 0 ? monthly * m : monthly * ((Math.pow(1 + r, m) - 1) / r);
      points.push({ year: y, value: Math.round(val) });
    }
    return points;
  }, [monthly, rate, years]);

  if (kind === 'ai-prompt') {
    const tokenEst = Math.round((role.length + goal.length + 140) / 4);
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border p-6 lg:col-span-5" style={surfaceStyle}>
          <h3 className="text-[18px] font-bold">Paramètres du prompt</h3>
          <div className="mt-5 space-y-4">
            <label className="block text-[13px]">
              <span style={labelStyle}>Rôle attribué</span>
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1.5 w-full border bg-transparent px-3 py-2 text-[14px]"
                style={{ borderColor: `${theme.ink}30`, color: theme.ink }}
              />
            </label>
            <label className="block text-[13px]">
              <span style={labelStyle}>Objectif précis</span>
              <textarea
                rows={3}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="mt-1.5 w-full border bg-transparent px-3 py-2 text-[14px]"
                style={{ borderColor: `${theme.ink}30`, color: theme.ink }}
              />
            </label>
            <label className="block text-[13px]">
              <span className="flex justify-between" style={labelStyle}>
                <span>Créativité (température)</span>
                <span className="font-mono tabular-nums">{temp.toFixed(1)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.1}
                value={temp}
                onChange={(e) => setTemp(Number(e.target.value))}
                className="mt-2 w-full accent-current"
                style={{ color: theme.accent }}
              />
            </label>
          </div>
        </div>
        <div className="border p-6 lg:col-span-7" style={surfaceStyle}>
          <div className="flex items-baseline justify-between border-b pb-3" style={{ borderColor: `${theme.ink}1A` }}>
            <h3 className="text-[16px] font-bold">Structure prête à tester</h3>
            <span className="font-mono text-[12px] tabular-nums" style={{ color: theme.accent }}>
              ~{tokenEst} tokens
            </span>
          </div>
          <pre
            className="mt-4 overflow-x-auto whitespace-pre-wrap p-4 font-mono text-[13px] leading-[1.65]"
            style={{ backgroundColor: theme.bg, border: `1px solid ${theme.ink}18` }}
          >
{`Rôle : ${role}
Sujet : ${siteTitle}
Consigne : ${goal}
Style : Clair, structuré, vérifiable
Paramètre créativité : ${temp.toFixed(1)}`}
          </pre>
          <p className="mt-4 text-[13px] opacity-80">
            {temp <= 0.3
              ? 'Réglage analytique : idéal pour la synthèse factuelle et la vérification.'
              : temp <= 0.7
              ? 'Réglage équilibré : bon compromis entre précision et variété.'
              : 'Réglage exploratoire : utile pour générer plusieurs angles créatifs.'}
          </p>
        </div>
      </div>
    );
  }

  if (kind === 'trading-terminal') {
    const riskAmount = (capital * riskPct) / 100;
    const riskPerUnit = Math.max(0.5, Math.abs(entry - stop));
    const units = Math.floor(riskAmount / riskPerUnit);
    const rewardPerUnit = Math.abs(target - entry);
    const rr = rewardPerUnit / riskPerUnit;

    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border p-6 lg:col-span-7" style={surfaceStyle}>
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-bold">Lecture de chandeliers & niveaux</h3>
            <span className="font-mono text-[12px] tabular-nums" style={{ color: theme.accent }}>
              R/R {rr.toFixed(2)}
            </span>
          </div>
          <svg viewBox="0 0 500 220" className="mt-5 w-full" aria-label="Graphique en chandeliers simulé">
            <line x1="20" y1="60" x2="480" y2="60" stroke={theme.accent} strokeDasharray="4 4" strokeOpacity="0.6" />
            <line x1="20" y1="150" x2="480" y2="150" stroke={theme.secondary} strokeDasharray="4 4" strokeOpacity="0.6" />
            {CANDLES.map((c, idx) => {
              const x = 44 + idx * 42;
              const y = (v: number) => 200 - (v - 98) * 7.2;
              const bull = c.c >= c.o;
              const fill = bull ? theme.accent : theme.secondary;
              return (
                <g key={idx}>
                  <line x1={x} y1={y(c.h)} x2={x} y2={y(c.l)} stroke={fill} strokeWidth="2" />
                  <rect
                    x={x - 10}
                    y={Math.min(y(c.o), y(c.c))}
                    width="20"
                    height={Math.max(4, Math.abs(y(c.o) - y(c.c)))}
                    fill={fill}
                  />
                </g>
              );
            })}
          </svg>
        </div>
        <div className="border p-6 lg:col-span-5" style={surfaceStyle}>
          <h3 className="text-[16px] font-bold">Dimensionnement du risque</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 text-[13px]">
            <label>
              <span style={labelStyle}>Capital (€)</span>
              <input type="number" value={capital} onChange={(e) => setCapital(Number(e.target.value) || 0)} className="mt-1 w-full border bg-transparent px-3 py-2 font-mono tabular-nums" style={{ borderColor: `${theme.ink}28` }} />
            </label>
            <label>
              <span style={labelStyle}>Risque (%)</span>
              <input type="number" step="0.5" value={riskPct} onChange={(e) => setRiskPct(Number(e.target.value) || 0)} className="mt-1 w-full border bg-transparent px-3 py-2 font-mono tabular-nums" style={{ borderColor: `${theme.ink}28` }} />
            </label>
            <label>
              <span style={labelStyle}>Entrée</span>
              <input type="number" value={entry} onChange={(e) => setEntry(Number(e.target.value) || 0)} className="mt-1 w-full border bg-transparent px-3 py-2 font-mono tabular-nums" style={{ borderColor: `${theme.ink}28` }} />
            </label>
            <label>
              <span style={labelStyle}>Stop-loss</span>
              <input type="number" value={stop} onChange={(e) => setStop(Number(e.target.value) || 0)} className="mt-1 w-full border bg-transparent px-3 py-2 font-mono tabular-nums" style={{ borderColor: `${theme.ink}28` }} />
            </label>
            <label className="col-span-2">
              <span style={labelStyle}>Objectif (Take Profit)</span>
              <input type="number" value={target} onChange={(e) => setTarget(Number(e.target.value) || 0)} className="mt-1 w-full border bg-transparent px-3 py-2 font-mono tabular-nums" style={{ borderColor: `${theme.ink}28` }} />
            </label>
          </div>
          <div className="mt-5 border-t pt-4 font-mono text-[13px] tabular-nums space-y-1.5" style={{ borderColor: `${theme.ink}1E` }}>
            <div className="flex justify-between"><span>Risque max :</span><span>{riskAmount.toFixed(0)} €</span></div>
            <div className="flex justify-between"><span>Taille conseillée :</span><span>{units} unités</span></div>
            <div className="flex justify-between" style={{ color: rr >= 2 ? theme.accent : theme.secondary }}>
              <span>Ratio risque/rendement :</span><span>1 : {rr.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'finance-compound') {
    const maxVal = Math.max(1, compoundSeries[compoundSeries.length - 1]?.value ?? 1);
    const totalContrib = monthly * years * 12;
    const totalValue = compoundSeries[compoundSeries.length - 1]?.value ?? 0;

    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border p-6 lg:col-span-5" style={surfaceStyle}>
          <h3 className="text-[16px] font-bold">Simulation d’intérêts composés</h3>
          <div className="mt-5 space-y-4 text-[13px]">
            <label className="block">
              <span className="flex justify-between"><span>Versement mensuel</span><strong className="font-mono tabular-nums">{monthly} €</strong></span>
              <input type="range" min={50} max={2000} step={50} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="mt-2 w-full" />
            </label>
            <label className="block">
              <span className="flex justify-between"><span>Horizon</span><strong className="font-mono tabular-nums">{years} ans</strong></span>
              <input type="range" min={2} max={30} value={years} onChange={(e) => setYears(Number(e.target.value))} className="mt-2 w-full" />
            </label>
            <label className="block">
              <span className="flex justify-between"><span>Rendement annuel estimé</span><strong className="font-mono tabular-nums">{rate} %</strong></span>
              <input type="range" min={1} max={12} step={0.5} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="mt-2 w-full" />
            </label>
          </div>
          <div className="mt-6 space-y-1.5 border-t pt-4 font-mono text-[13px] tabular-nums" style={{ borderColor: `${theme.ink}1E` }}>
            <div className="flex justify-between"><span>Versé :</span><span>{totalContrib.toLocaleString('fr-FR')} €</span></div>
            <div className="flex justify-between font-bold" style={{ color: theme.accent }}>
              <span>Valeur projetée :</span><span>{totalValue.toLocaleString('fr-FR')} €</span>
            </div>
          </div>
        </div>
        <div className="border p-6 lg:col-span-7" style={surfaceStyle}>
          <h3 className="text-[16px] font-bold">Trajectoire de capitalisation</h3>
          <svg viewBox="0 0 480 220" className="mt-4 w-full">
            <polyline
              fill="none"
              stroke={theme.accent}
              strokeWidth="3"
              points={compoundSeries
                .map((pt, i) => {
                  const x = 24 + (i / Math.max(1, compoundSeries.length - 1)) * 432;
                  const y = 196 - (pt.value / maxVal) * 164;
                  return `${x},${y}`;
                })
                .join(' ')}
            />
            {compoundSeries.filter((_, i) => i % Math.max(1, Math.floor(compoundSeries.length / 6)) === 0 || i === compoundSeries.length - 1).map((pt) => {
              const x = 24 + (pt.year / Math.max(1, years)) * 432;
              const y = 196 - (pt.value / maxVal) * 164;
              return <circle key={pt.year} cx={x} cy={y} r="4" fill={theme.accent} />;
            })}
          </svg>
        </div>
      </div>
    );
  }

  if (kind === 'ecommerce-margin' || kind === 'marketing-funnel' || kind === 'business-model') {
    const netUnit = price - cogs - shipping - cac;
    const netPct = price > 0 ? (netUnit / price) * 100 : 0;
    const leads = Math.round((visitors * leadRate) / 100);
    const sales = Math.round((leads * closeRate) / 100);
    const revenue = sales * avgOrder;

    return kind === 'marketing-funnel' ? (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border p-6 lg:col-span-5" style={surfaceStyle}>
          <h3 className="text-[16px] font-bold">Simulateur de tunnel d’acquisition</h3>
          <div className="mt-4 space-y-4 text-[13px]">
            <label className="block"><span className="flex justify-between"><span>Visiteurs</span><strong className="font-mono tabular-nums">{visitors.toLocaleString('fr-FR')}</strong></span><input type="range" min={1000} max={50000} step={1000} value={visitors} onChange={(e) => setVisitors(Number(e.target.value))} className="mt-2 w-full" /></label>
            <label className="block"><span className="flex justify-between"><span>Conversion prospect (%)</span><strong className="font-mono tabular-nums">{leadRate}%</strong></span><input type="range" min={1} max={15} step={0.5} value={leadRate} onChange={(e) => setLeadRate(Number(e.target.value))} className="mt-2 w-full" /></label>
            <label className="block"><span className="flex justify-between"><span>Taux de vente (%)</span><strong className="font-mono tabular-nums">{closeRate}%</strong></span><input type="range" min={2} max={35} value={closeRate} onChange={(e) => setCloseRate(Number(e.target.value))} className="mt-2 w-full" /></label>
            <label className="block"><span className="flex justify-between"><span>Panier moyen (€)</span><strong className="font-mono tabular-nums">{avgOrder} €</strong></span><input type="range" min={20} max={500} step={5} value={avgOrder} onChange={(e) => setAvgOrder(Number(e.target.value))} className="mt-2 w-full" /></label>
          </div>
        </div>
        <div className="border p-6 lg:col-span-7 flex flex-col justify-center gap-4" style={surfaceStyle}>
          {[
            { label: 'Visiteurs qualifiés', value: visitors.toLocaleString('fr-FR'), w: 100 },
            { label: 'Prospects captés', value: leads.toLocaleString('fr-FR'), w: Math.max(18, (leads / Math.max(1, visitors)) * 300) },
            { label: 'Clients convertis', value: sales.toLocaleString('fr-FR'), w: Math.max(14, (sales / Math.max(1, leads)) * 180) },
          ].map((step) => (
            <div key={step.label}>
              <div className="flex justify-between text-[13px] mb-1"><span>{step.label}</span><strong className="font-mono tabular-nums">{step.value}</strong></div>
              <div className="h-6 w-full" style={{ backgroundColor: `${theme.ink}14` }}>
                <div className="h-full transition-all duration-300" style={{ width: `${Math.min(100, step.w)}%`, backgroundColor: theme.accent }} />
              </div>
            </div>
          ))}
          <div className="mt-3 border-t pt-4 flex justify-between font-mono text-[15px] font-bold tabular-nums" style={{ borderColor: `${theme.ink}1E`, color: theme.accent }}>
            <span>Revenu estimé :</span>
            <span>{revenue.toLocaleString('fr-FR')} €</span>
          </div>
        </div>
      </div>
    ) : (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border p-6 lg:col-span-6" style={surfaceStyle}>
          <h3 className="text-[16px] font-bold">Calculateur de marge unitaire</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 text-[13px]">
            <label><span>Prix de vente (€)</span><input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} className="mt-1 w-full border bg-transparent px-3 py-2 font-mono tabular-nums" style={{ borderColor: `${theme.ink}28` }} /></label>
            <label><span>Coût produit (€)</span><input type="number" value={cogs} onChange={(e) => setCogs(Number(e.target.value) || 0)} className="mt-1 w-full border bg-transparent px-3 py-2 font-mono tabular-nums" style={{ borderColor: `${theme.ink}28` }} /></label>
            <label><span>Livraison (€)</span><input type="number" value={shipping} onChange={(e) => setShipping(Number(e.target.value) || 0)} className="mt-1 w-full border bg-transparent px-3 py-2 font-mono tabular-nums" style={{ borderColor: `${theme.ink}28` }} /></label>
            <label><span>Coût acquisition (€)</span><input type="number" value={cac} onChange={(e) => setCac(Number(e.target.value) || 0)} className="mt-1 w-full border bg-transparent px-3 py-2 font-mono tabular-nums" style={{ borderColor: `${theme.ink}28` }} /></label>
          </div>
        </div>
        <div className="border p-6 lg:col-span-6 flex flex-col justify-center" style={surfaceStyle}>
          <p className="text-[13px] opacity-75">Marge nette par commande</p>
          <p className="mt-2 font-mono text-[42px] font-bold tabular-nums" style={{ color: netUnit >= 0 ? theme.accent : '#DC2626' }}>
            {netUnit.toFixed(2)} €
          </p>
          <p className="mt-1 font-mono text-[14px] tabular-nums opacity-80">
            Rentabilité nette : {netPct.toFixed(1)} %
          </p>
        </div>
      </div>
    );
  }

  if (kind === 'cyber-audit') {
    const checks = [
      { label: 'Au moins 12 caractères', ok: pw.length >= 12 },
      { label: 'Lettres majuscules et minuscules', ok: /[a-z]/.test(pw) && /[A-Z]/.test(pw) },
      { label: 'Chiffres intégrés', ok: /\d/.test(pw) },
      { label: 'Symbole spécial', ok: /[^a-zA-Z0-9]/.test(pw) },
    ];
    const score = checks.filter((c) => c.ok).length;
    return (
      <div className="border p-6" style={surfaceStyle}>
        <h3 className="text-[16px] font-bold">Laboratoire d’hygiène & robustesse</h3>
        <input
          type="text"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          placeholder="Tester une phrase de passe..."
          className="mt-4 w-full border bg-transparent px-4 py-3 font-mono text-[15px]"
          style={{ borderColor: `${theme.ink}30` }}
        />
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {checks.map((c) => (
            <div key={c.label} className="border px-3 py-2 text-[13px]" style={{ borderColor: `${theme.ink}1F` }}>
              <span style={{ color: c.ok ? theme.secondary : theme.accent }}>
                {c.ok ? 'Valide' : 'À renforcer'}
              </span>
              <span className="opacity-70"> · </span>
              <span>{c.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-[13px] tabular-nums" style={{ color: theme.accent }}>
          Critères validés : {score} / {checks.length}
        </p>
      </div>
    );
  }

  if (kind === 'language-flashcards') {
    const cards = [
      { front: 'Clarity drives momentum', back: 'La clarté crée l’élan.' },
      { front: 'Consistent practice builds fluency', back: 'La pratique régulière construit la fluidité.' },
      { front: 'Listen before answering', back: 'Écouter avant de répondre.' },
    ];
    const active = cards[cardIdx % cards.length];
    return (
      <div className="border p-8 text-center" style={surfaceStyle}>
        <p className="text-[12px] uppercase tracking-[0.12em] opacity-70">
          Carte interactive
        </p>
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="mx-auto mt-5 flex min-h-[160px] w-full max-w-[460px] cursor-pointer items-center justify-center border p-8 text-[22px] font-bold transition-transform hover:-translate-y-0.5"
          style={{ backgroundColor: theme.bg, borderColor: `${theme.ink}25`, fontFamily: theme.displayFont }}
        >
          {flipped ? active.back : active.front}
        </button>
        <div className="mt-5 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="cursor-pointer border px-5 py-2 text-[13px] font-semibold"
            style={{ borderColor: `${theme.ink}30` }}
          >
            {flipped ? 'Voir expression' : 'Afficher le sens'}
          </button>
          <button
            type="button"
            onClick={() => {
              setFlipped(false);
              setCardIdx((i) => (i + 1) % cards.length);
            }}
            className="cursor-pointer px-5 py-2 text-[13px] font-semibold"
            style={{ backgroundColor: theme.accent, color: theme.dark ? '#0B0F14' : '#FFFFFF' }}
          >
            Suivante
          </button>
        </div>
      </div>
    );
  }

  if (kind === 'project-kanban') {
    const cols: { id: 'todo' | 'doing' | 'done'; title: string }[] = [
      { id: 'todo', title: 'À faire' },
      { id: 'doing', title: 'En cours' },
      { id: 'done', title: 'Terminé' },
    ];
    const moveTask = (id: string) => {
      setTasks((prev) =>
        prev.map((t) =>
          t.id !== id
            ? t
            : { ...t, col: t.col === 'todo' ? 'doing' : t.col === 'doing' ? 'done' : 'todo' }
        )
      );
    };
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cols.map((col) => (
          <div key={col.id} className="border p-4" style={surfaceStyle}>
            <h4 className="border-b pb-2 text-[13px] font-bold" style={{ borderColor: `${theme.ink}1E` }}>
              {col.title}
            </h4>
            <div className="mt-3 space-y-2">
              {tasks.filter((t) => t.col === col.id).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => moveTask(t.id)}
                  className="w-full cursor-pointer border p-3 text-start text-[13px] transition-opacity hover:opacity-80"
                  style={{ backgroundColor: theme.bg, borderColor: `${theme.ink}22` }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Fallback bespoke structured interactive studio for remaining academies
  const bars = [
    { label: 'Cadrage', value: 84 },
    { label: 'Pratique', value: 68 },
    { label: 'Contrôle', value: 92 },
    { label: 'Synthèse', value: 76 },
  ];
  return (
    <div className="border p-6" style={surfaceStyle}>
      <h3 className="text-[16px] font-bold">Atelier interactif — {siteTitle}</h3>
      <p className="mt-2 max-w-[60ch] text-[14px] opacity-80">
        Visualisez la répartition recommandée entre cadrage, pratique active, vérification et documentation pour votre parcours.
      </p>
      <div className="mt-6 space-y-3">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="flex justify-between text-[13px] mb-1">
              <span>{b.label}</span>
              <span className="font-mono tabular-nums">{b.value}%</span>
            </div>
            <div className="h-3 w-full" style={{ backgroundColor: `${theme.ink}14` }}>
              <div className="h-full" style={{ width: `${b.value}%`, backgroundColor: theme.accent }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
