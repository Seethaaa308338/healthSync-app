import { Injectable } from '@nestjs/common';
import { setDefaultResultOrder } from 'node:dns';

setDefaultResultOrder('ipv4first');
@Injectable()

export class WeatherService {
  async getCurrentWeather(latitude: number, longitude: number) {
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${latitude}` +
      `&longitude=${longitude}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m` +
      `&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Could not fetch weather data');
    }

    const data = await response.json();

    return {
      location: {
        latitude,
        longitude,
      },
      current: data.current,
      suggestion: this.getSuggestion(
        data.current.weather_code,
        data.current.temperature_2m,
        data.current.precipitation,
      ),
    };
  }

  private getSuggestion(
    weatherCode: number,
    temperature: number,
    precipitation: number,
  ) {
    if (precipitation > 0 || weatherCode >= 51) {
      return 'Rainy weather. Consider an indoor workout today.';
    }

    if (temperature < 10) {
      return 'It is cold outside. Wear warm clothing for outdoor activity.';
    }

    if (weatherCode <= 3) {
      return 'Good weather for an outdoor walk.';
    }

    return 'Check the weather before planning outdoor activity.';
  }
}