(() => {
  "use strict";

  const COLLECT_URL = "https://meridian-magazine.mich11388515.workers.dev/collect";
  const SESSION_KEY = "meridian_analytics_session_v1";
  const SITE_PREFIX = "/meridian-magazine/";

  function getSessionId() {
    try {
      let sessionId = sessionStorage.getItem(SESSION_KEY);
      if (!sessionId) {
        sessionId = crypto.randomUUID();
        sessionStorage.setItem(SESSION_KEY, sessionId);
      }
      return sessionId;
    } catch (error) {
      console.warn("Meridian analytics could not access session storage.", error);
      return crypto.randomUUID();
    }
  }

  function getReferrerHost() {
    if (!document.referrer) return "";
    try {
      const referrer = new URL(document.referrer);
      return referrer.origin === location.origin ? "" : referrer.hostname;
    } catch {
      return "";
    }
  }

  function getDevice() {
    const width = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
    if (width < 700) return "mobile";
    if (width < 1024) return "tablet";
    return "desktop";
  }

  function sendPageView() {
    const path = location.pathname;
    if (!path.startsWith(SITE_PREFIX) || path.includes("/admin/")) return;

    const payload = JSON.stringify({
      sessionId: getSessionId(),
      path,
      referrer: getReferrerHost(),
      device: getDevice()
    });

    if (navigator.sendBeacon && navigator.sendBeacon(COLLECT_URL, payload)) return;

    fetch(COLLECT_URL, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: payload
    }).then((response) => {
      if (!response.ok) {
        console.warn(`Meridian analytics returned HTTP ${response.status}.`);
      }
    }).catch((error) => {
      console.warn("Meridian analytics could not record a page view.", error);
    });
  }

  let lastPath = "";
  function trackPathChange() {
    if (location.pathname === lastPath) return;
    lastPath = location.pathname;
    sendPageView();
  }

  lastPath = location.pathname;
  sendPageView();
  window.addEventListener("popstate", trackPathChange);
  window.addEventListener("hashchange", trackPathChange);

  for (const method of ["pushState", "replaceState"]) {
    const original = history[method];
    history[method] = function (...args) {
      const result = original.apply(this, args);
      trackPathChange();
      return result;
    };
  }
})();
