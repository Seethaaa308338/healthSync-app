import { Module } from '@nestjs/common';
import { ClinicModule } from './clinics/clinic.module';
import { FoodModule } from './food/food.module';
import { WeatherModule } from './weather/weather.module';
import { FitnessModule } from './fitness/fitness.module';

@Module({
  imports: [
    WeatherModule,
    FoodModule,
    ClinicModule,
    FitnessModule,
  ],
  exports: [
    WeatherModule,
    FoodModule,
    ClinicModule,
    FitnessModule,
  ],
})
export class IntegrationsModule {}