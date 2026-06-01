import 'package:flutter_bloc/flutter_bloc.dart';
import 'auth_event.dart';
import 'auth_state.dart';
import '../../../domain/usecases/login_usecase.dart';
import '../../../domain/repositories/auth_repository.dart';

class AuthBloc extends Bloc<AuthEvent, AuthState> {
  final LoginUseCase loginUseCase;
  final AuthRepository authRepository;

  AuthBloc({
    required this.loginUseCase,
    required this.authRepository,
  }) : super(AuthInitial()) {
    on<LoginRequested>(_onLoginRequested);
    on<LogoutRequested>(_onLogoutRequested);
    on<CheckStatusRequested>(_onCheckStatusRequested);
  }

  Future<void> _onLoginRequested(
    LoginRequested event,
    Emitter<AuthState> emit,
  ) async {
    emit(AuthLoading());
    try {
      // 1. Authenticate user credentials and fetch tokens
      final tokens = await loginUseCase.execute(
        email: event.email,
        password: event.password,
      );

      // 2. Fetch complete User profile summary using access tokens
      final user = await authRepository.getMe();

      emit(AuthAuthenticated(user: user, tokens: tokens));
    } catch (e) {
      emit(AuthError(errorMessage: e.toString().replaceAll('Exception: ', '')));
    }
  }

  Future<void> _onLogoutRequested(
    LogoutRequested event,
    Emitter<AuthState> emit,
  ) async {
    emit(AuthLoading());
    try {
      await authRepository.logout(refreshToken: event.refreshToken);
    } catch (_) {
      // Wipes local credentials regardless of network failure
    }
    emit(AuthUnauthenticated());
  }

  Future<void> _onCheckStatusRequested(
    CheckStatusRequested event,
    Emitter<AuthState> emit,
  ) async {
    // Simply check if user is already logged in on application boot
    emit(AuthLoading());
    try {
      final user = await authRepository.getMe();
      // Dummy tokens placeholder for state resumption
      emit(AuthAuthenticated(
        user: user,
        tokens: await authRepository.login(email: '', password: ''), // Dummy fallback
      ));
    } catch (_) {
      emit(AuthUnauthenticated());
    }
  }
}
