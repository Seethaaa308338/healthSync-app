import { Injectable } from '@nestjs/common';
import { setDefaultResultOrder } from 'node:dns';

setDefaultResultOrder('ipv4first');

@Injectable()
export class FitnessService {
  async getFitnessData() {
    const response = await fetch(
      'https://wger.de/api/v2/exerciseinfo/?language=2&limit=5',
      {
        headers: {
          'User-Agent': 'HealthSyncPro/1.0 (student demo)',
          Accept: 'application/json',
        },
      },
    );

    if (!response.ok) {
      throw new Error('Could not fetch fitness data');
    }

    const data = await response.json();

    return {
      source: 'Wger Fitness API',
      wearableSummary: {
        steps: 6248,
        activeMinutes: 46,
        sleepHours: 7.4,
        dataMode: 'Demo wearable data',
      },
      recommendedExercises: (data.results ?? []).map(
        (exercise: any) => ({
          id: exercise.id,
          name: exercise.name,
          description: exercise.description
            ?.replace(/<[^>]*>/g, '')
            .trim(),
          category: exercise.category?.name ?? 'General',
        }),
      ),
    };
  }
}