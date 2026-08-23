import { Injectable } from '@nestjs/common';
import { setDefaultResultOrder } from 'node:dns';

setDefaultResultOrder('ipv4first');

@Injectable()
export class FoodService {
  async searchFood(query: string) {
    const searchText = query.toLowerCase().trim();

    try {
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
        throw new Error('Food API request failed');
      }

      const data = await response.json();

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
        source: 'Open Food Facts API',
        query,
        count: products.length,
        products,
      };
    } catch {
      const fallbackFoods = [
        {
          code: 'demo-milk',
          name: 'Milk',
          brand: 'Demo food',
          imageUrl: null,
          calories: 60,
          protein: 3.2,
          carbohydrates: 5,
          fat: 3.3,
        },
        {
          code: 'demo-banana',
          name: 'Banana',
          brand: 'Demo food',
          imageUrl: null,
          calories: 89,
          protein: 1.1,
          carbohydrates: 23,
          fat: 0.3,
        },
        {
          code: 'demo-chicken',
          name: 'Chicken breast',
          brand: 'Demo food',
          imageUrl: null,
          calories: 165,
          protein: 31,
          carbohydrates: 0,
          fat: 3.6,
        },
        {
          code: 'demo-rice',
          name: 'Rice',
          brand: 'Demo food',
          imageUrl: null,
          calories: 130,
          protein: 2.7,
          carbohydrates: 28,
          fat: 0.3,
        },
      ];

      const products = fallbackFoods
        .filter((food) =>
          food.name.toLowerCase().includes(searchText),
        )
        .slice(0, 5);

      return {
        source: 'Demo fallback food data',
        query,
        count: products.length,
        products,
      };
    }
  }
}