import 'package:flutter_bloc/flutter_bloc.dart';
import 'courses_event.dart';
import 'courses_state.dart';
import '../../../domain/repositories/courses_repository.dart';

class CoursesBloc extends Bloc<CoursesEvent, CoursesState> {
  final CoursesRepository repository;

  CoursesBloc({required this.repository}) : super(CoursesInitial()) {
    on<FetchCoursesRequested>(_onFetchCoursesRequested);
    on<FetchCourseDetailsRequested>(_onFetchCourseDetailsRequested);
    on<CreateCourseRequested>(_onCreateCourseRequested);
  }

  Future<void> _onFetchCoursesRequested(
    FetchCoursesRequested event,
    Emitter<CoursesState> emit,
  ) async {
    emit(CoursesLoading());
    try {
      final courses = await repository.getCoursesBySubject(subjectId: event.subjectId);
      emit(CoursesLoaded(courses: courses));
    } catch (e) {
      emit(CoursesError(errorMessage: e.toString().replaceAll('Exception: ', '')));
    }
  }

  Future<void> _onFetchCourseDetailsRequested(
    FetchCourseDetailsRequested event,
    Emitter<CoursesState> emit,
  ) async {
    emit(CoursesLoading());
    try {
      final course = await repository.getCourseDetails(courseId: event.courseId);
      emit(CourseDetailsLoaded(course: course));
    } catch (e) {
      emit(CoursesError(errorMessage: e.toString().replaceAll('Exception: ', '')));
    }
  }

  Future<void> _onCreateCourseRequested(
    CreateCourseRequested event,
    Emitter<CoursesState> emit,
  ) async {
    emit(CoursesLoading());
    try {
      final course = await repository.createCourse(
        title: event.title,
        description: event.description,
        subjectId: event.subjectId,
      );
      emit(CourseCreated(course: course));
    } catch (e) {
      emit(CoursesError(errorMessage: e.toString().replaceAll('Exception: ', '')));
    }
  }
}
