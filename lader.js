// Holt den Schlüssel aus dem Link (Teil nach #, wird nie an den Server gesendet), entschlüsselt die App und startet sie.
(async()=>{
 const b=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const K='backstube-key',zu=t=>{if(t)document.getElementById('zuT').textContent=t;document.getElementById('zu').hidden=false};
 let k=location.hash.slice(1),alt='';try{alt=localStorage.getItem(K)||''}catch(e){}
 const probe=async x=>{const d=new Uint8Array(await (await fetch('inhalt.bin')).arrayBuffer());
  const key=await crypto.subtle.importKey('raw',b(x),'AES-GCM',false,['decrypt']);
  return crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},key,d.slice(12))};
 let code=null;for(const x of [k,alt].filter(Boolean)){try{code=await probe(x);k=x;break}catch(e){}}
 if(!code)return zu(navigator.onLine?'':'Du bist offline. Öffne den Link einmal mit Internet.');
 try{localStorage.setItem(K,k)}catch(e){}
 if(location.hash)history.replaceState(null,'',location.pathname+location.search);
 const s=document.createElement('script');s.src=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));document.body.append(s);
 if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
