'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Bot, Home, Landmark, Target, Wallet, ShoppingCart } from 'lucide-react';
import Logo from '@/components/logo';
import UserNav from '@/components/user-nav';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: <Home /> },
  { href: '/dashboard/income', label: 'Income', icon: <Landmark /> },
  { href: '/dashboard/expenses', label: 'Expenses', icon: <ShoppingCart /> },
  { href: '/dashboard/budgets', label: 'Budgets', icon: <Wallet /> },
  { href: '/dashboard/goals', label: 'Goals', icon: <Target /> },
  { href: '/dashboard/advisor', label: 'AI Advisor', icon: <Bot /> },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider defaultOpen>
      <div className="flex min-h-screen">
        <Sidebar>
          <SidebarHeader className="border-b">
            <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
              <Logo />
              <span className="text-lg">BudgetWise</span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={{ children: item.label }}
                  >
                    <Link href={item.href}>
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className='flex flex-col'>
          <header className="flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40 px-6">
            <SidebarTrigger className="md:hidden" />
            <div className="ml-auto">
              <UserNav />
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-8 bg-muted/30">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
