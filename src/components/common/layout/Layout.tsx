import type { ReactNode } from 'react';
import { SideNav } from '../sidenav/SideNav';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex">
      <SideNav />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
