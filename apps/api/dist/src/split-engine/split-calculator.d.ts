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
export declare function calculateSplit(salaryMinor: bigint, rules: AllocationRule[]): SplitCalculation;
