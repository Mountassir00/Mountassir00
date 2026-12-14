import { describe, expect, it } from 'vitest';
import { DEPARTMENTS, stageOf } from '../../src/experiences/departements/departments';

describe('departements data', () => {
  it('lists the 32 departments once, with valid dependencies', () => {
    const nums = DEPARTMENTS.map((d) => d.num);
    expect(nums.length).toBe(32);
    expect(new Set(nums).size).toBe(32);
    for (const d of DEPARTMENTS) for (const dep of d.deps) expect(nums).toContain(dep);
  });
  it('matches the maturity assessed on 2026-12-13 (5 M2, 11 M1, 16 M0) and nothing is active yet', () => {
    const c = (m: string) => DEPARTMENTS.filter((d) => d.maturity === m).length;
    expect([c('M2'), c('M1'), c('M0')]).toEqual([5, 11, 16]);
    expect(DEPARTMENTS.some((d) => stageOf(d.maturity) === 'active')).toBe(false);
  });
});
