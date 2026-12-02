'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  MessageSquare, 
  BookOpen, 
  Heart, 
  BookMarked, 
  Sun, 
  TrendingUp, 
  Settings,
  Sparkles
} from 'lucide-react';
import clsx from 'clsx';

export default function DesktopNav() {
  const pathname = usePathname();

  const primaryNav = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Chat', href: '/chat', icon: MessageSquare },
    { name: 'Bible', href: '/bible', icon: BookOpen },
    { name: 'Prayer', href: '/prayer', icon: Heart },
    { name: 'Study', href: '/study', icon: BookMarked },
    { name: 'Journal', href: '/journal', icon: Sparkles },
  ];

  const secondaryNav = [
    { name: 'Daily', href: '/daily', icon: Sun },
    { name: 'Growth', href: '/growth', icon: TrendingUp },
  ];

  const bottomNav = [
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-parchment-300 bg-parchment-50 h-screen sticky top-0 p-5 select-none justify-between">
      <div>
        {/* Brand Header */}
        <Link href="/" className="flex items-center gap-3 px-2 mb-8 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-soft-sm text-white font-serif font-bold text-xl tracking-tight">
            G
          </div>
          <div>
            <span className="font-serif text-xl font-bold text-charcoal-900 tracking-tight block">
              GraceAI
            </span>
            <span className="text-[11px] text-charcoal-500 tracking-wide font-sans block uppercase font-medium">
              Biblical Wisdom
            </span>
          </div>
        </Link>

        {/* Primary Links */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] uppercase font-bold tracking-wider text-charcoal-400 mb-2 font-sans">
            Spiritual Life
          </p>
          {primaryNav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                  isActive
                    ? 'bg-parchment-200 text-charcoal-900 font-semibold shadow-soft-sm'
                    : 'text-charcoal-600 hover:text-charcoal-900 hover:bg-parchment-200/60'
                )}
              >
                <Icon className={clsx('w-4 h-4', isActive ? 'text-gold-600' : 'text-charcoal-400')} />
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Secondary Links */}
        <div className="mt-6 pt-5 border-t border-parchment-300 space-y-1">
          <p className="px-3 text-[10px] uppercase font-bold tracking-wider text-charcoal-400 mb-2 font-sans">
            Reflection & Habit
          </p>
          {secondaryNav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                  isActive
                    ? 'bg-parchment-200 text-charcoal-900 font-semibold shadow-soft-sm'
                    : 'text-charcoal-600 hover:text-charcoal-900 hover:bg-parchment-200/60'
                )}
              >
                <Icon className={clsx('w-4 h-4', isActive ? 'text-gold-600' : 'text-charcoal-400')} />
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Nav: Settings */}
      <div className="pt-4 border-t border-parchment-300">
        {bottomNav.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-parchment-200 text-charcoal-900 font-semibold shadow-soft-sm'
                  : 'text-charcoal-600 hover:text-charcoal-900 hover:bg-parchment-200/60'
              )}
            >
              <Icon className={clsx('w-4 h-4', isActive ? 'text-gold-600' : 'text-charcoal-400')} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
