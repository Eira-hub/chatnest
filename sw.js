/* v46.15 这个 service worker 只为「能安装到桌面」而存在。
   浏览器给不给「安装」选项，条件之一是站点有带 fetch 处理器的 SW；
   但这里不做任何缓存——所有请求原样走网络，所以改版后不会出现旧页面，
   也不会出现「刷新还是上一版」这种事。 */
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', () => { /* 不拦截，交给浏览器默认处理 */ });
