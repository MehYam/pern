import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
    Logger.log('bootstrapping');
    const app = await NestFactory.create(AppModule);

    app.enableCors({
        origin: 'http://localhost:5173', // frontend dev server origin
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
        allowedHeaders: 'Content-Type, Authorization',
        credentials: true, // allow cookies/auth headers if needed    
    })
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
