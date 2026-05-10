import { createSignal, Show, For } from 'solid-js';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

let toastId = 0;

export const ToastContainer = () => {
  const [toasts, setToasts] = createSignal<Toast[]>([]);

  (window as any).showToast = (message: string, type: ToastType = 'info') => {
    const id = String(toastId++);
    setToasts(t => [...t, { id, message, type }]);
    
    setTimeout(() => {
      setToasts(t => t.filter(toast => toast.id !== id));
    }, 3000);
  };

  return (
    <div class="toast-container">
      <For each={toasts()}>
        {(toast) => (
          <div class={`toast ${toast.type}`}>
            {toast.message}
          </div>
        )}
      </For>
    </div>
  );
};

export const showToast = (message: string, type: ToastType = 'info') => {
  if ((window as any).showToast) {
    (window as any).showToast(message, type);
  }
};
