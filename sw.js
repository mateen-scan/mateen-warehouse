/* الواجهة تفتح من الجوال على طول. البيانات دايم من الشيت، ما تنحفظ هنا */
const C='mateen-warehouse-v34',X='mtn-cdn-1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mateen-warehouse-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=(n,r,x)=>{if(x.ok){const y=x.clone();caches.open(n).then(c=>c.put(r,y))}return x};
/* وقت نزول التحديث ممكن يوصل ملف قديم، فما نحفظه إلا إذا رقمه مطابق */
const app=async r=>{const c=await caches.open(C),h=await c.match(r);if(h)return h;const x=await fetch(r.url,{cache:'reload'});if(x.ok&&(await x.clone().text()).startsWith('const VER='+C.split('-v')[1]+';'))c.put(r,x.clone());return x};
/* ملفات الواجهة عليها رقم النسخة، فالمحفوظ منها يكفي */
const first=async(n,r,o)=>{const c=await caches.open(n);return await c.match(r)||keep(n,r,await fetch(r.url,o))};
/* الصفحة نفسها من النت، وإذا تأخر نفتح المحفوظة */
const page=async r=>{const p=new URL(r.url).pathname.includes('/warehouse')?'./warehouse/':'./',c=await caches.open(C),old=await c.match(p),net=fetch(p,{cache:'no-cache'}).then(x=>keep(C,p,x));
 if(!old)return net;net.catch(()=>{});return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),900))])};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(u.hostname))return e.respondWith(first(X,r));
 if(u.origin!==location.origin||u.pathname.endsWith('/sw.js'))return;
 if(r.mode==='navigate')return e.respondWith(page(r));
 if(u.pathname.endsWith('/assets/app.js'))return e.respondWith(app(r));
 if(u.pathname.includes('/assets/')||u.pathname.endsWith('.png'))return e.respondWith(first(C,r,{cache:'reload'}));
 e.respondWith(fetch(r).then(x=>keep(C,r,x)).catch(()=>caches.match(r).then(x=>x||Response.error())))});
