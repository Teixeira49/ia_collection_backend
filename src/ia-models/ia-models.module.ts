import { Module } from '@nestjs/common';
import { IaModelsService } from './ia-models.service';
import { IaModelsController } from './ia-models.controller';

@Module({
  controllers: [IaModelsController],
  providers: [IaModelsService],
})
export class IaModelsModule {}
