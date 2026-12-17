import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { StagesModule } from './stages/stages.module';
@Module({ imports: [PrismaModule, StagesModule] })
export class AppModule {}
