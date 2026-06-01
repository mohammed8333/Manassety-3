import 'package:flutter/material';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:google_fonts/google_fonts.dart';
import 'core/network/api_client.dart';
import 'data/repositories/academic_repository_impl.dart';
import 'data/repositories/courses_repository_impl.dart';
import 'presentation/bloc/academic/academic_bloc.dart';
import 'presentation/bloc/academic/academic_event.dart';
import 'presentation/bloc/academic/academic_state.dart';
import 'presentation/bloc/courses/courses_bloc.dart';

void main() {
  runApp(const ManassetyApp());
}

class ManassetyApp extends StatelessWidget {
  const ManassetyApp({super.key});

  @override
  Widget build(BuildContext context) {
    // 1. Initialize Network Client & Repositories locally
    final apiClient = ApiClient(baseUrl: 'http://localhost:3000/api/v1');
    final academicRepository = AcademicRepositoryImpl(apiClient: apiClient);
    final coursesRepository = CoursesRepositoryImpl(apiClient: apiClient);

    return MultiBlocProvider(
      providers: [
        BlocProvider<AcademicBloc>(
          create: (context) => AcademicBloc(repository: academicRepository)
            ..add(FetchStagesRequested()), // Trigger live fetch on startup
        ),
        BlocProvider<CoursesBloc>(
          create: (context) => CoursesBloc(repository: coursesRepository),
        ),
      ],
      child: MaterialApp(
        title: 'منصتي 2 - المنصة التعليمية',
        debugShowCheckedModeBanner: false,
        locale: const Locale('ar', 'EG'), // Default Egyptian Localization
        theme: ThemeData(
          useMaterial3: true,
          colorScheme: ColorScheme.fromSeed(
            seedColor: const Color(0xFF1E3A8A), // Slate Navy
            primary: const Color(0xFF1E3A8A),
            secondary: const Color(0xFF0EA5E9), // Cyan Sky
            background: const Color(0xFFF8FAFC),
          ),
          textTheme: GoogleFonts.cairoTextTheme(Theme.of(context).textTheme),
        ),
        home: const FoundationHomePage(),
      ),
    );
  }
}

class FoundationHomePage extends StatelessWidget {
  const FoundationHomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('منصتي 2 - الرئيسية', style: TextStyle(fontWeight: FontWeight.bold)),
        centerTitle: true,
        backgroundColor: Theme.of(context).colorScheme.primary,
        foregroundColor: Colors.white,
      ),
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(Icons.school_rounded, size: 96, color: Color(0xFF1E3A8A)),
              const SizedBox(height: 16),
              const Text(
                'أهلاً بك في منصتي 2',
                style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold, color: Color(0xFF1E3A8A)),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 8),
              const Text(
                'المنصة التعليمية المتكاملة للمراحل المدرسية المصرية',
                style: TextStyle(fontSize: 16, color: Colors.grey),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 36),
              const Text(
                'تصفح المراحل الدراسية والصفوف (بيانات حية من السيرفر):',
                style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Colors.blueGrey),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 20),

              // --- Live Academic Stages Explorer ---
              BlocBuilder<AcademicBloc, AcademicState>(
                builder: (context, state) {
                  if (state is AcademicLoading) {
                    return const CircularProgressIndicator();
                  } else if (state is AcademicError) {
                    return Text(
                      'خطأ في الاتصال بقاعدة البيانات: ${state.errorMessage}',
                      style: const TextStyle(color: Colors.red, fontWeight: FontWeight.bold),
                      textAlign: TextAlign.center,
                    );
                  } else if (state is StagesLoaded) {
                    return Wrap(
                      spacing: 16,
                      runSpacing: 16,
                      alignment: WrapAlignment.center,
                      children: state.stages.map((stage) {
                        return _buildStageCard(
                          context,
                          stage.name,
                          'يحتوي على ${stage.grades.length} صفوف دراسية مسجلة',
                          Icons.auto_stories_rounded,
                        );
                      }).toList(),
                    );
                  }
                  return const Text('لا توجد بيانات دراسية متاحة');
                },
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildStageCard(BuildContext context, String title, String subtitle, IconData icon) {
    return Container(
      width: 290,
      padding: const EdgeInsets.all(20.0),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.04),
            blurRadius: 12,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        children: [
          Icon(icon, size: 52, color: Theme.of(context).colorScheme.primary),
          const SizedBox(height: 14),
          Text(
            title,
            style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Color(0xFF1E3A8A)),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 6),
          Text(
            subtitle,
            style: const TextStyle(fontSize: 12, color: Colors.grey),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }
}
