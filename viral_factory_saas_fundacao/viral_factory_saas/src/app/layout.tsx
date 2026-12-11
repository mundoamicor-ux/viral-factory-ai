import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Viral Factory AI', description: 'Sua fábrica de conteúdo com inteligência artificial.' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
