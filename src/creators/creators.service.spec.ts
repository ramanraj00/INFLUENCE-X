import { Test, TestingModule } from '@nestjs/testing';
import { CreatorsService } from './creators.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import { Niche } from '@prisma/client';

const mockPrismaService = {
  creator: {
    findMany: jest.fn(),
    count: jest.fn(),
    findUnique: jest.fn(),
  },
};

describe('Creator Service', () => {
  let service: CreatorsService;
  let prisma: any;

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreatorsService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<CreatorsService>(CreatorsService);
    prisma = module.get(PrismaService);
  });

  it('should search creators by name/bio with query string', async () => {
    prisma.creator.findMany.mockResolvedValue([{ id: '1', name: 'Tech Creator' }]);
    prisma.creator.count.mockResolvedValue(1);

    const result = await service.findAll({ q: 'Tech', page: 1, limit: 10 });

    expect(result.data).toBeDefined();
    expect(result.data[0].name).toContain('Tech Creator');
    expect(prisma.creator.findMany).toHaveBeenCalled();
  });

  it('should filter creators by niche', async () => {
    prisma.creator.findMany.mockResolvedValue([{ id: '2', primaryNiche: Niche.EDUCATION }]);
    prisma.creator.count.mockResolvedValue(1);

    const result = await service.findAll({ niche: Niche.EDUCATION });
    expect(result.meta.total).toEqual(1);
  });

  it('should paginate results correctly', async () => {
    prisma.creator.findMany.mockResolvedValue([]);
    prisma.creator.count.mockResolvedValue(50);

    const result = await service.findAll({ page: 2, limit: 10 });
    expect(result.meta.page).toEqual(2);
    expect(result.meta.totalPages).toEqual(5);
  });

  it('should throw 404 NotFoundException if creator does not exist', async () => {
    prisma.creator.findUnique.mockResolvedValue(null);

    await expect(service.findOne('invalid-id')).rejects.toThrow(NotFoundException);
  });
});