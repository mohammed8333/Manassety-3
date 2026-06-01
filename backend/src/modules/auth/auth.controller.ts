import { Controller, Post, Get, Body, Req, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { Request } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // ==============================================================================
  // 1. REGISTER USER
  // ==============================================================================
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() dto: RegisterDto) {
    return this.authService.registerUser(dto);
  }

  // ==============================================================================
  // 2. LOGIN USER & GENERATE SESSION
  // ==============================================================================
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginDto, @Req() req: Request) {
    // Extract Client details for session tracking
    const ipAddress = req.ip || req.headers['x-forwarded-for'] as string || '127.0.0.1';
    const deviceId = req.headers['x-device-id'] as string || req.headers['user-agent'] || 'Unknown Device';

    return this.authService.loginUser(dto, ipAddress, deviceId);
  }

  // ==============================================================================
  // 3. ROTATE REFRESH TOKENS (RTR)
  // ==============================================================================
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(@Body() body: { refreshToken: string }, @Req() req: Request) {
    const ipAddress = req.ip || req.headers['x-forwarded-for'] as string || '127.0.0.1';
    const deviceId = req.headers['x-device-id'] as string || req.headers['user-agent'] || 'Unknown Device';

    return this.authService.rotateTokens(body.refreshToken, ipAddress, deviceId);
  }

  // ==============================================================================
  // 4. LOGOUT & REVOKE SESSION
  // ==============================================================================
  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async logout(@Body() body: { refreshToken: string }, @Req() req: any) {
    // req.user contains decrypted payload attached by JwtStrategy { id, role }
    return this.authService.logout(body.refreshToken, req.user.id);
  }

  // ==============================================================================
  // 5. GET ME (LOAD LOGGED IN PROFILE)
  // ==============================================================================
  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getMe(@Req() req: any) {
    return this.authService.getMe(req.user.id);
  }
}
