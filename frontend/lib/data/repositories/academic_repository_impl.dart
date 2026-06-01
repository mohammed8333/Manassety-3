import 'package:dio/dio.dart';
import '../../domain/repositories/academic_repository.dart';
import '../../core/network/api_client.dart';
import '../models/academic_models.dart';

class AcademicRepositoryImpl implements AcademicRepository {
  final ApiClient apiClient;

  AcademicRepositoryImpl({required this.apiClient});

  @override
  Future<List<StageModel>> getStages() async {
    try {
      final response = await apiClient.client.get('/academic/stages');
      if (response.statusCode == 200) {
        final list = response.data as List;
        return list.map((e) => StageModel.fromJson(e as Map<String, dynamic>)).toList();
      } else {
        throw Exception('فشل جلب بيانات المراحل التعليمية');
      }
    } on DioException catch (e) {
      throw Exception(e.response?.data?['message'] ?? 'فشل الاتصال بالخادم لجلب المراحل');
    }
  }

  @override
  Future<List<SubjectModel>> getSubjects({required String gradeId}) async {
    try {
      final response = await apiClient.client.get('/academic/subjects/$gradeId');
      if (response.statusCode == 200) {
        final list = response.data as List;
        return list.map((e) => SubjectModel.fromJson(e as Map<String, dynamic>)).toList();
      } else {
        throw Exception('فشل جلب المواد الدراسية');
      }
    } on DioException catch (e) {
      throw Exception(e.response?.data?['message'] ?? 'فشل الاتصال بالخادم لجلب المواد');
    }
  }

  @override
  Future<List<ClassModel>> getClasses({required String gradeId}) async {
    try {
      final response = await apiClient.client.get('/academic/classes/$gradeId');
      if (response.statusCode == 200) {
        final list = response.data as List;
        return list.map((e) => ClassModel.fromJson(e as Map<String, dynamic>)).toList();
      } else {
        throw Exception('فشل جلب الفصول الدراسية');
      }
    } on DioException catch (e) {
      throw Exception(e.response?.data?['message'] ?? 'فشل الاتصال بالخادم لجلب الفصول');
    }
  }
}
