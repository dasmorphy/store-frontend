import type { ReactNode } from 'react';
import { AlertProvider } from '../components/ui/alert/AlertProvider';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <AlertProvider>
        {children}
    </AlertProvider>
  );
}
