import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UsersModule } from './users/users.module';
import { NutritionModule } from './nutrition/nutrition.module';
import { AppointmentModule } from './appointments/appointment.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { IntegrationsModule } from './integrations/integrations.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb://localhost:27017/healthsync',
    ),

    UsersModule,
    NutritionModule,
    AppointmentModule,
    DashboardModule,
    IntegrationsModule,
  ],

  controllers: [AppController],

  providers: [AppService],
})
export class AppModule {}