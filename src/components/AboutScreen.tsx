/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Icon } from './Icon';
import { playSound } from '../utils/sound';
import {
  APP_NAME,
  APP_TAGLINE,
  APP_VERSION,
  DEVELOPER_NAME,
  LINKEDIN_URL,
  GITHUB_URL,
} from '../data/appInfo';

const ACCENT = '#7DB05F';

interface LinkButtonProps {
  href: string;
  label: string;
  handle: string;
  color: string;
  badge: React.ReactNode;
}

// Opens in the phone's browser (Capacitor opens external links outside the app)
const LinkButton: React.FC<LinkButtonProps> = ({ href, label, handle, color, badge }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => playSound('open')}
    className="pixel-btn bg-[#2B2421] hover:bg-[#382E2A] min-h-[60px] p-3 flex items-center gap-3 text-left active:translate-y-[2px]"
    style={{ borderLeft: `6px solid ${color}` }}
  >
    <span
      className="w-10 h-10 shrink-0 border-2 border-[#000000] flex items-center justify-center text-[#161312]"
      style={{ backgroundColor: color }}
    >
      {badge}
    </span>
    <span className="flex flex-col gap-1 min-w-0 flex-1">
      <span className="font-pixel text-[10px]" style={{ color }}>
        {label}
      </span>
      <span className="font-silkscreen text-[10px] text-[#BDB0AA] break-all">{handle}</span>
    </span>
    <Icon name="open_in_new" size={16} className="text-[#BDB0AA] shrink-0" />
  </a>
);

export const AboutScreen: React.FC = () => {
  return (
    <div className="flex flex-col gap-4">
      {/* App card */}
      <section
        className="pixel-card bg-[#211C1A] p-4 flex flex-col gap-2 items-center text-center border-t-4 anim-stagger-item"
        style={{ borderTopColor: ACCENT }}
      >
        <span className="font-pixel text-[26px] tracking-widest" style={{ color: ACCENT }}>
          {APP_NAME}
        </span>
        <span className="font-silkscreen text-[10px] text-[#BDB0AA] break-words">{APP_TAGLINE}</span>
        <span className="pixel-card-sm bg-[#2B2421] px-2 py-1 font-pixel text-[9px] text-[#E8C8B8]">
          VERSION {APP_VERSION}
        </span>
        <span className="font-silkscreen text-[10px] text-[#BDB0AA] pt-1">
          Works fully offline. Your data stays on this device.
        </span>
      </section>

      {/* Developer card */}
      <section
        className="pixel-card bg-[#211C1A] p-4 flex flex-col gap-3 border-t-4 anim-stagger-item"
        style={{ borderTopColor: '#7FB2D6', animationDelay: '60ms' }}
      >
        <div className="flex items-center gap-2 pb-2 border-b-2 border-[#000000]">
          <Icon name="person" size={18} className="text-[#7FB2D6]" />
          <span className="font-pixel text-[10px] text-[#7FB2D6] uppercase tracking-wider">
            DEVELOPER
          </span>
        </div>
        <span className="font-pixel text-[13px] text-[#E8C8B8] break-words">{DEVELOPER_NAME}</span>

        <div className="flex flex-col gap-2.5">
          <LinkButton
            href={LINKEDIN_URL}
            label="LINKEDIN"
            handle="in/sukhmilansingh"
            color="#7FB2D6"
            badge={<span className="font-pixel text-[13px]">in</span>}
          />
          <LinkButton
            href={GITHUB_URL}
            label="GITHUB"
            handle="sukhmilan-singh"
            color="#A894C8"
            badge={<Icon name="code" size={20} />}
          />
        </div>

        <span className="font-silkscreen text-[10px] text-[#BDB0AA] text-center">
          Links need internet. The app itself does not.
        </span>
      </section>
    </div>
  );
};
