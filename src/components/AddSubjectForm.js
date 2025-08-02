import { Input } from './ui/input';
import { Button } from './ui/button';

export default function AddSubjectForm() {
  return (
    <div className="p-4 bg-white rounded-2xl shadow">
      <h2 className="text-lg font-medium mb-2">Adicionar Matéria</h2>
      <div className="flex space-x-2">
        <Input placeholder="Nome da matéria" className="flex-1" />
        <Button>Adicionar</Button>
      </div>
    </div>
  );
}