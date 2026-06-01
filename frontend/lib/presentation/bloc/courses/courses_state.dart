import 'package:equatable/equatable.dart';
import '../../../data/models/lms_models.dart';

abstract class CoursesState extends Equatable {
  const CoursesState();

  @override
  List<Object?> get props => [];
}

class CoursesInitial extends CoursesState {}

class CoursesLoading extends CoursesState {}

class CoursesLoaded extends CoursesState {
  final List<CourseModel> courses;

  const CoursesLoaded({required this.courses});

  @override
  List<Object?> get props => [courses];
}

class CourseDetailsLoaded extends CoursesState {
  final CourseModel course;

  const CourseDetailsLoaded({required this.course});

  @override
  List<Object?> get props => [course];
}

class CourseCreated extends CoursesState {
  final CourseModel course;

  const CourseCreated({required this.course});

  @override
  List<Object?> get props => [course];
}

class CoursesError extends CoursesState {
  final String errorMessage;

  const CoursesError({required this.errorMessage});

  @override
  List<Object?> get props => [errorMessage];
}
