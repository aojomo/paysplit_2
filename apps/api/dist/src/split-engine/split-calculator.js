export function calculateSplit(salaryMinor, rules) {
    if (salaryMinor <= 0n)
        throw new RangeError('Salary must be a positive integer amount');
    const ordered = [...rules].sort((a, b) => a.priority - b.priority ||
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime() ||
        a.id.localeCompare(b.id));
    let remaining = salaryMinor;
    const allocations = [];
    for (const rule of ordered) {
        if (!Number.isInteger(rule.priority) || rule.priority < 1)
            throw new RangeError('Rule priority must be a positive integer');
        let requested;
        if (rule.method === 'FIXED') {
            if (rule.fixedMinor === null || rule.fixedMinor === undefined || rule.fixedMinor <= 0n)
                throw new RangeError('Fixed rule amount must be positive');
            requested = rule.fixedMinor;
        }
        else {
            const bps = rule.percentageBps;
            if (bps === null || bps === undefined || !Number.isInteger(bps) || bps < 1 || bps > 10000)
                throw new RangeError('Percentage must be between 1 and 10000 basis points');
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
//# sourceMappingURL=split-calculator.js.map