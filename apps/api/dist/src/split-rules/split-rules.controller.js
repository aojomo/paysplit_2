var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { createSplitRuleSchema } from './split-rule.schemas.js';
import { SplitRulesService } from './split-rules.service.js';
let SplitRulesController = class SplitRulesController {
    rules;
    constructor(rules) {
        this.rules = rules;
    }
    list(user) {
        return this.rules.list(user.id);
    }
    create(user, body) {
        return this.rules.create(user.id, body);
    }
    update(user, id, body) {
        return this.rules.update(user.id, id, body);
    }
    pause(user, id) {
        return this.rules.pause(user.id, id);
    }
    resume(user, id) {
        return this.rules.resume(user.id, id);
    }
    remove(user, id) {
        return this.rules.remove(user.id, id);
    }
};
__decorate([
    Get(),
    ApiOperation({ summary: 'List rules in deterministic execution order' }),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SplitRulesController.prototype, "list", null);
__decorate([
    Post(),
    __param(0, CurrentUser()),
    __param(1, Body(new ZodValidationPipe(createSplitRuleSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], SplitRulesController.prototype, "create", null);
__decorate([
    Patch(':id'),
    __param(0, CurrentUser()),
    __param(1, Param('id')),
    __param(2, Body(new ZodValidationPipe(createSplitRuleSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], SplitRulesController.prototype, "update", null);
__decorate([
    Patch(':id/pause'),
    __param(0, CurrentUser()),
    __param(1, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SplitRulesController.prototype, "pause", null);
__decorate([
    Patch(':id/resume'),
    __param(0, CurrentUser()),
    __param(1, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SplitRulesController.prototype, "resume", null);
__decorate([
    Delete(':id'),
    __param(0, CurrentUser()),
    __param(1, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SplitRulesController.prototype, "remove", null);
SplitRulesController = __decorate([
    ApiTags('Split rules'),
    ApiBearerAuth(),
    UseGuards(AuthGuard),
    Controller('split-rules'),
    __metadata("design:paramtypes", [SplitRulesService])
], SplitRulesController);
export { SplitRulesController };
//# sourceMappingURL=split-rules.controller.js.map