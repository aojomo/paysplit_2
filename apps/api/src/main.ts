import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';
import { readPaymentConfiguration } from './payments/payment-provider.js';

async function bootstrap() {
  readPaymentConfiguration();
  // Webhook HMAC validation must use the bytes as received, before JSON parsing.
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
    rawBody: true,
  });
  app.enableCors({ origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' });
  const config = new DocumentBuilder()
    .setTitle('PaySplit API')
    .setDescription('PaySplit backend API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));
  const port = Number(process.env.PORT ?? 4000);
  await app.listen(port);
  console.log('PaySplit API is running on port ' + port);
}
await bootstrap();
