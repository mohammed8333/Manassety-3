import 'package:equatable/equatable.dart';
import '../../../data/models/academic_models.dart';

abstract class AcademicState extends Equatable {
  const AcademicState();

  @override
  List<Object?> get props => [];
}

class AcademicInitial extends AcademicState {}

class AcademicLoading extends AcademicState {}

class StagesLoaded extends AcademicState {
  final List<StageModel> stages;

  const StagesLoaded({required this.stages});

  @override
  List<Object?> get props => [stages];
}

class SubjectsLoaded extends AcademicState {
  final List<SubjectModel> subjects;

  const SubjectsLoaded({required this.subjects});

  @override
  List<Object?> get props => [subjects];
}

class AcademicError extends AcademicState {
  final String errorMessage;

  const AcademicError({required this.errorMessage});

  @override
  List<Object?> get props => [errorMessage];
}
