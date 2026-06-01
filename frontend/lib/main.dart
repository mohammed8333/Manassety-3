import 'package:flutter/material';
import 'package:google_fonts/google_fonts.dart';

void main() {
  runApp(const ManassetyApp());
}

class ManassetyApp extends StatelessWidget {
  const ManassetyApp({super.key});

  @override
  Widget build(BuildContext WidgetContext) {
    return MaterialApp(
      title: 'منصتي 2 - المنصة التعليمية',
      debugShowCheckedModeBanner: false,
      locale: const Locale('ar', 'EG'), // Default Egyptian Localization
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF1E3A8A), // Slate Navy
          primary: const Color(0xFF1E3A8A),
          secondary: const Color(0xFF0EA5E9), // Cyan Sky
          background: const Color(0xFFF8FAFC), // Cold Slate Light
        ),
        textTheme: GoogleFonts.cairoTextTheme(Theme.of(WidgetContext).textTheme),
      ),
      home: const FoundationHomePage(),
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
              const SizedBox(height: 32),
              Wrap(
                spacing: 16,
                runSpacing: 16,
                alignment: WrapAlignment.center,
                children: [
                  _buildQuickCard(context, 'المرحلة الابتدائية', 'الصفوف من الأول حتى السادس', Icons.child_care_rounded),
                  _buildQuickCard(context, 'المرحلة الإعدادية', 'الصفوف من الأول حتى الثالث', Icons.menu_book_rounded),
                  _buildQuickCard(context, 'المرحلة الثانوية', 'الصفوف من الأول حتى الثالث', Icons.auto_stories_rounded),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildQuickCard(BuildContext context, String title, String subtitle, IconData icon) {
    return Container(
      width: 280,
      padding: const EdgeInsets.all(16.0),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.05),
            blurRadius: 10,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        children: [
          Icon(icon, size: 48, color: Theme.of(context).colorScheme.secondary),
          const SizedBox(height: 12),
          Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 4),
          Text(subtitle, style: const TextStyle(fontSize: 12, color: Colors.grey), textAlign: TextAlign.center),
        ],
      ),
    );
  }
}
