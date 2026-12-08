// MB BOATS: push only; no caching of customer records or login data.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
  let p={};try{p=event.data?.json()||{}}catch{}
  const count=Math.max(0,Number(p.badge_count)||0);
  event.waitUntil((async()=>{
    await self.registration.showNotification(String(p.title||'MB BOATS'),{
      body:String(p.body||'Du har fået en ny besked.'),
      icon:new URL('kunde-icon.svg',self.registration.scope).href,
      tag:p.notification_id?'mb-'+String(p.notification_id):'mb-boats',
      data:{url:new URL('index.v66.html',self.registration.scope).href}
    });
    try{if(count>0&&self.navigator.setAppBadge)await self.navigator.setAppBadge(count)}catch{}
  })());
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const target=new URL('index.v66.html',self.registration.scope).href;
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const existing=windows.find(c=>c.url.split(/[?#]/)[0]===target);
    if(existing)return existing.focus();
    return self.clients.openWindow(target);
  })());
});
