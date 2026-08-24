import {
  BadRequestException,
  Controller,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { FoodService } from './food.service';

@UseGuards(JwtAuthGuard)
@Controller('integrations/food')
export class FoodController {
  constructor(private readonly foodService: FoodService) {}

  @Get('search')
  searchFood(@Query('query') query?: string) {
    if (!query || !query.trim()) {
      throw new BadRequestException(
        'Please provide a food search query',
      );
    }

    return this.foodService.searchFood(query.trim());
  }
}