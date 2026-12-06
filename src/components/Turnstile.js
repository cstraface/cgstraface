import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

// Cloudflare's always-pass test site key, used only in local dev when no real key is set.
const DEV_SITE_KEY = "1x00000000000000000000AA";
const SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
  (process.env.NODE_ENV === "development" ? DEV_SITE_KEY : "");

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let scriptPromise;

function loadScript() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = SCRIPT_SRC;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

/**
 * Renders the Cloudflare Turnstile check. Calls onToken(token) when it passes
 * and onToken("") when the token expires or errors. Parent can call ref.reset().
 */
const Turnstile = forwardRef(function Turnstile({ onToken }, ref) {
  const el = useRef(null);
  const widgetId = useRef(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useImperativeHandle(ref, () => ({
    reset() {
      onTokenRef.current("");
      if (window.turnstile && widgetId.current != null) window.turnstile.reset(widgetId.current);
    },
  }));

  useEffect(() => {
    let cancelled = false;
    if (!SITE_KEY) {
      console.error("NEXT_PUBLIC_TURNSTILE_SITE_KEY is not set.");
      return;
    }
    loadScript()
      .then(() => {
        if (cancelled || !el.current) return;
        widgetId.current = window.turnstile.render(el.current, {
          sitekey: SITE_KEY,
          theme: "light",
          callback: (token) => onTokenRef.current(token),
          "expired-callback": () => onTokenRef.current(""),
          "error-callback": () => onTokenRef.current(""),
        });
      })
      .catch(() => console.error("Could not load the Turnstile script."));
    return () => {
      cancelled = true;
      if (window.turnstile && widgetId.current != null) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, []);

  return <div ref={el} className="turnstile" />;
});

export default Turnstile;
