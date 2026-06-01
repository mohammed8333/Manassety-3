import 'package:equatable/equatable.dart';
import '../../../data/models/user_model.dart';
import '../../../data/models/token_model.dart';

abstract class AuthState extends Equatable {
  const AuthState();

  @override
  List<Object?> get props => [];
}

class AuthInitial extends AuthState {}

class AuthLoading extends AuthState {}

class AuthAuthenticated extends AuthState {
  final UserModel user;
  final TokenModel tokens;

  const AuthAuthenticated({required this.user, required this.tokens});

  @override
  List<Object?> get props => [user, tokens];
}

class AuthUnauthenticated extends AuthState {}

class AuthError extends AuthState {
  final String errorMessage;

  const AuthError({required this.errorMessage});

  @override
  List<Object?> get props => [errorMessage];
}
