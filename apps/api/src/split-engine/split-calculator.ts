export type AllocationRule = {
  id: string;
  priority: number;
  createdAt: Date | string;
  method: 'FIXED' | 'PERCENTAGE';
  fixedMinor?: bigint | null;
  percentageBps?: number | null;
};
export type Allocation = {
  ruleId: string;
  requestedMinor: bigint;
  allocatedMinor: bigint;
  status: 'ALLOCATED' | 'SKIPPED';
  reason?: 'INSUFFICIENT_FUNDS' | 'ROUNDED_TO_ZERO';
};
export type SplitCalculation = {
  salaryMinor: bigint;
  allocatedMinor: bigint;
  remainingMinor: bigint;
  allocations: Allocation[];
};

export function calculateSplit(salaryMinor: bigint, rules: AllocationRule[]): SplitCalculation {
  if (salaryMinor <= 0n) throw new RangeError('Salary must be a positive integer amount');
  // Stable tie-breakers make a retry produce the same outcome for the same rules.
  const ordered = [...rules].sort(
    (a, b) =>
      a.priority - b.priority ||
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime() ||
      a.id.localeCompare(b.id),
  );
  let remaining = salaryMinor;
  const allocations: Allocation[] = [];
  for (const rule of ordered) {
    if (!Number.isInteger(rule.priority) || rule.priority < 1)
      throw new RangeError('Rule priority must be a positive integer');
    let requested: bigint;
    if (rule.method === 'FIXED') {
      if (rule.fixedMinor === null || rule.fixedMinor === undefined || rule.fixedMinor <= 0n)
        throw new RangeError('Fixed rule amount must be positive');
      requested = rule.fixedMinor;
    } else {
      const bps = rule.percentageBps;
      if (bps === null || bps === undefined || !Number.isInteger(bps) || bps < 1 || bps > 10000)
        throw new RangeError('Percentage must be between 1 and 10000 basis points');
      // Percentages are based on the original receipt, not the remainder after earlier rules.
      requested = (salaryMinor * BigInt(bps) + 5000n) / 10000n;
      if (requested === 0n) {
        allocations.push({
          ruleId: rule.id,
          requestedMinor: 0n,
          allocatedMinor: 0n,
          status: 'SKIPPED',
          reason: 'ROUNDED_TO_ZERO',
        });
        continue;
      }
    }
    if (requested > remaining) {
      // Fixed rules are all-or-nothing so a rule never silently receives a partial amount.
      allocations.push({
        ruleId: rule.id,
        requestedMinor: requested,
        allocatedMinor: 0n,
        status: 'SKIPPED',
        reason: 'INSUFFICIENT_FUNDS',
      });
      continue;
    }
    remaining -= requested;
    allocations.push({
      ruleId: rule.id,
      requestedMinor: requested,
      allocatedMinor: requested,
      status: 'ALLOCATED',
    });
  }
  const allocatedMinor = salaryMinor - remaining;
  return {
    salaryMinor,
    allocatedMinor,
    remainingMinor: remaining,
    allocations,
  };
}
