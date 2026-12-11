import { useEffect, useRef } from 'react';
import { App } from '@capacitor/app';
import { NavTab } from '../components/MaterialNavBar';
import { playSound } from '../utils/sound';

interface UseBackNavigationOptions {
  currentTab: NavTab;
  originTab?: NavTab;
  onNavigateTab: (tab: NavTab) => void;
  // A stack of close handlers for currently open modals/forms (top of stack is closed first)
  modalStack: Array<() => void>;
  onShowToast: (message: string) => void;
}

export function useBackNavigation({
  currentTab,
  originTab = 'home',
  onNavigateTab,
  modalStack,
  onShowToast,
}: UseBackNavigationOptions) {
  const lastBackPressRef = useRef<number>(0);

  // Keep references to latest options without re-attaching listeners constantly
  const optionsRef = useRef({ currentTab, originTab, onNavigateTab, modalStack, onShowToast });
  useEffect(() => {
    optionsRef.current = { currentTab, originTab, onNavigateTab, modalStack, onShowToast };
  }, [currentTab, originTab, onNavigateTab, modalStack, onShowToast]);

  useEffect(() => {
    const handleBackAction = async () => {
      const {
        currentTab: activeTab,
        originTab: returnTab,
        onNavigateTab: setTab,
        modalStack: stack,
        onShowToast: notifyToast,
      } = optionsRef.current;

      // Priority 1: If any modal/dialog/form is open, pop and close top modal only
      if (stack.length > 0) {
        const topCloser = stack[stack.length - 1];
        if (topCloser) {
          topCloser();
          return;
        }
      }

      // Priority 2a: About page goes back to Settings
      if (activeTab === 'about') {
        playSound('back');
        setTab('settings');
        return;
      }

      // Priority 2: If on 'detail' tab, go back to originTab (or 'home')
      if (activeTab === 'detail') {
        playSound('back');
        setTab(returnTab || 'home');
        return;
      }

      // Priority 3: If on any other non-home tab, go to 'home'
      if (activeTab !== 'home') {
        playSound('back');
        setTab('home');
        return;
      }

      // Priority 4: If on 'home', double-press within 2 seconds to exit
      const now = Date.now();
      if (now - lastBackPressRef.current < 2000) {
        try {
          await App.exitApp();
        } catch {
          // In browser context exitApp is a no-op
        }
      } else {
        lastBackPressRef.current = now;
        notifyToast('PRESS BACK AGAIN TO EXIT');
      }
    };

    // 1. Capacitor Android hardware back button listener
    let capListenerHandle: { remove: () => void } | null = null;
    try {
      App.addListener('backButton', () => {
        handleBackAction();
      }).then((handle) => {
        capListenerHandle = handle;
      });
    } catch {
      // Non-Capacitor environment
    }

    // 2. Browser popstate fallback
    const handlePopState = (e: PopStateEvent) => {
      e.preventDefault();
      handleBackAction();
    };
    window.addEventListener('popstate', handlePopState);

    // 3. Escape key closes top modal
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const stack = optionsRef.current.modalStack;
        if (stack.length > 0) {
          e.preventDefault();
          const topCloser = stack[stack.length - 1];
          if (topCloser) topCloser();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (capListenerHandle) {
        capListenerHandle.remove();
      }
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
}
