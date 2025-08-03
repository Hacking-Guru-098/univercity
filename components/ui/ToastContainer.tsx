import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import Toast, { ToastType, ToastPosition, ToastData } from './Toast';

interface ToastContextProps {
  showToast: (options: {
    type?: ToastType;
    message: string;
    duration?: number;
    position?: ToastPosition;
    actionLabel?: string;
    onAction?: () => void;
  }) => string;
  hideToast: (id: string) => void;
  hideAllToasts: () => void;
}

const ToastContext = createContext<ToastContextProps>({
  showToast: () => '',
  hideToast: () => {},
  hideAllToasts: () => {},
});

export const useToast = () => useContext(ToastContext);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const toastIdCounter = useRef(0);

  const showToast = useCallback(
    ({ type = 'info', message, duration = 3000, position = 'top', actionLabel, onAction }: {
      type?: ToastType;
      message: string;
      duration?: number;
      position?: ToastPosition;
      actionLabel?: string;
      onAction?: () => void;
    }) => {
      const id = `toast-${Date.now()}-${toastIdCounter.current++}`;
      
      setToasts((prev) => [
        ...prev,
        { id, type, message, duration, actionLabel, onAction },
      ]);
      
      return id;
    },
    []
  );

  const hideToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const hideAllToasts = useCallback(() => {
    setToasts([]);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, hideToast, hideAllToasts }}>
      {children}
      <ToastContainer toasts={toasts} onHideToast={hideToast} />
    </ToastContext.Provider>
  );
};

interface ToastContainerProps {
  toasts: ToastData[];
  onHideToast: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onHideToast }) => {
  const topToasts = toasts.filter((_, index) => index === 0);
  
  return (
    <View style={styles.container} pointerEvents="box-none">
      {topToasts.map((toast) => (
        <Toast
          key={toast.id}
          visible={true}
          type={toast.type}
          message={toast.message}
          duration={toast.duration}
          position="top"
          onClose={() => onHideToast(toast.id)}
          actionLabel={toast.actionLabel}
          onAction={toast.onAction}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: 'box-none',
  },
});

export default ToastContainer; 