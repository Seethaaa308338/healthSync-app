import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type NutritionLogDocument = HydratedDocument<NutritionLog>;

@Schema({ timestamps: true })
export class NutritionLog {
  @Prop({ required: true })
  userId!: string;

  @Prop({ required: true })
  foodName!: string;

  @Prop({ required: true })
  calories!: number;

  @Prop({ default: 0 })
  protein!: number;

  @Prop({ default: 0 })
  carbohydrates!: number;

  @Prop({ default: 'other' })
  mealType!: string;
}

export const NutritionLogSchema =
  SchemaFactory.createForClass(NutritionLog);