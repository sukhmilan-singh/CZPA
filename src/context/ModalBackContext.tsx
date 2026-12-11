import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';

interface ModalBackContextValue {
  registerModal: (closer: () => void) => () => void;
  modalStack: Array<() => void>;
}

const ModalBackContext = createContext<ModalBackContextValue | null>(null);

export const ModalBackProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [modalStack, setModalStack] = useState<Array<() => void>>([]);

  const registerModal = useCallback((closer: () => void) => {
    setModalStack((prev) => [...prev, closer]);
    return () => {
      setModalStack((prev) => prev.filter((fn) => fn !== closer));
    };
  }, []);

  return (
    <ModalBackContext.Provider value={{ registerModal, modalStack }}>
      {children}
    </ModalBackContext.Provider>
  );
};

export function useModalBackContext(): ModalBackContextValue {
  const context = useContext(ModalBackContext);
  if (!context) {
    throw new Error('useModalBackContext must be used within a ModalBackProvider');
  }
  return context;
}

export function useModalBackHandler(isOpen: boolean, onClose: () => void) {
  const { registerModal } = useModalBackContext();
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const stableCloser = () => {
      onCloseRef.current();
    };

    const unregister = registerModal(stableCloser);
    return () => {
      unregister();
    };
  }, [isOpen, registerModal]);
}
