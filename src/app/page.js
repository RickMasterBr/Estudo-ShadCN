'use client';
import AddSubjectForm from '@/components/AddSubjectForm';
import SubjectCard from '@/components/SubjectCard';
import StudyModal from '@/components/StudyModal';

export default function Home() {
  // Dados fictícios para exibição
  const subjects = [
    { id: 1, title: 'Matemática', progress: 50 },
    { id: 2, title: 'História', progress: 20 },
    { id: 3, title: 'Programação', progress: 80 },
  ];

  return (
    <div className="space-y-6">
      <AddSubjectForm />
      <div className="grid grid-cols-1 gap-4">
        {subjects.map((subj) => (
          <SubjectCard
            key={subj.id}
            title={subj.title}
            progress={subj.progress}
          />
        ))}
      </div>
      <StudyModal />
    </div>
  );
}