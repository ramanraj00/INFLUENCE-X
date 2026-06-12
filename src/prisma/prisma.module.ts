import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Ise @Global kar diya taaki pure app mein baar-baar import na karna pade
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Yahan se export ho raha hai, tabhi CreatorsService use kar payega!
})
export class PrismaModule {}