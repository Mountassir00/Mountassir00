/**
 * Départements — supervision view of the 32 departments of MOUNTASSIR ONE.
 * Read-only: maturity is an observed fact (see departments.ts), never edited here.
 */
import { useMemo, useState } from 'react';
import type { ExperienceProps } from '@sdk';
import { ASSESSED_AT, DEPARTMENTS, MATURITY_LABEL, STAGE_LABEL, stageOf, type Stage } from './departments';
import './departements.css';

const STAGES: Stage[] = ['active', 'dev', 'todo'];
const nameOf = (num: string) => DEPARTMENTS.find((x) => x.num === num)?.name ?? num;

export default function Departements({ config }: ExperienceProps) {
  const showEmpty = config.showEmpty !== false;
  const [stage, setStage] = useState<Stage | 'all'>('all');
  const counts = useMemo(() => Object.fromEntries(STAGES.map((s) => [s, DEPARTMENTS.filter((x) => stageOf(x.maturity) === s).length])) as Record<Stage, number>, []);
  const list = DEPARTMENTS.filter((x) => (showEmpty || x.maturity !== 'M0') && (stage === 'all' || stageOf(x.maturity) === stage));

  return (
    <section className="dp" aria-label="Départements de MOUNTASSIR ONE">
      <header className="dp-top">
        <h2>Départements</h2>
        <p className="dp-meta">Maturité vérifiée le {ASSESSED_AT}. Un département ne monte d’un niveau que sur preuve observée.</p>
        <div className="dp-filters" role="group" aria-label="Filtrer par état">
          <button type="button" aria-pressed={stage === 'all'} onClick={() => setStage('all')}>Tous · {DEPARTMENTS.length}</button>
          {STAGES.map((s) => (
            <button key={s} type="button" data-stage={s} aria-pressed={stage === s} onClick={() => setStage(s)}>
              {STAGE_LABEL[s]} · {counts[s]}
            </button>
          ))}
        </div>
      </header>
      <ul className="dp-grid">
        {list.map((x) => {
          const s = stageOf(x.maturity);
          return (
            <li key={x.num} className="dp-card" data-stage={s}>
              <div className="dp-card__head">
                <span className="dp-num">{x.num}</span>
                <h3>{x.name}</h3>
                <span className="dp-pill" title={MATURITY_LABEL[x.maturity]}>{x.maturity} · {STAGE_LABEL[s]}</span>
              </div>
              <p className="dp-mission">{x.mission}</p>
              <p className="dp-real"><strong>Réel :</strong> {x.real || 'rien pour l’instant'}</p>
              {x.deps.length > 0 && <p className="dp-deps">Dépend de : {x.deps.map((n) => `${n} ${nameOf(n)}`).join(', ')}</p>}
            </li>
          );
        })}
      </ul>
      {list.length === 0 && <p className="dp-empty">Aucun département dans cet état.</p>}
    </section>
  );
}
