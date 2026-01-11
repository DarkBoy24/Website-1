'use client';

import { Toaster as HotToaster, toast as hotToast } from 'react-hot-toast';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

// Toast provider component
const ToastProvider = () => {
  return (
    <HotToaster
      position="top-right"
      gutter={12}
      containerStyle={{
        top: 80,
      }}
      toastOptions={{
        duration: 4000,
        style: {
          background: 'transparent',
          boxShadow: 'none',
          padding: 0,
        },
      }}
    />
  );
};

// Custom toast wrapper
interface ToastProps {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'error' | 'warning' | 'info';
}

const ToastContent: React.FC<ToastProps> = ({ id, title, description, variant }) => {
  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,
    error: <XCircle className="w-5 h-5 text-red-500" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-500" />,
    info: <Info className="w-5 h-5 text-primary-500" />,
  };

  const backgrounds = {
    success: 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800',
    error: 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800',
    warning: 'bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800',
    info: 'bg-primary-50 border-primary-200 dark:bg-primary-900/20 dark:border-primary-800',
  };

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-xl border shadow-lg min-w-[300px] max-w-[400px] ${backgrounds[variant]}`}
    >
      {icons[variant]}
      <div className="flex-1 min-w-0">
        <p className="font-medium text-slate-900 dark:text-white">{title}</p>
        {description && (
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>
        )}
      </div>
      <button
        onClick={() => hotToast.dismiss(id)}
        className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 dark:hover:text-slate-300 dark:hover:bg-slate-700/50"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

// Toast functions
const toast = {
  success: (title: string, description?: string) =>
    hotToast.custom((t) => (
      <ToastContent id={t.id} title={title} description={description} variant="success" />
    )),
  error: (title: string, description?: string) =>
    hotToast.custom((t) => (
      <ToastContent id={t.id} title={title} description={description} variant="error" />
    )),
  warning: (title: string, description?: string) =>
    hotToast.custom((t) => (
      <ToastContent id={t.id} title={title} description={description} variant="warning" />
    )),
  info: (title: string, description?: string) =>
    hotToast.custom((t) => (
      <ToastContent id={t.id} title={title} description={description} variant="info" />
    )),
  dismiss: (id?: string) => hotToast.dismiss(id),
};

export { ToastProvider, toast };
