import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RegisterDto, RoleDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  // ==============================================================================
  // 1. REGISTER USER WITH ROLE SPECIFIC PROFILES (TRANSACTIONAL)
  // ==============================================================================
  async registerUser(dto: RegisterDto) {
    // Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existingUser) {
      throw new BadRequestException('البريد الإلكتروني مسجل بالفعل');
    }

    // Check role specific constraints
    if (dto.role === RoleDto.PARENT && !dto.nationalId) {
      throw new BadRequestException('الرقم القومي مطلوب لإنشاء حساب ولي الأمر');
    }
    if (dto.role === RoleDto.STUDENT && (!dto.gradeId || !dto.classId || !dto.dob)) {
      throw new BadRequestException('تاريخ الميلاد والصف والفصل الدراسي مطلوبة للطالب');
    }
    if (dto.role === RoleDto.TEACHER && !dto.specialization) {
      throw new BadRequestException('التخصص الدراسي مطلوب للمعلم');
    }

    // Encrypt password (Bcrypt with 12 salt rounds)
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(dto.password, salt);

    // Database transactional write
    const newUser = await this.prisma.$transaction(async (tx) => {
      // 1. Create Base User
      const user = await tx.user.create({
        data: {
          email: dto.email,
          password: passwordHash,
          role: dto.role,
        },
      });

      // 2. Create corresponding Profile
      if (dto.role === RoleDto.STUDENT) {
        await tx.studentProfile.create({
          data: {
            userId: user.id,
            fullNameAr: dto.fullNameAr,
            phone: dto.phone,
            dob: new Date(dto.dob),
            gradeId: dto.gradeId,
            classId: dto.classId,
          },
        });
      } else if (dto.role === RoleDto.TEACHER) {
        await tx.teacherProfile.create({
          data: {
            userId: user.id,
            fullNameAr: dto.fullNameAr,
            phone: dto.phone,
            specialization: dto.specialization,
          },
        });
      } else if (dto.role === RoleDto.PARENT) {
        // Double check National ID uniqueness
        const existingParent = await tx.parentProfile.findUnique({
          where: { nationalId: dto.nationalId },
        });
        if (existingParent) {
          throw new BadRequestException('الرقم القومي المدخل مسجل لحساب آخر بالفعل');
        }

        await tx.parentProfile.create({
          data: {
            userId: user.id,
            fullNameAr: dto.fullNameAr,
            phone: dto.phone,
            nationalId: dto.nationalId,
          },
        });
      }

      return user;
    });

    // Create Audit Log
    await this.createAuditLog(newUser.id, 'USER_REGISTER', `Created user account with role: ${newUser.role}`);

    return {
      message: 'تم تسجيل الحساب بنجاح',
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role,
    };
  }

  // ==============================================================================
  // 2. LOGIN USER & GENERATE HASHED REFRESH TOKENS (MULTI-DEVICE)
  // ==============================================================================
  async loginUser(dto: LoginDto, ipAddress: string, deviceId: string) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) {
      await this.createAuditLog(dto.email, 'LOGIN_FAILED', `Login attempt failed: Email not found`, ipAddress);
      throw new UnauthorizedException('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }

    // Verify Password
    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) {
      await this.createAuditLog(user.id, 'LOGIN_FAILED', `Login attempt failed: Incorrect password`, ipAddress);
      throw new UnauthorizedException('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }

    // Generate Token Pairs
    const accessToken = await this.generateAccessToken(user.id, user.role);
    const refreshToken = await this.generateRefreshToken(user.id, user.role);

    // Hash the Refresh token (SHA-256) to save in DB securely
    const tokenHash = this.hashToken(refreshToken);
    const refreshExpiration = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 Days

    // Save in RefreshToken table (Tracks device sessions)
    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash,
        deviceId,
        ipAddress,
        expiresAt: refreshExpiration,
      },
    });

    // Create success Audit Log
    await this.createAuditLog(user.id, 'LOGIN_SUCCESS', `Logged in via device: ${deviceId || 'Unknown'}`, ipAddress);

    return {
      message: 'تم تسجيل الدخول بنجاح',
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  }

  // ==============================================================================
  // 3. REFRESH TOKENS ROTATION (RTR WITH REUSE PREVENTION)
  // ==============================================================================
  async rotateTokens(oldRefreshToken: string, ipAddress: string, deviceId: string) {
    let decoded: any;
    try {
      decoded = this.jwtService.verify(oldRefreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      });
    } catch (e) {
      throw new UnauthorizedException('رمز التحديث منتهي أو غير صالح');
    }

    const tokenHash = this.hashToken(oldRefreshToken);
    const savedToken = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
    });

    if (!savedToken) {
      throw new UnauthorizedException('رمز التحديث غير مسجل');
    }

    // Breach Detection: Reuse of a revoked refresh token
    if (savedToken.revoked) {
      // Revoke all tokens for this user immediately for security!
      await this.prisma.refreshToken.updateMany({
        where: { userId: decoded.sub },
        data: { revoked: true },
      });
      await this.createAuditLog(decoded.sub, 'SECURITY_BREACH', 'Revoked refresh token reuse detected! Revoked all sessions.', ipAddress);
      throw new UnauthorizedException('تحذير أمني: تم رصد محاولة استخدام رمز ملغي، تم إلغاء كافة الجلسات');
    }

    // Check expiration
    if (new Date() > savedToken.expiresAt) {
      throw new UnauthorizedException('رمز التحديث منتهي الصلاحية');
    }

    // Revoke the old token
    await this.prisma.refreshToken.update({
      where: { id: savedToken.id },
      data: { revoked: true },
    });

    // Create new token pairs
    const accessToken = await this.generateAccessToken(decoded.sub, decoded.role);
    const newRefreshToken = await this.generateRefreshToken(decoded.sub, decoded.role);

    // Save new hashed Refresh Token in DB
    const newHash = this.hashToken(newRefreshToken);
    const refreshExpiration = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await this.prisma.refreshToken.create({
      data: {
        userId: decoded.sub,
        tokenHash: newHash,
        deviceId,
        ipAddress,
        expiresAt: refreshExpiration,
      },
    });

    return {
      accessToken,
      refreshToken: newRefreshToken,
    };
  }

  // ==============================================================================
  // 4. LOGOUT & REVOKE SESSION
  // ==============================================================================
  async logout(refreshToken: string, userId: string) {
    const tokenHash = this.hashToken(refreshToken);
    await this.prisma.refreshToken.updateMany({
      where: { tokenHash, userId },
      data: { revoked: true },
    });
    await this.createAuditLog(userId, 'LOGOUT', 'Logged out successfully, session revoked');
    return { message: 'تم تسجيل الخروج وإلغاء الجلسة بنجاح' };
  }

  // ==============================================================================
  // 5. GET ME (LOAD LOGGED IN USER PROFILE SUMMARY)
  // ==============================================================================
  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
        studentProfile: true,
        teacherProfile: true,
        parentProfile: true,
      },
    });
    if (!user) {
      throw new UnauthorizedException('المستخدم غير موجود');
    }
    return user;
  }

  // ==============================================================================
  // 🛠️ HELPER METHODS (TOKEN GENERATION, CRYPTO & AUDIT LOGS)
  // ==============================================================================
  private async generateAccessToken(userId: string, role: string): Promise<string> {
    return this.jwtService.signAsync(
      { sub: userId, role },
      {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
        expiresIn: this.configService.get<string>('JWT_ACCESS_EXPIRATION') || '900s',
      },
    );
  }

  private async generateRefreshToken(userId: string, role: string): Promise<string> {
    return this.jwtService.signAsync(
      { sub: userId, role },
      {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRATION') || '604800s',
      },
    );
  }

  private hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  private async createAuditLog(userId: string, action: string, details: string, ipAddress?: string) {
    try {
      // Check if user ID is a valid UUID, otherwise it's a raw email (failed registration/login attempts)
      const isUuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(userId);

      if (isUuid) {
        await this.prisma.auditLog.create({
          data: {
            userId,
            action,
            details,
            ipAddress: ipAddress || '127.0.0.1',
          },
        });
      } else {
        // Log to terminal for unlinked audit identities
        console.warn(`[AuditLog Warn] Action: ${action} | Details: ${details} | Target User Identity: ${userId}`);
      }
    } catch (error) {
      console.error('Failed to write audit log:', error);
    }
  }
}
