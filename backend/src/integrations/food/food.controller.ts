import {
  BadRequestException,
  Controller,
  Get,
  Query,
} from '@nestjs/common';
import { FoodService } from './food.service';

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