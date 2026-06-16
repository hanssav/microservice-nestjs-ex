import { NestFactory } from '@nestjs/core';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(
    '/auth',
    createProxyMiddleware({
      target: 'http://user-service:3000',
      changeOrigin: true,
    }),
  );

  // app.use(
  //   '/users',
  //   createProxyMiddleware({
  //     target: 'http://user-service:3000',
  //     changeOrigin: true,
  //   }),
  // );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
