'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FileText,
  KanbanSquare,
  LayoutGrid,
  LogOut,
  Menu,
  Settings,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { confirmLeaveIfDirty } from '@/lib/confirmLeaveIfDirty';
import type { Plan } from '@/types/cv.types';

const navItems = [
  { href: '/dashboard', label: 'Workspace', icon: FileText },
  { href: '/ai-cv', label: 'AI job CV', icon: Wand2 },
  { href: '/job-tracker', label: 'Job tracker', icon: KanbanSquare },
  { href: '/tools', label: 'AI tools', icon: Sparkles },
  { href: '/templates', label: 'Templates', icon: LayoutGrid },
  { href: '/settings', label: 'Settings', icon: Settings },
];

/**
 * Mobile navigation for the dashboard. The desktop sidebar is hidden below
 * lg, so without this the app's sections were unreachable on phones.
 */
export function DashboardMobileNav({ email, plan }: { email?: string; plan: Plan }): JSX.Element {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Every other overlay in this app (UpgradeModal, ATSScorePanel's fix
  // dialog, TailorForRoleModal) closes on Escape and exposes dialog
  // semantics; this drawer is the only way to reach any dashboard section on
  // mobile, so it needs the same keyboard support.
  useEffect(() => {
    if (!open) {
      return;
    }
    function onKey(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // The dashboard header uses `backdrop-blur`, which establishes a containing
  // block for fixed children — so this drawer is portalled to <body> to cover
  // the whole viewport rather than just the header bar.
  const drawer =
    open && mounted
      ? createPortal(
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Dashboard navigation"
            className="relative ml-auto flex h-full w-[280px] flex-col overflow-y-auto bg-slate-950 px-5 py-6 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <BrandLogo white className="h-8" />
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-pill border border-white/15 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {email ? (
              <div className="mt-5 rounded-inner bg-white/[0.06] px-3 py-2">
                <p className="truncate text-xs font-medium text-slate-300">{email}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
                  {plan === 'pro' ? 'Pro active' : 'Free plan'}
                </p>
              </div>
            ) : null}

            <nav className="mt-5 space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(event) => {
                      confirmLeaveIfDirty(event);
                      if (!event.defaultPrevented) {
                        setOpen(false);
                      }
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                      active
                        ? 'bg-white/[0.12] text-white'
                        : 'text-slate-300 hover:bg-white/[0.08] hover:text-white'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? 'text-cyan-300' : 'text-slate-400'}`} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <form action="/api/auth/signout" method="post" className="mt-auto pt-5">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </form>
          </div>
        </div>,
        document.body,
      )
      : null;

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-slate-200 bg-white text-slate-700"
      >
        <Menu className="h-5 w-5" />
      </button>

      {drawer}
    </div>
  );
}
