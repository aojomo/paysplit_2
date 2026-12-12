var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { UsersModule } from '../users/users.module.js';
import { PaystackClient } from './paystack.client.js';
import { CollectionAccountsController } from './collection-accounts.controller.js';
import { CollectionAccountsService } from './collection-accounts.service.js';
import { PaystackWebhookController } from './paystack-webhook.controller.js';
import { PaystackWebhookService } from './paystack-webhook.service.js';
import { SplitExecutionService } from './split-execution.service.js';
import { LedgerModule } from '../ledger/ledger.module.js';
import { NotificationsModule } from '../notifications/notifications.module.js';
import { MockPaymentProvider } from './mock-payment.provider.js';
import { PAYMENT_PROVIDER, readPaymentConfiguration } from './payment-provider.js';
import { DemoPaymentsController } from './demo-payments.controller.js';
import { DemoPaymentsService } from './demo-payments.service.js';
let PaymentsModule = class PaymentsModule {
};
PaymentsModule = __decorate([
    Module({
        imports: [AuthModule, UsersModule, LedgerModule, NotificationsModule],
        controllers: [CollectionAccountsController, PaystackWebhookController, DemoPaymentsController],
        providers: [
            PaystackClient,
            MockPaymentProvider,
            {
                provide: PAYMENT_PROVIDER,
                useFactory: (paystack, mock) => readPaymentConfiguration().provider === 'mock' ? mock : paystack,
                inject: [PaystackClient, MockPaymentProvider],
            },
            CollectionAccountsService,
            PaystackWebhookService,
            SplitExecutionService,
            DemoPaymentsService,
        ],
        exports: [PaystackClient, SplitExecutionService],
    })
], PaymentsModule);
export { PaymentsModule };
//# sourceMappingURL=payments.module.js.map