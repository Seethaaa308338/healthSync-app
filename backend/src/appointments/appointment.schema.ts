import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AppointmentDocument = HydratedDocument<Appointment>;

@Schema({ timestamps: true })
export class Appointment {
  @Prop({ required: true })
  userId!: string;

  @Prop({ required: true })
  doctorName!: string;

  @Prop({ required: true })
  clinicName!: string;

  @Prop({ required: true })
  appointmentDate!: Date;

  @Prop({ required: true })
  reason!: string;

  @Prop({ default: 'upcoming' })
  status!: string;
}

export const AppointmentSchema =
  SchemaFactory.createForClass(Appointment);