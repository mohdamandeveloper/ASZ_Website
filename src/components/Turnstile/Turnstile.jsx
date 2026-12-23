import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

const Turnstile = forwardRef(({ siteKey, theme = 'auto', onTokenChange }, ref) => {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const callbackRef = useRef(onTokenChange);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    callbackRef.current = onTokenChange;
  }, [onTokenChange]);

  const reset = () => {
    if (widgetIdRef.current && window.turnstile) window.turnstile.reset(widgetIdRef.current);
    callbackRef.current(null);
  };

  useImperativeHandle(ref, () => ({ reset }));

  useEffect(() => {
    let cancelled = false;
    let retryTimer;

    const render = () => {
      if (cancelled || !containerRef.current) return;
      if (!window.turnstile) {
        retryTimer = window.setTimeout(render, 100);
        return;
      }

      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme,
        callback: (token) => callbackRef.current(token),
        'expired-callback': () => callbackRef.current(null),
        'error-callback': () => {
          callbackRef.current(null);
          setLoadError(true);
        },
      });
    };

    render();
    return () => {
      cancelled = true;
      window.clearTimeout(retryTimer);
      if (widgetIdRef.current && window.turnstile) window.turnstile.remove(widgetIdRef.current);
      widgetIdRef.current = null;
    };
  }, [siteKey, theme]);

  return (
    <div className="turnstile" aria-live="polite">
      <div ref={containerRef} />
      {loadError && <p className="turnstile__error">Captcha could not be loaded. Please refresh and try again.</p>}
    </div>
  );
});

Turnstile.displayName = 'Turnstile';

export default Turnstile;
