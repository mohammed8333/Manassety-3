import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  async getProfile(userId: string) {
    return {
      id: userId,
      email: 'user@example.com',
      role: 'STUDENT',
      name: 'محمد علي',
    };
  }

  async getAllUsers() {
    return [
      { id: '1', name: 'أحمد محمود', role: 'TEACHER' },
      { id: '2', name: 'سارة يوسف', role: 'STUDENT' },
    ];
  }
}
