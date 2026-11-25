/* install page: highlights the steps for this device and offers a one-tap install where the browser allows it */
(function(){var u=navigator.userAgent||'',t=navigator.maxTouchPoints||0,id=/iPad/.test(u)||(/Macintosh/.test(u)&&t>1)?'ios':/iPhone|iPod/.test(u)?'ios':/Android/.test(u)?'android':/Mac/.test(u)?'mac':/Win/.test(u)?'windows':'';
var e=document.getElementById('s-'+id);if(e){e.classList.add('you');var h=e.querySelector('h2');if(h)h.insertAdjacentHTML('beforeend',' <span class="yb">Your device</span>')}
var st=navigator.standalone||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches),n=document.getElementById('instmsg');if(st&&n)n.textContent='You are already using the installed app.';
var b=document.getElementById('instnow');if(b){if(window.__bip)b.hidden=false;b.addEventListener('click',function(){var p=window.__bip;if(!p)return;p.prompt();p.userChoice.then(function(){window.__bip=null;b.hidden=true}).catch(function(){})})}})();
