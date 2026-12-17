import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { StagesService } from './stages.service';
import { CreateStageDto } from './dto/create-stage.dto';
import { UpdateStageDto } from './dto/update-stage.dto';
@Controller('stages')
export class StagesController {
  constructor(private readonly stagesService: StagesService) {}
  @Get() findAll() { return this.stagesService.findAll(); }
  @Get('ville/:ville') findByCity(@Param('ville') ville: string) { return this.stagesService.findByCity(ville); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.stagesService.findOne(id); }
  @Post() create(@Body() data: CreateStageDto) { return this.stagesService.create(data); }
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateStageDto) { return this.stagesService.update(id, data); }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.stagesService.remove(id); }
}
