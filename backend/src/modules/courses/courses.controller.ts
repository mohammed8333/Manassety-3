import { Controller, Post, Get, Body, Param, Req, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('courses')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  // ==============================================================================
  // 1. CREATE A NEW COURSE (TEACHERS / ADMINS ONLY)
  // ==============================================================================
  @Post()
  @Roles(Role.TEACHER, Role.ADMIN)
  async createCourse(@Body() dto: CreateCourseDto, @Req() req: any) {
    return this.coursesService.createCourse(dto, req.user.id);
  }

  // ==============================================================================
  // 2. GET COURSES UNDER A SUBJECT ID
  // ==============================================================================
  @Get('subject/:subjectId')
  async getCoursesBySubject(
    @Param('subjectId', new ParseUUIDPipe({ version: '4', exceptionFactory: () => new Error('معرف المادة الممرر غير صحيح') })) subjectId: string,
  ) {
    return this.coursesService.getCoursesBySubject(subjectId);
  }

  // ==============================================================================
  // 3. GET COURSE DETAILS WITH ORDERED LESSONS
  // ==============================================================================
  @Get(':id')
  async getCourseDetails(
    @Param('id', new ParseUUIDPipe({ version: '4', exceptionFactory: () => new Error('معرف الدورة الممرر غير صحيح') })) id: string,
  ) {
    return this.coursesService.getCourseDetails(id);
  }

  // ==============================================================================
  // 4. ADD A LESSON TO A COURSE (TEACHERS / ADMINS ONLY)
  // ==============================================================================
  @Post(':id/lessons')
  @Roles(Role.TEACHER, Role.ADMIN)
  async addLessonToCourse(
    @Param('id', new ParseUUIDPipe({ version: '4', exceptionFactory: () => new Error('معرف الدورة الممرر غير صحيح') })) id: string,
    @Body() dto: CreateLessonDto,
  ) {
    return this.coursesService.addLessonToCourse(id, dto);
  }
}
