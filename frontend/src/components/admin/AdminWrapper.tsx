'use client';

import { ReactNode } from 'react';
import Toast from './Toast';
import { useToast } from '@/hooks/useToast';

interface AdminWrapperProps {
  children: (toast: ReturnType<typeof useToast>) => ReactNode;
}

export default function AdminWrapper({ children }: AdminWrapperProps) {
  const toast = useToast();

  return (
    <>
      {children(toast)}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {toast.toasts.map((t) => (
          <Toast
            key={t.id}
            message={t.message}
            type={t.type}
            onClose={() => toast.removeToast(t.id)}
          />
        ))}
      </div>
    </>
  );
}
