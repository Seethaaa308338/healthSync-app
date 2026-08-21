import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateNutritionDto {
  @IsString()
  foodName!: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  calories!: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  protein?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  carbohydrates?: number;

  @IsOptional()
  @IsString()
  mealType?: string;
}