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
    const [nutrition, appointments, weather] =
      await Promise.all([
        this.nutritionService.getSummary(userId),

        this.appointmentService.findByUser(userId),

        this.weatherService
          .getCurrentWeather(8.5241, 76.9366)
          .catch(() => ({
            location: {
              latitude: 8.5241,
              longitude: 76.9366,
            },
            current: {
              time: new Date().toISOString(),
              interval: 900,
              temperature_2m: 30,
              relative_humidity_2m: 70,
              apparent_temperature: 32,
              precipitation: 0,
              weather_code: 0,
              wind_speed_10m: 5,
            },
            suggestion:
              'Weather service temporarily unavailable. Showing demo weather data.',
          })),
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