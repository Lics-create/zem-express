(function(){
  var APP="ZEM EXPRESS 3D";
  var standalone=(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone===true;
  var want=/[?&]install=1\b/.test(location.search);
  var deferred=null;
  if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(function(){});});}
  function closeBox(){var b=document.getElementById('pwa-install-box');if(b)b.remove();}
  function show(){
    if(standalone||document.getElementById('pwa-install-box'))return;
    var b=document.createElement('div');b.id='pwa-install-box';
    b.style.cssText='position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.64);display:flex;align-items:flex-end;justify-content:center;padding:16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;box-sizing:border-box;';
    b.innerHTML='<div style="width:100%;max-width:420px;background:#fff;color:#17201b;border-radius:22px;padding:22px 20px 16px;box-shadow:0 18px 50px rgba(0,0,0,.38);text-align:center;box-sizing:border-box">'
      +'<img src="icons/icon-192.png" alt="" style="width:72px;height:72px;border-radius:18px;box-shadow:0 6px 18px rgba(0,0,0,.18)">'
      +'<h2 style="margin:12px 0 4px;font-size:21px;font-weight:800;color:#111">Installer '+APP+'</h2>'
      +'<p id="pwa-install-txt" style="margin:0 0 16px;font-size:14px;color:#555;line-height:1.45">L\'application s\'ajoute à ton écran d\'accueil et s\'ouvre en plein écran, comme une application.</p>'
      +'<button id="pwa-install-go" style="display:block;width:100%;border:0;border-radius:14px;padding:15px 16px;font-size:16px;font-weight:800;background:#8a6400;color:#fff;cursor:pointer">Installer maintenant</button>'
      +'<button id="pwa-install-no" style="display:block;width:100%;border:0;background:transparent;color:#777;font-size:14px;padding:12px;margin-top:4px;cursor:pointer">Plus tard</button>'
      +'<div id="pwa-install-help" style="display:none;text-align:left;font-size:13px;color:#444;line-height:1.5;margin-top:10px;background:#f5f5f5;border-radius:12px;padding:12px"></div></div>';
    document.body.appendChild(b);
    document.getElementById('pwa-install-no').onclick=closeBox;
    b.addEventListener('click',function(e){if(e.target===b)closeBox();});
    document.getElementById('pwa-install-go').onclick=function(){
      if(deferred){
        var p=deferred;deferred=null;
        try{p.prompt();}catch(e){}
        if(p.userChoice&&p.userChoice.then){p.userChoice.then(function(c){if(c&&c.outcome==='accepted'){closeBox();}else{var t=document.getElementById('pwa-install-txt');if(t)t.textContent="Installation annulée. Tu peux réessayer quand tu veux.";}}).catch(function(){});}
      }else{
        var h=document.getElementById('pwa-install-help');h.style.display='block';
        h.innerHTML='<b>Sur Android (Chrome) :</b> menu ⋮ en haut à droite → « Installer l\'application » ou « Ajouter à l\'écran d\'accueil ».<br><br><b>Sur iPhone (Safari) :</b> touche Partager ⬆️ → « Sur l\'écran d\'accueil » → Ajouter.';
        document.getElementById('pwa-install-txt').textContent="Le navigateur n\'a pas encore affiché sa fenêtre d\'installation. Utilise le menu ci-dessous :";
      }
    };
  }
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;if(want)show();});
  window.addEventListener('appinstalled',function(){closeBox();});
  if(want){var start=function(){setTimeout(show,900);};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();}
  window.pwaShowInstall=show;
})();