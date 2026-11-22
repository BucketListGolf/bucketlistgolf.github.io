self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){d={body:e.data&&e.data.text()}}
 e.waitUntil(self.registration.showNotification(d.title||"🦃 L-Team Thanksgiving",{body:d.body||"Something changed in the app",icon:"https://uzcdgkmyaofhqxvwbisy.supabase.co/storage/v1/object/public/lteam-app/img/icon192.png",badge:"https://uzcdgkmyaofhqxvwbisy.supabase.co/storage/v1/object/public/lteam-app/img/icon192.png",tag:"lteam-"+Date.now(),data:{tab:d.tab||"sched"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const url="/thanksgiving/#"+(e.notification.data&&e.notification.data.tab||"sched");
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.includes("/thanksgiving")){c.navigate(url);return c.focus()}}return self.clients.openWindow(url)}))});
