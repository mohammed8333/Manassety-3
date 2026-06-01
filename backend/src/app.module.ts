import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './database/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { AcademicModule } from './modules/academic/academic.module';
import { CoursesModule } from './modules/courses/courses.module';

@Module({
  imports: [
    // Global Config Module loading env variables
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../.env'],
    }),
    PrismaModule,
    // Domain Modular Vertical Slices
    AuthModule,
    UsersModule,
    AcademicModule,
    CoursesModule,
  ],
})
export class AppModule {}
