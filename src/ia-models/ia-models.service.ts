import { Injectable } from '@nestjs/common';
import { CreateIaModelDto } from './dto/create-ia-model.dto';
import { UpdateIaModelDto } from './dto/update-ia-model.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class IaModelsService {
  constructor(private prisma: PrismaService) { }

  create(createIaModelDto: CreateIaModelDto) {
    const { categoryIds, interfaceIds, ...data } = createIaModelDto;
    return this.prisma.iAModel.create({
      data: {
        ...data,
        categories: categoryIds
          ? { connect: categoryIds.map((id) => ({ id })) }
          : undefined,
        interfaces: interfaceIds
          ? { connect: interfaceIds.map((id) => ({ id })) }
          : undefined,
      },
      include: {
        categories: true,
        interfaces: true,
      },
    });
  }

  findAll() {
    return this.prisma.iAModel.findMany({
      where: { deleted_at: null },
      include: {
        categories: true,
        interfaces: true,
      },
    });
  }

  findOne(id: number) {
    return this.prisma.iAModel.findUnique({
      where: { id, deleted_at: null },
      include: {
        categories: true,
        interfaces: true,
      },
    });
  }

  update(id: number, updateIaModelDto: UpdateIaModelDto) {
    const { categoryIds, interfaceIds, ...data } = updateIaModelDto;
    return this.prisma.iAModel.update({
      where: { id },
      data: {
        ...data,
        categories: categoryIds
          ? { set: categoryIds.map((id) => ({ id })) }
          : undefined,
        interfaces: interfaceIds
          ? { set: interfaceIds.map((id) => ({ id })) }
          : undefined,
      },
      include: {
        categories: true,
        interfaces: true,
      },
    });
  }

  remove(id: number) {
    return this.prisma.iAModel.update({
      where: { id },
      data: { deleted_at: new Date() },
    });
  }
}
