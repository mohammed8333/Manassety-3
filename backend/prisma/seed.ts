import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('[Seed] Starting database seeding for Egyptian School Platform...');

  // 1. Clean existing static academic structures (Dependencies first)
  console.log('[Seed] Cleansing static academic database models...');
  await prisma.teacherSubjectClass.deleteMany({});
  await prisma.subject.deleteMany({});
  await prisma.class.deleteMany({});
  await prisma.studentProfile.deleteMany({});
  await prisma.grade.deleteMany({});
  await prisma.academicStage.deleteMany({});
  await prisma.academicYear.deleteMany({});

  // 2. Create Current Academic Year
  console.log('[Seed] Establishing Active Academic Year...');
  const currentYear = await prisma.academicYear.create({
    data: {
      name: '2026/2027',
      isActive: true,
    },
  });

  // ==============================================================================
  // 3. SEED STAGES, GRADES, CLASSES & SUBJECTS
  // ==============================================================================
  const stagesData = [
    {
      name: 'المرحلة الابتدائية',
      grades: [
        {
          name: 'الصف الأول الابتدائي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'التربية الدينية'],
        },
        {
          name: 'الصف الثاني الابتدائي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'التربية الدينية'],
        },
        {
          name: 'الصف الثالث الابتدائي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'التربية الدينية'],
        },
        {
          name: 'الصف الرابع الابتدائي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'العلوم', 'الدراسات الاجتماعية', 'التربية الدينية'],
        },
        {
          name: 'الصف الخامس الابتدائي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'العلوم', 'الدراسات الاجتماعية', 'التربية الدينية'],
        },
        {
          name: 'الصف السادس الابتدائي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'العلوم', 'الدراسات الاجتماعية', 'التربية الدينية'],
        },
      ],
    },
    {
      name: 'المرحلة الإعدادية',
      grades: [
        {
          name: 'الصف الأول الإعدادي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'العلوم', 'الدراسات الاجتماعية', 'التربية الدينية'],
        },
        {
          name: 'الصف الثاني الإعدادي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'العلوم', 'الدراسات الاجتماعية', 'التربية الدينية'],
        },
        {
          name: 'الصف الثالث الإعدادي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'العلوم', 'الدراسات الاجتماعية', 'التربية الدينية'],
        },
      ],
    },
    {
      name: 'المرحلة الثانوية',
      grades: [
        {
          name: 'الصف الأول الثانوي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'الكيمياء', 'الفيزياء', 'الأحياء', 'التاريخ', 'الجغرافيا', 'الفلسفة'],
        },
        {
          name: 'الصف الثاني الثانوي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات التطبيقية', 'الرياضيات البحتة', 'الفيزياء', 'الكيمياء', 'الأحياء', 'التاريخ', 'الجغرافيا'],
        },
        {
          name: 'الصف الثالث الثانوي',
          subjects: ['اللغة العربية', 'اللغة الإنجليزية', 'الفيزياء', 'الكيمياء', 'الأحياء', 'الجيولوجيا', 'التفاضل والتكامل', 'الجبر والهندسة الفراغية', 'التاريخ', 'الجغرافيا'],
        },
      ],
    },
  ];

  for (const stageVal of stagesData) {
    console.log(`[Seed] Creating Academic Stage: ${stageVal.name}...`);
    const stage = await prisma.academicStage.create({
      data: { name: stageVal.name },
    });

    for (const gradeVal of stageVal.grades) {
      console.log(`  └─ Creating Grade: ${gradeVal.name}...`);
      const grade = await prisma.grade.create({
        data: {
          name: gradeVal.name,
          stageId: stage.id,
        },
      });

      // Create default Classes for each grade (Class A and Class B)
      await prisma.class.createMany({
        data: [
          { name: 'فصل أ', gradeId: grade.id },
          { name: 'فصل ب', gradeId: grade.id },
        ],
      });

      // Create core Subjects for each grade
      const subjectsPayload = gradeVal.subjects.map((subName) => ({
        name: subName,
        gradeId: grade.id,
      }));
      await prisma.subject.createMany({
        data: subjectsPayload,
      });
    }
  }

  console.log('[Seed] Seeding completed successfully! 🎓');
  console.log(`[Seed] Active Academic Year registered ID: ${currentYear.id}`);
}

main()
  .catch((e) => {
    console.error('[Seed Error] Failed to complete database seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
