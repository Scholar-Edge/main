(function(){var z=100;try{z=+localStorage.getItem('sp_fz')||100}catch(e){}function ap(){document.documentElement.style.fontSize=z+'%'}window.fz=function(d){z=Math.max(85,Math.min(150,z+d*12));ap();try{localStorage.setItem('sp_fz',z)}catch(e){}};ap()})();

/* installable app: register the service worker and keep the install prompt for the Install button */
(function(){if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__bip=e;var b=document.getElementById('instnow');if(b)b.hidden=false})})();
