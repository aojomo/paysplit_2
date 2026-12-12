import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client.js';
import { runtimeDatabaseUrl } from '../payments/payment-provider.js';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);
  constructor() {
    const connectionString = runtimeDatabaseUrl();
    if (!connectionString || connectionString.includes('SESSION_POOLER_CONNECTION_STRING'))
      throw new Error('DATABASE_URL must be configured');
    super({ adapter: new PrismaPg({ connectionString }) });
  }
  async onModuleInit() {
    await this.$connect();
    await this.$queryRaw`SELECT 1`;
    this.logger.log('Prisma connected to PostgreSQL');
  }
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
