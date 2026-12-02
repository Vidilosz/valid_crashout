import { Module } from '@nestjs/common';
import { IcecreamsService } from './icecreams.service.js';
import { IcecreamsController } from './icecreams.controller.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  controllers: [IcecreamsController],
  providers: [IcecreamsService],
  imports:[PrismaModule]
})
export class IcecreamsModule {}
