import { IsOptional, IsString, IsNumber, IsEnum, Min } from 'class-validator';
import { Type } from 'class-transformer';

export enum SortByOptions {
  followerCount = 'followerCount',
  name = 'name',
  createdAt = 'createdAt'
}

export enum OrderOptions {
  asc = 'asc',
  desc = 'desc'
}

export class GetCreatorsDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number = 10;

  @IsOptional()
  @IsString()
  q?: string;

  @IsOptional()
  @IsString()
  platform?: string;

  @IsOptional()
  @IsString()
  niche?: string;

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  minFollowers?: number;

  @IsOptional()
  @IsEnum(SortByOptions)
  sortBy?: SortByOptions = SortByOptions.followerCount;

  @IsOptional()
  @IsEnum(OrderOptions)
  order?: OrderOptions = OrderOptions.desc;
}