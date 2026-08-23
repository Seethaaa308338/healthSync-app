import { Injectable } from '@nestjs/common';
import { setDefaultResultOrder } from 'node:dns';

setDefaultResultOrder('ipv4first');

@Injectable()
export class ClinicService {
  async searchClinics(query: string) {
    const searchQuery = `${query}, Thiruvananthapuram, India`;

    const url =
      `https://nominatim.openstreetmap.org/search` +
      `?q=${encodeURIComponent(searchQuery)}` +
      `&format=jsonv2` +
      `&addressdetails=1` +
      `&limit=5` +
      `&countrycodes=in`;

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'HealthSyncPro/1.0 (student demo)',
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Could not fetch clinic data');
    }

    const data = await response.json();

    return {
      query,
      clinics: data.map((place: any) => ({
        id: place.place_id,
        name: place.name || place.display_name.split(',')[0],
        address: place.display_name,
        latitude: Number(place.lat),
        longitude: Number(place.lon),
        type: place.type,
      })),
    };
  }
}