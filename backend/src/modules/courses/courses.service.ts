import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { CreateLessonDto } from './dto/create-lesson.dto';

@Injectable()
export class CoursesService {
  constructor(private readonly prisma: PrismaService) {}

  // ==============================================================================
  // 1. CREATE A NEW LMS COURSE (TEACHER ACTION)
  // ==============================================================================
  async createCourse(dto: CreateCourseDto, teacherUserId: string) {
    // Check Teacher Profile existence
    const teacherProfile = await this.prisma.teacherProfile.findUnique({
      where: { userId: teacherUserId },
    });
    if (!teacherProfile) {
      throw new BadRequestException('حساب المعلم غير متوفر أو لم يكتمل إعداده بعد');
    }

    // Verify Subject existence
    const subject = await this.prisma.subject.findUnique({
      where: { id: dto.subjectId },
    });
    if (!subject) {
      throw new NotFoundException('المادة الدراسية المحددة لتأسيس الدورة غير موجودة');
    }

    return this.prisma.course.create({
      data: {
        title: dto.title,
        description: dto.description,
        subjectId: dto.subjectId,
        teacherId: teacherProfile.id,
      },
    });
  }

  // ==============================================================================
  // 2. GET ALL COURSES BELONGING TO A SUBJECT
  // ==============================================================================
  async getCoursesBySubject(subjectId: string) {
    return this.prisma.course.findMany({
      where: { subjectId },
      include: {
        teacher: {
          select: {
            fullNameAr: true,
            specialization: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // ==============================================================================
  // 3. GET DETAILED COURSE (WITH NESTED ORDERED LESSONS)
  // ==============================================================================
  async getCourseDetails(courseId: string) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      include: {
        teacher: {
          select: {
            fullNameAr: true,
          },
        },
        lessons: {
          orderBy: {
            orderIndex: 'asc', // Ascending sort order index
          },
        },
      },
    });

    if (!course) {
      throw new NotFoundException('الدورة التعليمية المطلوبة غير متوفرة');
    }

    return course;
  }

  // ==============================================================================
  // 4. ADD LESSON TO A COURSE (TEACHER ACTION)
  // ==============================================================================
  async addLessonToCourse(courseId: string, dto: CreateLessonDto) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
    });
    if (!course) {
      throw new NotFoundException('الدورة التعليمية المحددة لإضافة الدرس غير موجودة');
    }

    return this.prisma.lesson.create({
      data: {
        title: dto.title,
        contentType: dto.contentType,
        fileUrl: dto.fileUrl,
        courseId,
        orderIndex: dto.orderIndex,
      },
    });
  }
}
