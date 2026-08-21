import { IsDateString, IsString } from 'class-validator';

export class CreateAppointmentDto {
  @IsString()
  doctorName!: string;

  @IsString()
  clinicName!: string;

  @IsDateString()
  appointmentDate!: string;

  @IsString()
  reason!: string;
}