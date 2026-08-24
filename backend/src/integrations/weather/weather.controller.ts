import {
  BadRequestException,
  Controller,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { WeatherService } from './weather.service';

@UseGuards(JwtAuthGuard)
@Controller('integrations/weather')
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Get()
  getWeather(
    @Query('latitude') latitude = '-37.8136',
    @Query('longitude') longitude = '144.9631',
  ) {
    const parsedLatitude = Number(latitude);
    const parsedLongitude = Number(longitude);

    if (
      Number.isNaN(parsedLatitude) ||
      Number.isNaN(parsedLongitude)
    ) {
      throw new BadRequestException(
        'Latitude and longitude must be valid numbers',
      );
    }

    return this.weatherService.getCurrentWeather(
      parsedLatitude,
      parsedLongitude,
    );
  }
}