// Only here so the game may show a notification when a friend invites you. It caches nothing.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{e.notification.close();const c=e.notification.data?.code||'';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const w of l){w.postMessage({t:'join',code:c});return w.focus()}return self.clients.openWindow('./'+(c?'?code='+c:''))}))});
