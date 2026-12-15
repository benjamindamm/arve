const protocol = { protocol: 'arve-extension', version: 1 };
const parentOrigins = new Set([
  location.origin,
  'http://127.0.0.1:3010',
  'http://localhost:3010',
  'http://arve-cms:3010',
]);
if (document.referrer) parentOrigins.add(new URL(document.referrer).origin);

if (parent !== window) {
  const announce = () => {
    for (const origin of parentOrigins) parent.postMessage({ ...protocol, type: 'ready' }, origin);
  };
  const retry = window.setInterval(announce, 400);
  window.addEventListener('pagehide', () => window.clearInterval(retry), { once: true });
  window.addEventListener('message', function onInit(event) {
    if (event.source !== parent || !parentOrigins.has(event.origin)) return;
    const { data, origin } = event;
    if (data?.protocol !== protocol.protocol || data.version !== protocol.version ||
        data.type !== 'init' || typeof data.instanceId !== 'string' || !data.instanceId) return;
    window.removeEventListener('message', onInit);
    window.clearInterval(retry);
    const main = document.querySelector('main');
    const report = () => parent.postMessage({
      ...protocol,
      type: 'height',
      instanceId: data.instanceId,
      height: Math.ceil(main.getBoundingClientRect().height) + 2,
    }, origin);
    const observer = new ResizeObserver(report);
    observer.observe(main);
    report();
  });
  announce();
}
