import '../../data/models/academic_models.dart';

abstract class AcademicRepository {
  Future<List<StageModel>> getStages();
  Future<List<SubjectModel>> getSubjects({required String gradeId});
  Future<List<ClassModel>> getClasses({required String gradeId});
}
