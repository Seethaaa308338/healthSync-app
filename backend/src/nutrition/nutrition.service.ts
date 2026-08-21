import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateNutritionDto } from './nutrition.dto';
import {
  NutritionLog,
  NutritionLogDocument,
} from './nutrition.schema';

@Injectable()
export class NutritionService {
  constructor(
    @InjectModel(NutritionLog.name)
    private readonly nutritionModel: Model<NutritionLogDocument>,
  ) {}

  async create(userId: string, dto: CreateNutritionDto) {
    return this.nutritionModel.create({
      userId,
      foodName: dto.foodName,
      calories: dto.calories,
      protein: dto.protein ?? 0,
      carbohydrates: dto.carbohydrates ?? 0,
      mealType: dto.mealType ?? 'other',
    });
  }

  async findByUser(userId: string) {
    return this.nutritionModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .exec();
  }

  async getSummary(userId: string) {
    const entries = await this.findByUser(userId);

    const totalCalories = entries.reduce(
      (total, entry) => total + entry.calories,
      0,
    );

    const totalProtein = entries.reduce(
      (total, entry) => total + entry.protein,
      0,
    );

    return {
      totalCalories,
      totalProtein,
      numberOfMeals: entries.length,
      entries,
    };
  }
}