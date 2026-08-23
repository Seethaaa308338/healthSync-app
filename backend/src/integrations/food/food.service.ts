import { Injectable } from '@nestjs/common';
import { setDefaultResultOrder } from 'node:dns';

setDefaultResultOrder('ipv4first');

@Injectable()
export class FoodService {
  async searchFood(query: string) {
    const url =
      `https://world.openfoodfacts.org/cgi/search.pl` +
      `?search_terms=${encodeURIComponent(query)}` +
      `&search_simple=1` +
      `&action=process` +
      `&json=1` +
      `&page_size=20`;

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'HealthSyncPro/1.0 (student demo)',
      },
    });

    if (!response.ok) {
      throw new Error('Could not fetch food data');
    }

    const data = await response.json();
    const searchText = query.toLowerCase().trim();

    const products = (data.products ?? [])
      .filter((product: any) => {
        const productName =
          product.product_name?.toLowerCase() ?? '';

        return (
          productName.includes(searchText) &&
          product.nutriments?.['energy-kcal_100g'] !== undefined
        );
      })
      .map((product: any) => ({
        code: product.code,
        name: product.product_name,
        brand: product.brands ?? '',
        imageUrl: product.image_front_small_url ?? null,
        calories:
          product.nutriments?.['energy-kcal_100g'] ?? null,
        protein:
          product.nutriments?.proteins_100g ?? null,
        carbohydrates:
          product.nutriments?.carbohydrates_100g ?? null,
        fat:
          product.nutriments?.fat_100g ?? null,
      }))
      .sort((first: any, second: any) => {
        const firstStarts = first.name
          .toLowerCase()
          .startsWith(searchText);

        const secondStarts = second.name
          .toLowerCase()
          .startsWith(searchText);

        return Number(secondStarts) - Number(firstStarts);
      })
      .slice(0, 5);

    return {
      query,
      count: products.length,
      products,
    };
  }
}