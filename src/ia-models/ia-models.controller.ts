import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { IaModelsService } from './ia-models.service';
import { CreateIaModelDto } from './dto/create-ia-model.dto';
import { UpdateIaModelDto } from './dto/update-ia-model.dto';

@Controller('ia-models')
export class IaModelsController {
  constructor(private readonly iaModelsService: IaModelsService) {}

  @Post()
  create(@Body() createIaModelDto: CreateIaModelDto) {
    return this.iaModelsService.create(createIaModelDto);
  }

  @Get()
  findAll() {
    return this.iaModelsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.iaModelsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateIaModelDto: UpdateIaModelDto) {
    return this.iaModelsService.update(+id, updateIaModelDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.iaModelsService.remove(+id);
  }
}
