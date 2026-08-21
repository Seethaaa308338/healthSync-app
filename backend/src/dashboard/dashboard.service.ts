import { Injectable } from '@nestjs/common';
import { AppointmentService } from '../appointments/appointment.service';
import { NutritionService } from '../nutrition/nutrition.service';

@Injectable()
export class DashboardService {
  constructor(
    private readonly nutritionService: NutritionService,
    private readonly appointmentService: AppointmentService,
  ) {}

  async getDashboard(userId: string) {
    const [nutrition, appointments] = await Promise.all([
      this.nutritionService.getSummary(userId),
      this.appointmentService.findByUser(userId),
    ]);

    return {
      userId,

      today: {
        steps: 6248,
        activeMinutes: 46,
        sleepHours: 7.4,
        caloriesConsumed: nutrition.totalCalories,
        proteinConsumed: nutrition.totalProtein,
      },

      goals: {
        dailySteps: 8000,
        dailyCalories: 2000,
      },

      upcomingAppointment: appointments[0] ?? null,

      recentMeals: nutrition.entries.slice(0, 3),
    };
  }
}