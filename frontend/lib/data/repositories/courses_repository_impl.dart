import 'package:dio/dio.dart';
import '../../domain/repositories/courses_repository.dart';
import '../../core/network/api_client.dart';
import '../models/lms_models.dart';

class CoursesRepositoryImpl implements CoursesRepository {
  final ApiClient apiClient;

  CoursesRepositoryImpl({required this.apiClient});

  @override
  Future<List<CourseModel>> getCoursesBySubject({required String subjectId}) async {
    try {
      final response = await apiClient.client.get('/courses/subject/$subjectId');
      if (response.statusCode == 200) {
        final list = response.data as List;
        return list.map((e) => CourseModel.fromJson(e as Map<String, dynamic>)).toList();
      } else {
        throw Exception('فشل جلب الدورات التعليمية للمادة');
      }
    } on DioException catch (e) {
      throw Exception(e.response?.data?['message'] ?? 'فشل الاتصال بالخادم لجلب الدورات');
    }
  }

  @override
  Future<CourseModel> getCourseDetails({required String courseId}) async {
    try {
      final response = await apiClient.client.get('/courses/$courseId');
      if (response.statusCode == 200) {
        return CourseModel.fromJson(response.data as Map<String, dynamic>);
      } else {
        throw Exception('فشل جلب تفاصيل الدورة التعليمية');
      }
    } on DioException catch (e) {
      throw Exception(e.response?.data?['message'] ?? 'فشل الاتصال بالخادم لجلب تفاصيل الدورة');
    }
  }

  @override
  Future<CourseModel> createCourse({
    required String title,
    required String description,
    required String subjectId,
  }) async {
    try {
      final response = await apiClient.client.post(
        '/courses',
        data: {
          'title': title,
          'description': description,
          'subjectId': subjectId,
        },
      );
      if (response.statusCode == 200 || response.statusCode == 201) {
        return CourseModel.fromJson(response.data as Map<String, dynamic>);
      } else {
        throw Exception('فشل إنشاء الدورة التعليمية');
      }
    } on DioException catch (e) {
      throw Exception(e.response?.data?['message'] ?? 'فشل إنشاء الدورة التعليمية');
    }
  }

  @override
  Future<LessonModel> addLesson({
    required String courseId,
    required String title,
    required String contentType,
    required String fileUrl,
    required int orderIndex,
  }) async {
    try {
      final response = await apiClient.client.post(
        '/courses/$courseId/lessons',
        data: {
          'title': title,
          'contentType': contentType,
          'fileUrl': fileUrl,
          'orderIndex': orderIndex,
        },
      );
      if (response.statusCode == 200 || response.statusCode == 201) {
        return LessonModel.fromJson(response.data as Map<String, dynamic>);
      } else {
        throw Exception('فشل إضافة الدرس الجديد');
      }
    } on DioException catch (e) {
      throw Exception(e.response?.data?['message'] ?? 'فشل إضافة الدرس الجديد');
    }
  }
}
