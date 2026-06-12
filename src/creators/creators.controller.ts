import { Controller, Get, Param, Query } from '@nestjs/common';
import { CreatorsService } from './creators.service';
import { GetCreatorsDto } from './dto/get-creators.dto';

@Controller('creators')
export class CreatorsController {
  constructor(private readonly creatorsService: CreatorsService) {}

  @Get()
  findAll(@Query() query: GetCreatorsDto) {
    return this.creatorsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.creatorsService.findOne(id);
  }
}