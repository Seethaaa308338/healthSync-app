import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NutritionController } from './nutrition.controller';
import { NutritionService } from './nutrition.service';
import {
  NutritionLog,
  NutritionLogSchema,
} from './nutrition.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: NutritionLog.name,
        schema: NutritionLogSchema,
      },
    ]),
  ],
  controllers: [NutritionController],
  providers: [NutritionService],
  exports: [NutritionService],
})
export class NutritionModule{}