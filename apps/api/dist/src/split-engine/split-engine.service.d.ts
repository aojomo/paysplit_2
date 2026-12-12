import { type AllocationRule } from './split-calculator.js';
export declare class SplitEngineService {
    calculate(salaryMinor: bigint, rules: AllocationRule[]): import("./split-calculator.js").SplitCalculation;
}
