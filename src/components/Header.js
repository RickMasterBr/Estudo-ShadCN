import { Button } from './ui/button';

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-purple-600">Study Planner</h1>
      <Button size="sm">+ Nova Matéria</Button>
    </header>
  );
}