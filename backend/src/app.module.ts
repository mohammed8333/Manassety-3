import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { AcademicModule } from './modules/academic/academic.module';

@Module({
  imports: [
    // Global Config Module loading env variables
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../.env'],
    }),
    // Domain Modular Vertical Slices
    AuthModule,
    UsersModule,
    AcademicModule,
  ],
})
export class AppModule {}
