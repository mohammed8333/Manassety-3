import '../../data/models/lms_models.dart';

abstract class CoursesRepository {
  Future<List<CourseModel>> getCoursesBySubject({required String subjectId});
  Future<CourseModel> getCourseDetails({required String courseId});
  Future<CourseModel> createCourse({
    required String title,
    required String description,
    required String subjectId,
  });
  Future<LessonModel> addLesson({
    required String courseId,
    required String title,
    required String contentType,
    required String fileUrl,
    required int orderIndex,
  });
}
