import {
  BadRequestException,
  Controller,
  Get,
  Query,
} from '@nestjs/common';
import { ClinicService } from './clinic.service';

@Controller('integrations/clinics')
export class ClinicController {
  constructor(private readonly clinicService: ClinicService) {}

  @Get('search')
  searchClinics(@Query('query') query?: string) {
    if (!query || !query.trim()) {
      throw new BadRequestException(
        'Please provide a clinic search query',
      );
    }

    return this.clinicService.searchClinics(query.trim());
  }
}