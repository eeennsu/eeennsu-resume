'use client';

import Script from 'next/script';
import { FC, useEffect, useRef } from 'react';

interface TurnstileApi {
  render: (
    el: HTMLElement,
    opts: {
      'sitekey': string;
      'callback': (token: string) => void;
      'error-callback'?: () => void;
      'expired-callback'?: () => void;
      'before-interactive-callback'?: () => void;
      'after-interactive-callback'?: () => void;
      'size'?: 'normal' | 'flexible' | 'compact';
      'appearance'?: 'always' | 'execute' | 'interaction-only';
    },
  ) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

interface Props {
  siteKey: string;
  // 발급 성공 시 토큰, 실패/만료 시 null. 부모는 이 값으로 전송 가능 여부를 판단.
  onToken: (token: string | null) => void;
  // 값이 바뀔 때마다 위젯을 reset 해 새 토큰을 발급받는다(토큰은 단발성).
  resetSignal: number;
  // 위젯이 직접 무언가를 보여 주는 동안(조작 요구, 실패) 'idle'이 아니다. 부모는 'idle'일 때만 '확인 중'을 띄운다.
  onStatusChange?: (status: TurnstileStatus) => void;
}

export type TurnstileStatus = 'idle' | 'interactive' | 'error';

const Turnstile: FC<Props> = ({ siteKey, onToken, resetSignal, onStatusChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const render = () => {
    if (!window.turnstile || !containerRef.current || widgetIdRef.current) return;
    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      'sitekey': siteKey,
      'size': 'flexible',
      'appearance': 'interaction-only',
      'callback': token => {
        onToken(token);
        onStatusChange?.('idle');
      },
      'error-callback': () => {
        onToken(null);
        onStatusChange?.('error');
      },
      'expired-callback': () => onToken(null),
      'before-interactive-callback': () => onStatusChange?.('interactive'),
      'after-interactive-callback': () => onStatusChange?.('idle'),
    });
  };

  useEffect(() => {
    render();
    return () => {
      if (window.turnstile && widgetIdRef.current) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
      onStatusChange?.('idle');
    };
  }, []);

  useEffect(() => {
    if (resetSignal > 0 && window.turnstile && widgetIdRef.current) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }, [resetSignal]);

  return (
    <>
      <Script
        src='https://challenges.cloudflare.com/turnstile/v0/api.js'
        strategy='lazyOnload'
        onReady={render}
      />
      <div ref={containerRef} />
    </>
  );
};

export default Turnstile;
