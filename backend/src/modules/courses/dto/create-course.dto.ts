import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateCourseDto {
  @IsString({ message: 'عنوان الدورة يجب أن يكون نصاً' })
  @IsNotEmpty({ message: 'عنوان الدورة مطلوب' })
  title: string;

  @IsString({ message: 'الوصف يجب أن يكون نصاً' })
  @IsOptional()
  description?: string;

  @IsUUID('4', { message: 'رمز المادة الدراسية الممرر غير صحيح' })
  @IsNotEmpty({ message: 'رمز المادة الدراسية مطلوب' })
  subjectId: string;
}
