class LessonModel {
  final String id;
  final String title;
  final String contentType; // TEXT | VIDEO | DOCUMENT
  final String? fileUrl;
  final String courseId;
  final int orderIndex;

  LessonModel({
    required this.id,
    required this.title,
    required this.contentType,
    this.fileUrl,
    required this.courseId,
    required this.orderIndex,
  });

  factory LessonModel.fromJson(Map<String, dynamic> json) {
    return LessonModel(
      id: json['id'] as String,
      title: json['title'] as String,
      contentType: json['contentType'] as String,
      fileUrl: json['fileUrl'] as String?,
      courseId: json['courseId'] as String,
      orderIndex: json['orderIndex'] as int,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'contentType': contentType,
      'fileUrl': fileUrl,
      'courseId': courseId,
      'orderIndex': orderIndex,
    };
  }
}

class CourseModel {
  final String id;
  final String title;
  final String? description;
  final String subjectId;
  final String teacherId;
  final List<LessonModel> lessons;
  final String? teacherNameAr;

  CourseModel({
    required this.id,
    required this.title,
    this.description,
    required this.subjectId,
    required this.teacherId,
    required this.lessons,
    this.teacherNameAr,
  });

  factory CourseModel.fromJson(Map<String, dynamic> json) {
    final lessonsJson = json['lessons'] as List?;
    final lessonsList = lessonsJson != null
        ? lessonsJson.map((e) => LessonModel.fromJson(e as Map<String, dynamic>)).toList()
        : <LessonModel>[];

    final teacherJson = json['teacher'] as Map<String, dynamic>?;
    final teacherName = teacherJson != null ? teacherJson['fullNameAr'] as String? : null;

    return CourseModel(
      id: json['id'] as String,
      title: json['title'] as String,
      description: json['description'] as String?,
      subjectId: json['subjectId'] as String,
      teacherId: json['teacherId'] as String,
      lessons: lessonsList,
      teacherNameAr: teacherName,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'description': description,
      'subjectId': subjectId,
      'teacherId': teacherId,
      'lessons': lessons.map((e) => e.toJson()).toList(),
    };
  }
}
