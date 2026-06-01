class GradeModel {
  final String id;
  final String name;

  GradeModel({required this.id, required this.name});

  factory GradeModel.fromJson(Map<String, dynamic> json) {
    return GradeModel(
      id: json['id'] as String,
      name: json['name'] as String,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
    };
  }
}

class StageModel {
  final String id;
  final String name;
  final List<GradeModel> grades;

  StageModel({
    required this.id,
    required this.name,
    required this.grades,
  });

  factory StageModel.fromJson(Map<String, dynamic> json) {
    final gradesJson = json['grades'] as List?;
    final gradesList = gradesJson != null
        ? gradesJson.map((e) => GradeModel.fromJson(e as Map<String, dynamic>)).toList()
        : <GradeModel>[];

    return StageModel(
      id: json['id'] as String,
      name: json['name'] as String,
      grades: gradesList,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'grades': grades.map((e) => e.toJson()).toList(),
    };
  }
}

class SubjectModel {
  final String id;
  final String name;
  final String gradeId;

  SubjectModel({
    required this.id,
    required this.name,
    required this.gradeId,
  });

  factory SubjectModel.fromJson(Map<String, dynamic> json) {
    return SubjectModel(
      id: json['id'] as String,
      name: json['name'] as String,
      gradeId: json['gradeId'] as String,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'gradeId': gradeId,
    };
  }
}

class ClassModel {
  final String id;
  final String name;
  final String gradeId;

  ClassModel({
    required this.id,
    required this.name,
    required this.gradeId,
  });

  factory ClassModel.fromJson(Map<String, dynamic> json) {
    return ClassModel(
      id: json['id'] as String,
      name: json['name'] as String,
      gradeId: json['gradeId'] as String,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'gradeId': gradeId,
    };
  }
}
