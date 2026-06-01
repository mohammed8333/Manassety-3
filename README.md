# منصتي 2 (Manassety 2) - المنصة التعليمية المتكاملة

[![Backend CI Status](https://github.com/mohammed8333/Manassety-3/actions/workflows/ci.yml/badge.svg)](https://github.com/mohammed8333/Manassety-3/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Flutter](https://img.shields.io/badge/Flutter-Mobile%20%7C%20Web-blue)](https://flutter.dev)
[![NestJS](https://img.shields.io/badge/NestJS-v10-red)](https://nestjs.com)
[![Prisma](https://img.shields.io/badge/Prisma-v5-purple)](https://prisma.io)

منصة تعليمية متكاملة مصممة خصيصاً لتناسب المراحل المدرسية المصرية، مبنية بأحدث معايير هندسة البرمجيات (Software Architecture) لضمان القابلية للتوسع والأمان وسهولة الاستخدام.

---

## 🎯 المراحل التعليمية المدعومة (Egyptian Curriculum Mapping)
تدعم المنصة بشكل أساسي كافة المراحل الدراسية لوزارة التربية والتعليم المصرية:
1. **المرحلة الابتدائية**: الصف الأول الابتدائي حتى الصف السادس الابتدائي.
2. **المرحلة الإعدادية**: الصف الأول الإعدادي حتى الصف الثالث الإعدادي.
3. **المرحلة الثانوية**: الصف الأول الثانوي حتى الصف الثالث الثانوي.

---

## 👥 الأدوار داخل النظام (System Roles)
- **المدير (Admin)**: التحكم الكامل في هيكلة الصفوف والمراحل، وتأكيد الحسابات، ومراقبة سجلات الأمان والتحليلات.
- **المعلم (Teacher)**: إنشاء المواد التعليمية، نشر الواجبات والامتحانات، رصد درجات الطلاب، ومتابعة الحضور والغياب.
- **الطالب (Student)**: حضور الحصص والدروس الرقمية، حل وتسليم الواجبات، خوض الامتحانات، وعرض تقارير تقدمه الأكاديمي.
- **ولي الأمر (Parent)**: متابعة مستوى أبنائه الأكاديمي مباشرة، رصد الغياب والحضور، واستقبال الإشعارات وتنبيهات الدرجات.

---

## ⚙️ التقنيات المستخدمة (Technology Stack)
- **الواجهة الأمامية (Frontend)**: [Flutter](https://flutter.dev) (تطبيق الهاتف المحمول + الويب) - يتبع نمط **Clean Architecture**.
- **الواجهة الخلفية (Backend)**: [NestJS](https://nestjs.com) (TypeScript) - هيكل متكامل يتبع نمط **Modular Architecture**.
- **قاعدة البيانات (Database)**: [PostgreSQL](https://www.postgresql.org) مع استخدام [Prisma ORM](https://prisma.io).
- **التخزين السحابي (File Storage)**: متوافق مع [S3 (MinIO / AWS S3)](https://min.io).
- **الذاكرة المؤقتة (Caching)**: [Redis](https://redis.io) للتخزين المؤقت وحفظ الجلسات.
- **الإشعارات (Notifications)**: [Firebase Cloud Messaging (FCM)](https://firebase.google.com/docs/cloud-messaging) للإشعارات الفورية.

---

## 📂 هيكل المشروع (Project Directory Tree)

يتم تنظيم المشروع كـ **Monorepo** يجمع الواجهات الخلفية والأمامية معاً:

```text
منصتي 2/
├── .github/
│   └── workflows/
│       └── ci.yml                 # مسار العمل لـ GitHub Actions
├── backend/                       # كود الواجهة الخلفية (NestJS)
│   ├── prisma/
│   │   └── schema.prisma          # قواعد بيانات PostgreSQL
│   ├── src/
│   │   ├── modules/               # وحدات النظام (Auth, Users, Academic)
│   │   ├── app.module.ts          # وحدة الربط الأساسية
│   │   └── main.ts                # نقطة تشغيل التطبيق
│   ├── Dockerfile
│   └── package.json
├── frontend/                      # كود الواجهة الأمامية (Flutter)
│   ├── lib/
│   │   ├── core/                  # الأدوات الأساسية والشبكة والسمات
│   │   ├── data/                  # طبقة البيانات والاتصال بالـ API
│   │   ├── domain/                # حالات الاستخدام والكائنات الأساسية
│   │   └── presentation/          # طبقة العرض وحفظ الحالة (Bloc)
│   ├── pubspec.yaml
│   └── Dockerfile
├── docs/                          # وثائق التصميم الهندسي للمشروع (SDD)
│   ├── architecture.md            # معمارية النظام وهيكلية الواجهات
│   ├── database.md                # تصميم قاعدة البيانات ومخطط ERD
│   ├── api.md                     # توثيق الـ REST APIs ومخرجاتها
│   └── security.md                # وثيقة حماية البيانات ومصفوفة الصلاحيات
├── docker-compose.yml             # تشغيل الخدمات المحلية بالكامل (DB, Redis, MinIO)
└── README.md                      # ملف التوثيق الأساسي للمشروع
```

---

## 🛠️ متطلبات التشغيل والتثبيت (Setup & Installation)

### المتطلبات الأساسية (Prerequisites)
- [Git](https://git-scm.com)
- [Docker](https://www.docker.com) & Docker Compose
- [Flutter SDK](https://docs.flutter.dev/get-started/install) (للواجهات الأمامية)
- [Node.js v18+](https://nodejs.org) (لتعديل الواجهات الخلفية محلياً بدون Docker)

### خطوات التشغيل المحلي السريع (Quick Local Development Setup)

1. **نسخ المستودع (Clone the Repository)**:
   ```bash
   git clone https://github.com/mohammed8333/Manassety-3.git
   cd Manassety-3
   ```

2. **نسخ ملف الإعدادات البيئية (Copy Environment Files)**:
   ```bash
   cp .env.example .env
   cp backend/.env.example backend/.env
   ```

3. **تشغيل البنية التحتية بالكامل بضغطة زر عبر Docker**:
   يقوم هذا الأمر بتشغيل (PostgreSQL, Redis, MinIO S3, NestJS Backend) تلقائياً:
   ```bash
   docker compose up -d --build
   ```

4. **تثبيت حزم الـ Flutter وتشغيل التطبيق**:
   ```bash
   cd frontend
   flutter pub get
   flutter run
   ```

---

## 📱 لقطات شاشة (Screenshots / Mockups Placeholders)

> [!NOTE]
> سيتم إدراج لقطات الشاشة الحية وتصاميم واجهات الاستخدام (Figma Mockups) تدريجياً فور اكتمال المراحل البرمجية المخصصة لكل موديول في لوحات التحكم الأربعة.

---

## 🤝 المساهمة بالمشروع (Contributing)
قبل البدء بالتعديل أو المساهمة، يرجى مراجعة [CONTRIBUTING.md](CONTRIBUTING.md) للالتزام بالمعايير البرمجية المتفق عليها ومعيار **Conventional Commits**، وكيفية إرسال الـ Pull Requests.

## 📄 الترخيص (License)
هذا المشروع مرخص بموجب رخصة **MIT** - راجع ملف [LICENSE](LICENSE) لمزيد من التفاصيل.
