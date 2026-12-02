'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, MessageSquare, BookOpen, Heart, BookMarked } from 'lucide-react';
import clsx from 'clsx';

export default function MobileNav() {
  const pathname = usePathname();

  const mobileNav = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Chat', href: '/chat', icon: MessageSquare },
    { name: 'Bible', href: '/bible', icon: BookOpen },
    { name: 'Prayer', href: '/prayer', icon: Heart },
    { name: 'Study', href: '/study', icon: BookMarked },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-parchment-50 border-t border-parchment-300 px-3 py-2 flex items-center justify-around shadow-soft-lg">
      {mobileNav.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={clsx(
              'flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-xs font-medium transition-colors',
              isActive
                ? 'text-gold-600 font-semibold'
                : 'text-charcoal-500 hover:text-charcoal-900'
            )}
          >
            <Icon className="w-5 h-5" />
            <span>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
