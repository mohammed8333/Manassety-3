import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Matches, MinLength, IsUUID, IsDateString } from 'class-validator';

export enum RoleDto {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  PARENT = 'PARENT',
}

export class RegisterDto {
  @IsEmail({}, { message: 'البريد الإلكتروني المدخل غير صحيح' })
  @IsNotEmpty({ message: 'البريد الإلكتروني مطلوب' })
  email: string;

  @IsString({ message: 'كلمة المرور يجب أن تكون نصية' })
  @MinLength(8, { message: 'كلمة المرور يجب ألا تقل عن 8 رموز' })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    { message: 'كلمة المرور يجب أن تحتوي على الأقل على حرف كبير، حرف صغير، رقم، ورمز خاص واحد' }
  )
  password: string;

  @IsEnum(RoleDto, { message: 'دور المستخدم المحدد غير صحيح' })
  role: RoleDto;

  @IsString({ message: 'الاسم باللغة العربية يجب أن يكون نصاً' })
  @IsNotEmpty({ message: 'الاسم باللغة العربية مطلوب' })
  @Matches(/^[\u0600-\u06FF\s]+$/, { message: 'الاسم يجب أن يكون باللغة العربية فقط' })
  fullNameAr: string;

  @IsString({ message: 'رقم الهاتف يجب أن يكون نصاً' })
  @IsNotEmpty({ message: 'رقم الهاتف مطلوب' })
  @Matches(/^01[0125][0-9]{8}$/, { message: 'رقم الهاتف المصري غير صحيح (يجب أن يبدأ بـ 010, 011, 012, 015 ومكون من 11 رقماً)' })
  phone: string;

  // --- Parent specific validation ---
  @IsOptional()
  @Matches(/^[0-9]{14}$/, { message: 'الرقم القومي المصري يجب أن يتكون من 14 رقماً' })
  nationalId?: string;

  // --- Student specific validations ---
  @IsOptional()
  @IsDateString({}, { message: 'تاريخ الميلاد المدخل غير صحيح' })
  dob?: string;

  @IsOptional()
  @IsUUID('4', { message: 'رمز الصف الدراسي الممرر غير صحيح' })
  gradeId?: string;

  @IsOptional()
  @IsUUID('4', { message: 'رمز الفصل الدراسي الممرر غير صحيح' })
  classId?: string;

  // --- Teacher specific validation ---
  @IsOptional()
  @IsString({ message: 'التخصص مطلوب للمعلمين' })
  specialization?: string;
}
