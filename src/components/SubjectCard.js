import ProgressBar from './ProgressBar';
import { Button } from './ui/button';

export default function SubjectCard({ title, progress }) {
  return (
    <div className="p-4 bg-white rounded-2xl shadow flex flex-col space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">{title}</h3>
        <Button variant="outline" size="sm">Detalhes</Button>
      </div>
      <ProgressBar value={progress} />
    </div>
  );
}