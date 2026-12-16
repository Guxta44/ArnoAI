/* Interações do redesign Arno AI: barra de progresso e aviso de download no celular */
(function(){
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const progress=document.createElement('div');progress.className='arno-scroll-progress';progress.setAttribute('aria-hidden','true');document.body.appendChild(progress);
 let ticking=false;
 function update(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform='scaleX('+ (max>0?Math.min(1,Math.max(0,window.scrollY/max)):0)+')';ticking=false}
 window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true}},{passive:true});update();
})();

/* Fase 1: no celular, avisar que o download é para Windows (com opção de baixar mesmo assim) */
(function(){
 var coarse=window.matchMedia('(pointer: coarse)').matches;
 var small=window.innerWidth<768;
 var mobileUA=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
 if(!(coarse&&(small||mobileUA)))return;
 document.querySelectorAll('a[href*="ArnoAI.exe"]').forEach(function(link){
  link.addEventListener('click',function(e){
   e.preventDefault();
   var prev=document.activeElement;
   var backdrop=document.createElement('div');backdrop.className='arno-dlg-backdrop';
   backdrop.innerHTML='<div class="arno-dlg" role="dialog" aria-modal="true" aria-labelledby="arnoDlgTitle">'
    +'<h2 id="arnoDlgTitle">Você está no celular</h2>'
    +'<p>O Arno AI está disponível para <strong>Windows</strong>. Abra esta página no computador para instalar. A versão Android está em desenvolvimento e o iPhone consta como em breve (sem data anunciada).</p>'
    +'<div class="arno-dlg-actions">'
    +'<button type="button" class="btn btn-outline" data-close>Entendi</button>'
    +'<a class="btn btn-primary" data-go>Baixar mesmo assim</a>'
    +'</div></div>';
   var go=backdrop.querySelector('[data-go]');
   go.href=link.href; go.setAttribute('download','ArnoAI.exe');
   document.body.appendChild(backdrop);
   var closeBtn=backdrop.querySelector('[data-close]');
   function close(){ backdrop.remove(); document.removeEventListener('keydown',onKey); if(prev&&prev.focus)prev.focus(); }
   function onKey(ev){ if(ev.key==='Escape')close(); }
   document.addEventListener('keydown',onKey);
   closeBtn.addEventListener('click',close);
   go.addEventListener('click',function(){ setTimeout(close,0); });
   backdrop.addEventListener('click',function(ev){ if(ev.target===backdrop)close(); });
   closeBtn.focus();
  });
 });
})();
