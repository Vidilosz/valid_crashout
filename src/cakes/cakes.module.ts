import { Module } from '@nestjs/common';
import { CakesService } from './cakes.service.js';
import { CakesController } from './cakes.controller.js';
import { Prisma } from '../generated/prisma/browser.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  controllers: [CakesController],
  providers: [CakesService],
  imports:[PrismaModule]
})
export class CakesModule {}
