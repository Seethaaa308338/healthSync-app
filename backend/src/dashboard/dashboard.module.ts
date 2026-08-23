import { Module } from '@nestjs/common';
import { AppointmentModule } from '../appointments/appointment.module';
import { NutritionModule } from '../nutrition/nutrition.module';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { IntegrationsModule } from '../integrations/integrations.module';

@Module({
  imports: [
    NutritionModule,
    AppointmentModule,
    IntegrationsModule,
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}