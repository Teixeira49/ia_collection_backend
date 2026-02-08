import { Injectable } from '@nestjs/common';
import { CreateInterfaceDto } from './dto/create-interface.dto';
import { UpdateInterfaceDto } from './dto/update-interface.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class InterfacesService {
  constructor(private prisma: PrismaService) { }

  create(createInterfaceDto: CreateInterfaceDto) {
    return this.prisma.interface.create({
      data: {
        ...createInterfaceDto,
      },
    });
  }

  findAll() {
    return this.prisma.interface.findMany();
  }

  findOne(id: number) {
    return this.prisma.interface.findUnique({
      where: { id },
    });
  }

  update(id: number, updateInterfaceDto: UpdateInterfaceDto) {
    return this.prisma.interface.update({
      where: { id },
      data: updateInterfaceDto,
    });
  }

  remove(id: number) {
    return this.prisma.interface.delete({
      where: { id },
    });
  }
}
