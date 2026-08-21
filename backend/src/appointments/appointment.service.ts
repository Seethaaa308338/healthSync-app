import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateAppointmentDto } from './appointment.dto';
import {
  Appointment,
  AppointmentDocument,
} from './appointment.schema';

@Injectable()
export class AppointmentService {
  constructor(
    @InjectModel(Appointment.name)
    private readonly appointmentModel: Model<AppointmentDocument>,
  ) {}

  async create(userId: string, dto: CreateAppointmentDto) {
    return this.appointmentModel.create({
      userId,
      doctorName: dto.doctorName,
      clinicName: dto.clinicName,
      appointmentDate: dto.appointmentDate,
      reason: dto.reason,
    });
  }

  async findByUser(userId: string) {
    return this.appointmentModel
      .find({ userId })
      .sort({ appointmentDate: 1 })
      .exec();
  }
}