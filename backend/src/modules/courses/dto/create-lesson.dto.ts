import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';
import { ContentType } from '@prisma/client';

export class CreateLessonDto {
  @IsString({ message: 'عنوان الدرس يجب أن يكون نصاً' })
  @IsNotEmpty({ message: 'عنوان الدرس مطلوب' })
  title: string;

  @IsEnum(ContentType, { message: 'نوع المحتوى المحدد غير صحيح (مسموح: TEXT, VIDEO, DOCUMENT)' })
  contentType: ContentType;

  @IsString({ message: 'رابط الملف يجب أن يكون نصاً' })
  @IsOptional()
  fileUrl?: string;

  @IsInt({ message: 'مؤشر الترتيب يجب أن يكون رقماً صحيحاً' })
  @IsNotEmpty({ message: 'مؤشر الترتيب مطلوب' })
  orderIndex: number;
}
