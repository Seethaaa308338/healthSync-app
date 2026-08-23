import { Controller, Get } from '@nestjs/common';
import { FitnessService } from './fitness.service';

@Controller('integrations/fitness')
export class FitnessController {
  constructor(
    private readonly fitnessService: FitnessService,
  ) {}

  @Get()
  getFitnessData() {
    return this.fitnessService.getFitnessData();
  }
}