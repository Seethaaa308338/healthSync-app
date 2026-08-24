import { Module } from '@nestjs/common';

import { AppointmentModule } from '../appointments/appointment.module';
import { AuthModule } from '../auth/auth.module';
import { IntegrationsModule } from '../integrations/integrations.module';
import { NutritionModule } from '../nutrition/nutrition.module';

import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';

@Module({
  imports: [
    AuthModule,
    NutritionModule,
    AppointmentModule,
    IntegrationsModule,
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}