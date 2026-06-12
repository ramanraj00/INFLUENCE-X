import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GetCreatorsDto } from './dto/get-creators.dto';

@Injectable()
export class CreatorsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: GetCreatorsDto) {
    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (query.niche) where.primaryNiche = query.niche;
    if (query.country) where.country = query.country;

    if (query.q) {
      where.OR = [
        { name: { contains: query.q, mode: 'insensitive' } },
        { bio: { contains: query.q, mode: 'insensitive' } },
      ];
    }

    if (query.platform || query.minFollowers) {
      where.Platform = {
        some: {
          ...(query.platform && { platformType: query.platform }),
          ...(query.minFollowers && { followerCount: { gte: query.minFollowers } }),
        },
      };
    }

   let orderBy: any = {};
if (query.sortBy === 'followerCount') {
  orderBy = { platforms: { _count: query.order || 'desc' } };
} else {
  orderBy = { [query.sortBy || 'createdAt']: query.order || 'desc' };
}

    const [data, total] = await Promise.all([
      this.prisma.creator.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: { platforms: true },
      }),
      this.prisma.creator.count({ where }),
    ]);

    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async findOne(id: string) {
    const creator = await this.prisma.creator.findUnique({
      where: { id },
      include: { platforms: true },
    });

    if (!creator) throw new NotFoundException('Creator not found');
    return creator;
  }
}