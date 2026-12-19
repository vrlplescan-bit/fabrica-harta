// Fabrica (Viorel, 16 dec. 2026): doar notificările. Nu ține nimic în cache: site-ul se încarcă mereu proaspăt.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch {
    d = { text: e.data ? e.data.text() : "" };
  }
  const optiuni = {
    body: d.text || "",
    icon: "icon-192.png",
    badge: "icon-192.png",
    data: { url: d.url || "./?prototip=pivnita-noua" },
  };
  if (d.tag) optiuni.tag = d.tag;
  e.waitUntil(self.registration.showNotification(d.titlu || "Fabrica", optiuni));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./?prototip=pivnita-noua", self.registration.scope).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((ferestre) => {
      for (const f of ferestre) if (f.url.startsWith(self.registration.scope) && "focus" in f) return f.focus();
      return self.clients.openWindow(url);
    }),
  );
});
