import { NestFactory } from '@nestjs/core';
import { AppModule } from '@app/app.module';
import { HttpExceptionFilter } from '@common/exceptions/http.exception.filter';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { ValidationError } from 'class-validator';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({
    exceptionFactory: (errors) => {
      const findFirstError = (errors: ValidationError[]): string => {
        for (const error of errors) {
          if (error.constraints) {
            return Object.values(error.constraints)[0];
          }
          if (error.children && error.children.length > 0) {
            return findFirstError(error.children);
          }
        }
        return 'Validation failed';
      }
      const firstError = findFirstError(errors);
      return new BadRequestException(firstError);
    }
  }))
  app.useGlobalFilters(new HttpExceptionFilter());
  
  const config = new DocumentBuilder()
    .setTitle('NestJS Backend Template')
    .setDescription('Generic backend template with Auth and TypeORM')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(3000);
}
bootstrap();
