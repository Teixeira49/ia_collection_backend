import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { InterfacesService } from './interfaces.service';
import { CreateInterfaceDto } from './dto/create-interface.dto';
import { UpdateInterfaceDto } from './dto/update-interface.dto';

@Controller('interfaces')
export class InterfacesController {
  constructor(private readonly interfacesService: InterfacesService) {}

  @Post()
  create(@Body() createInterfaceDto: CreateInterfaceDto) {
    return this.interfacesService.create(createInterfaceDto);
  }

  @Get()
  findAll() {
    return this.interfacesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.interfacesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInterfaceDto: UpdateInterfaceDto) {
    return this.interfacesService.update(+id, updateInterfaceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.interfacesService.remove(+id);
  }
}
