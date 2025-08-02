import { Dialog, DialogContent, DialogTrigger } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';

export default function StudyModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost">Registrar Sessão</Button>
      </DialogTrigger>
      <DialogContent className="space-y-4">
        <h2 className="text-xl font-medium">Registrar Sessão de Estudo</h2>
        <Input placeholder="Data (DD/MM/AAAA)" />
        <Input placeholder="Duração (min)" />
        <Button>Cadastrar</Button>
      </DialogContent>
    </Dialog>
  );
}