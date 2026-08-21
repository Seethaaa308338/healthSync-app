import {
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';
import { CreateAppointmentDto } from './appointment.dto';
import { AppointmentService } from './appointment.service';

@Controller('appointments')
export class AppointmentController {
  constructor(
    private readonly appointmentService: AppointmentService,
  ) {}

  @Post(':userId')
  create(
    @Param('userId') userId: string,
    @Body() dto: CreateAppointmentDto,
  ) {
    return this.appointmentService.create(userId, dto);
  }

  @Get(':userId')
  findByUser(@Param('userId') userId: string) {
    return this.appointmentService.findByUser(userId);
  }
}