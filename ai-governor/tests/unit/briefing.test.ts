import { describe, expect, it } from 'vitest';
import { briefing } from '../../src/experiences/control-center/briefing';

describe('briefing', () => {
  it('orders by urgency and pluralises', () => {
    const r = briefing({ pendingDecisions: 2, openIncidents: 1, failedTasks: 0, costDelta: 0.35 });
    expect(r.map((i) => i.id)).toEqual(['decisions', 'incidents', 'cost']);
    expect(r[0].text).toBe('2 arbitrages t’attendent');
    expect(r[2].text).toBe('coût estimé en hausse de 35 %');
  });
  it('is empty when nothing needs attention', () => {
    expect(briefing({ pendingDecisions: 0, openIncidents: 0, failedTasks: 0, costDelta: 0.1 })).toEqual([]);
    expect(briefing({ pendingDecisions: 0, openIncidents: 0, failedTasks: 0, costDelta: null })).toEqual([]);
  });
});
