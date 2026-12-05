/** Morning-brief line: what needs the owner now, most urgent first. Pure, so it is unit-tested. */
export interface BriefInput {
  pendingDecisions: number;
  openIncidents: number;
  failedTasks: number;
  /** relative change of estimated cost vs previous period, null when not comparable */
  costDelta: number | null;
}
export interface BriefItem { id: 'decisions' | 'incidents' | 'failed' | 'cost'; text: string }

const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;

export function briefing(i: BriefInput): BriefItem[] {
  const out: BriefItem[] = [];
  if (i.pendingDecisions > 0) out.push({ id: 'decisions', text: `${plural(i.pendingDecisions, 'arbitrage t’attend', 'arbitrages t’attendent')}` });
  if (i.openIncidents > 0) out.push({ id: 'incidents', text: plural(i.openIncidents, 'incident ouvert', 'incidents ouverts') });
  if (i.failedTasks > 0) out.push({ id: 'failed', text: plural(i.failedTasks, 'tâche en échec', 'tâches en échec') });
  if (i.costDelta != null && i.costDelta >= 0.2) out.push({ id: 'cost', text: `coût estimé en hausse de ${Math.round(i.costDelta * 100)} %` });
  return out;
}
