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
import { Controller, HttpCode, Post, Req, UnauthorizedException } from '@nestjs/common';
import { ApiExcludeEndpoint } from '@nestjs/swagger';
import { PaystackWebhookService } from './paystack-webhook.service.js';
let PaystackWebhookController = class PaystackWebhookController {
    service;
    constructor(service) {
        this.service = service;
    }
    handle(request) {
        if (!request.rawBody)
            throw new UnauthorizedException('Raw request body is required for Paystack signature verification');
        return this.service.handle(request.rawBody, {
            modern: request.headers['paystack-signature'],
            legacy: request.headers['x-paystack-signature'],
        });
    }
};
__decorate([
    Post(),
    HttpCode(200),
    ApiExcludeEndpoint(),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PaystackWebhookController.prototype, "handle", null);
PaystackWebhookController = __decorate([
    Controller('webhooks/paystack'),
    __metadata("design:paramtypes", [PaystackWebhookService])
], PaystackWebhookController);
export { PaystackWebhookController };
//# sourceMappingURL=paystack-webhook.controller.js.map