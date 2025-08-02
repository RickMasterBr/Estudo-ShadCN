import './globals.css';
import { Header } from '../components/Header';

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50 min-h-screen">
        <Header />
        <main className="p-6 max-w-3xl mx-auto">{children}</main>
      </body>
    </html>
  );
}