import 'package:dio/dio.dart';
import '../../domain/repositories/auth_repository.dart';
import '../../core/network/api_client.dart';
import '../models/user_model.dart';
import '../models/token_model.dart';

class AuthRepositoryImpl implements AuthRepository {
  final ApiClient apiClient;

  AuthRepositoryImpl({required this.apiClient});

  @override
  Future<TokenModel> login({required String email, required String password}) async {
    try {
      final response = await apiClient.client.post(
        '/auth/login',
        data: {
          'email': email,
          'password': password,
        },
      );
      if (response.statusCode == 200 || response.statusCode == 201) {
        final data = response.data as Map<String, dynamic>;
        final tokenModel = TokenModel.fromJson(data);
        
        // Persist token in HTTP headers automatically
        apiClient.updateAuthHeader(tokenModel.accessToken);
        return tokenModel;
      } else {
        throw Exception('فشل تسجيل الدخول: عطل غير متوقع');
      }
    } on DioException catch (e) {
      final errorData = e.response?.data;
      if (errorData != null && errorData['message'] != null) {
        final msg = errorData['message'];
        if (msg is List) {
          throw Exception(msg.join('\n'));
        }
        throw Exception(msg.toString());
      }
      throw Exception('فشل الاتصال بالخادم، يرجى التحقق من الشبكة');
    }
  }

  @override
  Future<void> logout({required String refreshToken}) async {
    try {
      await apiClient.client.post(
        '/auth/logout',
        data: {'refreshToken': refreshToken},
      );
    } finally {
      // Always wipe credentials on client local state
      apiClient.clearAuthHeader();
    }
  }

  @override
  Future<UserModel> getMe() async {
    try {
      final response = await apiClient.client.get('/auth/me');
      if (response.statusCode == 200) {
        return UserModel.fromJson(response.data as Map<String, dynamic>);
      } else {
        throw Exception('فشل جلب بيانات الحساب');
      }
    } on DioException catch (e) {
      throw Exception(e.response?.data?['message'] ?? 'فشل جلب بيانات المستخدم');
    }
  }
}
