import { Controller, Get, Post, Delete, Param, Body, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PrismaService } from '../prisma/prisma.service';

@Controller('shortlist')
@UseGuards(AuthGuard('jwt'))
export class ShortlistController {
  constructor(private prisma: PrismaService) {}

  private async ensureUser(userId: string, email: string) {
    await this.prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: {
        id: userId,
        email: email,
        password: 'mock',
      },
    });
  }

  @Post()
  async create(@Req() req: any, @Body('name') name: string) {
    await this.ensureUser(req.user.userId, req.user.email);
    return this.prisma.shortlist.create({
      data: {
        userId: req.user.userId,
        name: name || 'My Shortlist',
      },
    });
  }

  @Post(':shortlistId/add')
  async addCreator(
    @Param('shortlistId') shortlistId: string,
    @Body('creatorId') creatorId: string,
  ) {
    return this.prisma.shortlistItem.create({
      data: { shortlistId, creatorId },
    });
  }

  @Get()
  async getMyShortlists(@Req() req: any) {
    return this.prisma.shortlist.findMany({
      where: { userId: req.user.userId },
      include: { items: { include: { creator: true } } },
    });
  }

  @Delete(':shortlistId/remove/:creatorId')
  async removeCreator(
    @Param('shortlistId') shortlistId: string,
    @Param('creatorId') creatorId: string,
  ) {
    return this.prisma.shortlistItem.deleteMany({
      where: { shortlistId, creatorId },
    });
  }
}