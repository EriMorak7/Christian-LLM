import type { Metadata } from 'next';
import './globals.css';
import DesktopNav from '@/components/navigation/DesktopNav';
import MobileNav from '@/components/navigation/MobileNav';

export const metadata: Metadata = {
  title: 'GraceAI — Biblical Wisdom for Everyday Life',
  description: 'An AI companion for Christians to study Scripture, pray, explore theology, and reflect on faith across Christian traditions.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full bg-parchment-100 text-charcoal-800 antialiased selection:bg-gold-200">
        <div className="flex min-h-screen">
          {/* Sidebar on Desktop */}
          <DesktopNav />

          {/* Main Workspace View */}
          <main className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0 overflow-y-auto">
            {children}
          </main>

          {/* Bottom Bar on Mobile */}
          <MobileNav />
        </div>
      </body>
    </html>
  );
}
