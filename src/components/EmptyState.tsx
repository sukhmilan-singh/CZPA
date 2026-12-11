/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Icon } from './Icon';
import { playSound } from '../utils/sound';

interface EmptyStateProps {
  icon: string;
  title: string;
  message: string;
  actionLabel: string;
  accent: string;
  onAction: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  message,
  actionLabel,
  accent,
  onAction,
}) => (
  <div
    className="flex flex-col items-center justify-center p-8 text-center gap-3 pixel-card bg-[#211C1A] border-t-4 anim-page-in"
    style={{ borderTopColor: accent }}
  >
    <Icon name={icon} size={32} style={{ color: accent }} />
    <span className="font-pixel text-[11px] text-[#E8C8B8]">{title}</span>
    <p className="font-silkscreen text-[10px] text-[#BDB0AA] max-w-xs break-words">{message}</p>
    <button
      type="button"
      onClick={() => {
        playSound('open');
        onAction();
      }}
      className="pixel-btn text-[#000000] font-bold min-h-[48px] px-4 font-pixel text-[10px] flex items-center justify-center gap-2 active:translate-y-[2px] shadow-[3px_3px_0px_#000000]"
      style={{ backgroundColor: accent }}
    >
      <Icon name="add" size={14} />
      <span>{actionLabel}</span>
    </button>
  </div>
);
