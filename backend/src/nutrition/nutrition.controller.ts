import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateNutritionDto } from './nutrition.dto';
import { NutritionService } from './nutrition.service';

@UseGuards(JwtAuthGuard)
@Controller('nutrition')
export class NutritionController {
  constructor(
    private readonly nutritionService: NutritionService,
  ) {}

  @Post(':userId')
  create(
    @Param('userId') userId: string,
    @Body() dto: CreateNutritionDto,
  ) {
    return this.nutritionService.create(userId, dto);
  }

  @Get(':userId')
  findByUser(@Param('userId') userId: string) {
    return this.nutritionService.findByUser(userId);
  }

  @Get(':userId/summary')
  getSummary(@Param('userId') userId: string) {
    return this.nutritionService.getSummary(userId);
  }
}