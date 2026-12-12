import { Module } from '@nestjs/common';
import { SplitEngineService } from './split-engine.service.js';
@Module({ providers: [SplitEngineService], exports: [SplitEngineService] })
export class SplitEngineModule {}
