import 'package:equatable/equatable.dart';

abstract class CoursesEvent extends Equatable {
  const CoursesEvent();

  @override
  List<Object?> get props => [];
}

class FetchCoursesRequested extends CoursesEvent {
  final String subjectId;

  const FetchCoursesRequested({required this.subjectId});

  @override
  List<Object?> get props => [subjectId];
}

class FetchCourseDetailsRequested extends CoursesEvent {
  final String courseId;

  const FetchCourseDetailsRequested({required this.courseId});

  @override
  List<Object?> get props => [courseId];
}

class CreateCourseRequested extends CoursesEvent {
  final String title;
  final String description;
  final String subjectId;

  const CreateCourseRequested({
    required this.title,
    required this.description,
    required this.subjectId,
  });

  @override
  List<Object?> get props => [title, description, subjectId];
}
