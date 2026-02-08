import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CategoriesModule } from './categories/categories.module';
import { InterfacesModule } from './interfaces/interfaces.module';
import { IaModelsModule } from './ia-models/ia-models.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    CategoriesModule,
    InterfacesModule,
    IaModelsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
