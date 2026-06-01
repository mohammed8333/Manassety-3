import { Injectable } from '@nestjs/common';

@Injectable()
export class AcademicService {
  async getStages() {
    return [
      { id: '1', name: 'المرحلة الابتدائية', grades: ['الصف الأول', 'الصف الثاني', 'الصف الثالث', 'الصف الرابع', 'الصف الخامس', 'الصف السادس'] },
      { id: '2', name: 'المرحلة الإعدادية', grades: ['الصف الأول الإعدادي', 'الصف الثاني الإعدادي', 'الصف الثالث الإعدادي'] },
      { id: '3', name: 'المرحلة الثانوية', grades: ['الصف الأول الثانوي', 'الصف الثاني الثانوي', 'الصف الثالث الثانوي'] },
    ];
  }

  async getSubjects(gradeId: string) {
    return [
      { id: 'sub-1', name: 'اللغة العربية', gradeId },
      { id: 'sub-2', name: 'الرياضيات', gradeId },
      { id: 'sub-3', name: 'اللغة الإنجليزية', gradeId },
    ];
  }
}
