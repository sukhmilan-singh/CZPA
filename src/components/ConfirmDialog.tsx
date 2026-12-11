import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { Icon } from './Icon';
import { useModalBackHandler } from '../context/ModalBackContext';
import { useMountTransition } from '../hooks/useMountTransition';
import { playSound, triggerHaptic } from '../utils/sound';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDestructive?: boolean;
  accentColor?: string;
  onConfirm: () => void;
  onClose: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = 'CONFIRM',
  cancelLabel = 'CANCEL',
  isDestructive = false,
  accentColor,
  onConfirm,
  onClose,
}) => {
  // Register with hardware Android back button and modal back stack
  useModalBackHandler(isOpen, onClose);

  // Keep node mounted for 120ms while exit animation plays
  const shouldRender = useMountTransition(isOpen, 120);
  const prevIsOpen = useRef(isOpen);

  useEffect(() => {
    if (isOpen && !prevIsOpen.current) {
      playSound('open');
    } else if (!isOpen && prevIsOpen.current) {
      playSound('close');
    }
    prevIsOpen.current = isOpen;
  }, [isOpen]);

  if (!shouldRender || typeof document === 'undefined') return null;

  const topAccent = accentColor || (isDestructive ? '#D2705F' : '#E8C8B8');

  const handleConfirm = () => {
    if (isDestructive) {
      playSound('delete');
      triggerHaptic('action');
    } else {
      playSound('confirm');
      triggerHaptic('tick');
    }
    onConfirm();
    onClose();
  };

  return ReactDOM.createPortal(
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs transition-opacity ${
        isOpen ? 'anim-modal-backdrop-in' : 'anim-modal-backdrop-out pointer-events-none'
      }`}
    >
      <div
        className={`w-full max-w-sm pixel-card bg-[#211C1A] p-4 text-[#F2ECE9] flex flex-col gap-3 border-t-4 ${
          isOpen ? 'anim-modal-pop-in' : 'anim-modal-pop-out'
        }`}
        style={{ borderTopColor: topAccent }}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b-2 border-[#000000]">
          <div className="flex items-center gap-2 min-w-0">
            <Icon
              name={isDestructive ? 'warning' : 'restart_alt'}
              size={18}
              className={isDestructive ? 'text-status-compromised' : 'text-[#D8A47F]'}
            />
            <span className="font-pixel text-[9px] text-[#E8C8B8] uppercase truncate">
              {title}
            </span>
          </div>
          <button
            onClick={onClose}
            className="pixel-btn-sm bg-[#2B2421] p-1 text-[#BDB0AA] hover:text-[#F2ECE9] min-w-[44px] min-h-[44px] flex items-center justify-center active:translate-y-[2px]"
            type="button"
            aria-label="Close dialog"
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        {/* Message */}
        <p className="font-silkscreen text-[10px] text-[#C7AEA2] leading-relaxed">
          {message}
        </p>

        {/* Actions */}
        <div className="flex gap-2 pt-2 border-t-2 border-[#000000]">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 pixel-btn bg-[#2B2421] min-h-[44px] py-2 font-pixel text-[9px] text-[#BDB0AA] hover:bg-[#382E2A] flex items-center justify-center active:translate-y-[2px]"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className={`flex-1 pixel-btn min-h-[44px] py-2 font-pixel text-[9px] font-bold flex items-center justify-center active:translate-y-[2px] ${
              isDestructive
                ? 'bg-status-compromised text-[#000000] hover:brightness-110'
                : 'bg-[#C7AEA2] text-[#000000] hover:bg-[#E8C8B8]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
