import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  // ==============================================================================
  // 1. FETCH PROFILE DETAILS (WITH NESTED ARRAYS)
  // ==============================================================================
  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
        studentProfile: {
          include: {
            grade: { select: { id: true, name: true } },
            class: { select: { id: true, name: true } },
          },
        },
        teacherProfile: true,
        parentProfile: {
          include: {
            studentLinks: {
              include: {
                student: {
                  select: {
                    id: true,
                    fullNameAr: true,
                    grade: { select: { name: true } },
                    class: { select: { name: true } },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('حساب المستخدم المطلوب غير موجود');
    }

    return user;
  }

  // ==============================================================================
  // 2. PARENT-STUDENT SECURE RELATIONAL LINKING
  // ==============================================================================
  async linkParentToStudent(parentUserId: string, studentEmail: string, relationshipType: string) {
    // Check Parent Profile existence
    const parentProfile = await this.prisma.parentProfile.findUnique({
      where: { userId: parentUserId },
    });
    if (!parentProfile) {
      throw new BadRequestException('حساب ولي الأمر غير موجود أو غير مكتمل الإعداد');
    }

    // Check Student User & Profile existence
    const studentUser = await this.prisma.user.findUnique({
      where: { email: studentEmail },
      include: { studentProfile: true },
    });

    if (!studentUser || studentUser.role !== 'STUDENT' || !studentUser.studentProfile) {
      throw new NotFoundException('بريد الطالب الممرر غير صحيح أو لا ينتمي لحساب طالب مسجل');
    }

    const studentProfileId = studentUser.studentProfile.id;

    // Check if the link already exists in DB
    const existingLink = await this.prisma.parentStudentLink.findUnique({
      where: {
        parentId_studentId: {
          parentId: parentProfile.id,
          studentId: studentProfileId,
        },
      },
    });

    if (existingLink) {
      throw new BadRequestException('لقد قمت بربط هذا الطالب بحسابك مسبقاً بالفعل');
    }

    // Create relation link
    return this.prisma.parentStudentLink.create({
      data: {
        parentId: parentProfile.id,
        studentId: studentProfileId,
        relationshipType,
      },
      include: {
        student: {
          select: {
            fullNameAr: true,
            grade: { select: { name: true } },
          },
        },
      },
    });
  }
}
