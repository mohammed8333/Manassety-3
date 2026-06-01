import '../../data/models/user_model.dart';
import '../../data/models/token_model.dart';

abstract class AuthRepository {
  Future<TokenModel> login({required String email, required String password});
  Future<void> logout({required String refreshToken});
  Future<UserModel> getMe();
}
