import { Injectable } from '@nestjs/common';
import { calculateSplit, type AllocationRule } from './split-calculator.js';
@Injectable()
export class SplitEngineService {
  calculate(salaryMinor: bigint, rules: AllocationRule[]) {
    return calculateSplit(salaryMinor, rules);
  }
}
