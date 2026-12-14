import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      render: (
        container: HTMLElement,
        parameters: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
          theme?: 'light' | 'dark';
        },
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

// Clave de prueba oficial de Google reCAPTCHA v2.
// Reemplázala con tu propia Site Key en frontend/.env.
const SITE_KEY =
  import.meta.env.VITE_RECAPTCHA_SITE_KEY ||
  '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

const SCRIPT_ID = 'google-recaptcha-script';

export function RecaptchaWidget({ onToken }: { onToken: (token: string) => void }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetId = useRef<number | null>(null);
  const onTokenRef = useRef(onToken);

  useEffect(() => {
    onTokenRef.current = onToken;
  }, [onToken]);

  useEffect(() => {
    let cancelled = false;

    const render = () => {
      if (
        cancelled ||
        !containerRef.current ||
        !window.grecaptcha ||
        widgetId.current !== null
      ) {
        return;
      }

      window.grecaptcha.ready(() => {
        if (
          cancelled ||
          !containerRef.current ||
          !window.grecaptcha ||
          widgetId.current !== null
        ) {
          return;
        }

        widgetId.current = window.grecaptcha.render(containerRef.current, {
          sitekey: SITE_KEY,
          callback: (token: string) => onTokenRef.current(token),
          'expired-callback': () => onTokenRef.current(''),
          'error-callback': () => onTokenRef.current(''),
        });
      });
    };

    if (window.grecaptcha) {
      render();
    } else {
      const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
      if (existing) {
        existing.addEventListener('load', render);
      } else {
        const script = document.createElement('script');
        script.id = SCRIPT_ID;
        script.src = 'https://www.google.com/recaptcha/api.js?render=explicit&hl=es';
        script.async = true;
        script.defer = true;
        script.addEventListener('load', render);
        document.body.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
      existing?.removeEventListener('load', render);

      if (widgetId.current !== null && window.grecaptcha) {
        window.grecaptcha.reset(widgetId.current);
        widgetId.current = null;
      }

      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, []);

  return <div ref={containerRef} className="mt-2" />;
}
