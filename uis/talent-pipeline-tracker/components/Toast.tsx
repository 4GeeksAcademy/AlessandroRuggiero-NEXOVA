'use client';

import { useState, useCallback, useEffect } from 'react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

const ToastContext = (() => {
  const toasts: Map<string, ToastMessage> = new Map();
  const listeners: Set<(toasts: ToastMessage[]) => void> = new Set();

  return {
    add: (type: 'success' | 'error' | 'info', message: string) => {
      const id = Date.now().toString();
      const toast = { id, type, message };
      toasts.set(id, toast);
      listeners.forEach((listener) => listener(Array.from(toasts.values())));
      setTimeout(() => {
        toasts.delete(id);
        listeners.forEach((listener) => listener(Array.from(toasts.values())));
      }, 3000);
      return id;
    },
    subscribe: (listener: (toasts: ToastMessage[]) => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
})();

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const unsubscribe = ToastContext.subscribe((updatedToasts) => {
      setToasts(updatedToasts);
    });
    return unsubscribe;
  }, []);

  return {
    toasts,
    success: (message: string) => ToastContext.add('success', message),
    error: (message: string) => ToastContext.add('error', message),
    info: (message: string) => ToastContext.add('info', message),
  };
}

export default function Toast() {
  const { toasts } = useToast();

  return (
    <div className="fixed bottom-4 right-4 space-y-2 z-50">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`px-4 py-3 rounded-lg text-white shadow-lg ${
            toast.type === 'success'
              ? 'bg-green-600'
              : toast.type === 'error'
                ? 'bg-red-600'
                : 'bg-blue-600'
          }`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
