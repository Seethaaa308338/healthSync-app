import { Module } from '@nestjs/common';
import { FoodModule } from './food/food.module';
import { WeatherModule } from './weather/weather.module';

@Module({
  imports: [
    WeatherModule,
    FoodModule,
  ],
  exports: [
    WeatherModule,
    FoodModule,
  ],
})
export class IntegrationsModule {}