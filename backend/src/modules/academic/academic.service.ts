import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class AcademicService {
  constructor(private readonly prisma: PrismaService) {}

  // ==============================================================================
  // 1. GET ALL STAGES WITH NESTED GRADES
  // ==============================================================================
  async getStages() {
    return this.prisma.academicStage.findMany({
      include: {
        grades: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        name: 'desc', // Primary sorted order
      },
    });
  }

  // ==============================================================================
  // 2. GET SUBJECTS ASSIGNED TO A SPECIFIC GRADE
  // ==============================================================================
  async getSubjects(gradeId: string) {
    const grade = await this.prisma.grade.findUnique({
      where: { id: gradeId },
    });
    if (!grade) {
      throw new NotFoundException('الصف الدراسي المحدد غير موجود');
    }

    return this.prisma.subject.findMany({
      where: { gradeId },
      orderBy: { name: 'asc' },
    });
  }

  // ==============================================================================
  // 3. GET CLASSES ASSIGNED TO A SPECIFIC GRADE
  // ==============================================================================
  async getClasses(gradeId: string) {
    const grade = await this.prisma.grade.findUnique({
      where: { id: gradeId },
    });
    if (!grade) {
      throw new NotFoundException('الصف الدراسي المحدد غير موجود');
    }

    return this.prisma.class.findMany({
      where: { gradeId },
      orderBy: { name: 'asc' },
    });
  }
}
