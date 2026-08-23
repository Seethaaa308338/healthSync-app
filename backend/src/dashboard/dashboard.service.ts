import { Injectable } from '@nestjs/common';
import { AppointmentService } from '../appointments/appointment.service';
import { NutritionService } from '../nutrition/nutrition.service';
import { WeatherService } from '../integrations/weather/weather.service';

@Injectable()
export class DashboardService {
  constructor(
    private readonly nutritionService: NutritionService,
    private readonly appointmentService: AppointmentService,
    private readonly weatherService: WeatherService,
  ) {}

  async getDashboard(userId: string) {
    const [nutrition, appointments, weather] = await Promise.all([
      this.nutritionService.getSummary(userId),
      this.appointmentService.findByUser(userId),

      
      this.weatherService.getCurrentWeather(8.5241, 76.9366),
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

      weather,
    };
  }
}