import { calculateSplit } from './split-calculator.js';

describe('calculateSplit', () => {
  const at = (n: number) => new Date(Date.UTC(2026, 0, n));
  it('uses the original salary for percentages and rounds half up in minor units', () => {
    const result = calculateSplit(10001n, [
      {
        id: 'fixed',
        priority: 1,
        createdAt: at(1),
        method: 'FIXED',
        fixedMinor: 1000n,
      },
      {
        id: 'percent',
        priority: 2,
        createdAt: at(2),
        method: 'PERCENTAGE',
        percentageBps: 1000,
      },
    ]);
    expect(result.allocations[1].requestedMinor).toBe(1000n);
    expect(result.remainingMinor).toBe(8001n);
  });
  it('skips an underfunded fixed rule completely and continues to later rules', () => {
    const result = calculateSplit(100n, [
      {
        id: 'large',
        priority: 1,
        createdAt: at(1),
        method: 'FIXED',
        fixedMinor: 120n,
      },
      {
        id: 'small',
        priority: 2,
        createdAt: at(2),
        method: 'FIXED',
        fixedMinor: 80n,
      },
    ]);
    expect(result.allocations.map((x) => x.status)).toEqual(['SKIPPED', 'ALLOCATED']);
    expect(result.remainingMinor).toBe(20n);
  });
  it('uses priority, creation time, and id as deterministic ordering', () => {
    const result = calculateSplit(100n, [
      {
        id: 'later',
        priority: 1,
        createdAt: at(2),
        method: 'FIXED',
        fixedMinor: 60n,
      },
      {
        id: 'first',
        priority: 1,
        createdAt: at(1),
        method: 'FIXED',
        fixedMinor: 60n,
      },
    ]);
    expect(result.allocations.map((x) => x.ruleId)).toEqual(['first', 'later']);
    expect(result.allocations[0].status).toBe('ALLOCATED');
    expect(result.allocations[1].status).toBe('SKIPPED');
  });
  it('keeps every amount integral and leaves the remainder unallocated', () => {
    const result = calculateSplit(3n, [
      {
        id: 'round',
        priority: 1,
        createdAt: at(1),
        method: 'PERCENTAGE',
        percentageBps: 5000,
      },
    ]);
    expect(result.allocations[0].requestedMinor).toBe(2n);
    expect(result.allocatedMinor + result.remainingMinor).toBe(result.salaryMinor);
  });
  it('rejects invalid or zero-value rules', () => {
    expect(() =>
      calculateSplit(100n, [
        {
          id: 'bad',
          priority: 1,
          createdAt: at(1),
          method: 'PERCENTAGE',
          percentageBps: 10001,
        },
      ]),
    ).toThrow();
  });
});
