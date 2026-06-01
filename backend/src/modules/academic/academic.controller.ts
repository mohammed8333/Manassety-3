import { Controller, Get, Param } from '@nestjs/common';
import { AcademicService } from './academic.service';

@Controller('academic')
export class AcademicController {
  constructor(private readonly academicService: AcademicService) {}

  @Get('stages')
  async getStages() {
    return this.academicService.getStages();
  }

  @Get('subjects/:gradeId')
  async getSubjects(@Param('gradeId') gradeId: string) {
    return this.academicService.getSubjects(gradeId);
  }
}
