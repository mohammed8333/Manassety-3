import 'package:equatable/equatable.dart';

abstract class AcademicEvent extends Equatable {
  const AcademicEvent();

  @override
  List<Object?> get props => [];
}

class FetchStagesRequested extends AcademicEvent {}

class FetchSubjectsRequested extends AcademicEvent {
  final String gradeId;

  const FetchSubjectsRequested({required this.gradeId});

  @override
  List<Object?> get props => [gradeId];
}
