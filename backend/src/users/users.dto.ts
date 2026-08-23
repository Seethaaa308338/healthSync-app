import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  Matches,
  Max,
  Min,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, {
    message:
      'Password must contain uppercase, lowercase, and a number',
  })
  password!: string;

  @IsInt()
  @Min(13)
  @Max(120)
  age!: number;

  @IsString()
  @IsNotEmpty()
  gender!: string;

  @IsNumber()
  @Min(20)
  @Max(300)
  weight!: number;

  @IsNumber()
  @Min(100)
  @Max(250)
  height!: number;

  @IsString()
  @IsNotEmpty()
  healthGoal!: string;
}

export class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(1)
  password!: string;
}