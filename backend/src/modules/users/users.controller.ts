import { Controller, Get, Post, Body, Param, UseGuards, Req, ParseUUIDPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard) // Bind Authentication and Authorization Guards globally to users routes
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ==============================================================================
  // 1. GET USER PROFILE
  // ==============================================================================
  @Get('profile/:id')
  async getProfile(@Param('id', new ParseUUIDPipe({ version: '4', exceptionFactory: () => new Error('معرف الحساب الممرر غير صحيح') })) id: string) {
    return this.usersService.getProfile(id);
  }

  // ==============================================================================
  // 2. LINK PARENT TO STUDENT (PARENT SECURE ACTION)
  // ==============================================================================
  @Post('link-parent-student')
  @Roles(Role.PARENT) // Restrict to Parent role only
  async linkParentToStudent(
    @Body() body: { studentEmail: string; relationshipType: string },
    @Req() req: any,
  ) {
    // req.user contains decypted payload mapping { id: userId, role: Role }
    return this.usersService.linkParentToStudent(
      req.user.id,
      body.studentEmail,
      body.relationshipType,
    );
  }
}
