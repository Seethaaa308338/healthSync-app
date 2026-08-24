import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { AuthModule } from '../auth/auth.module';
import { NutritionController } from './nutrition.controller';
import { NutritionService } from './nutrition.service';
import {
  NutritionLog,
  NutritionLogSchema,
} from './nutrition.schema';

@Module({
  imports: [
    AuthModule,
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
export class NutritionModule {}