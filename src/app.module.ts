import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CreatorsModule } from './creators/creators.module';
import { AuthModule } from './auth/auth.module';
import { ShortlistModule } from './shortlist/shortlist.module';

@Module({
  imports: [
    PrismaModule,
    CreatorsModule,
    AuthModule,
    ShortlistModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}