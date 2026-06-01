import { Controller, Get, Param, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { AcademicService } from './academic.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('academic')
@UseGuards(JwtAuthGuard) // Require valid JWT to fetch curriculum resources
export class AcademicController {
  constructor(private readonly academicService: AcademicService) {}

  // ==============================================================================
  // 1. GET ALL ACADEMIC STAGES
  // ==============================================================================
  @Get('stages')
  async getStages() {
    return this.academicService.getStages();
  }

  // ==============================================================================
  // 2. GET SUBJECTS BY GRADE ID
  // ==============================================================================
  @Get('subjects/:gradeId')
  async getSubjects(@Param('gradeId', new ParseUUIDPipe({ version: '4', exceptionFactory: () => new Error('معرف الصف الدراسي الممرر غير صحيح') })) gradeId: string) {
    return this.academicService.getSubjects(gradeId);
  }

  // ==============================================================================
  // 3. GET CLASSES BY GRADE ID
  // ==============================================================================
  @Get('classes/:gradeId')
  async getClasses(@Param('gradeId', new ParseUUIDPipe({ version: '4', exceptionFactory: () => new Error('معرف الصف الدراسي الممرر غير صحيح') })) gradeId: string) {
    return this.academicService.getClasses(gradeId);
  }
}
