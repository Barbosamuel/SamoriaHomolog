(function(){
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els=[].slice.call(document.querySelectorAll('.rv'));
  function show(e){e.classList.add('in')}
  if(rm||!('IntersectionObserver' in window)){els.forEach(show)}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.08});
    els.forEach(function(e){io.observe(e)});
    setTimeout(function(){els.forEach(show)},4500);
  }

  var hdr=document.getElementById('hdr'),prog=document.getElementById('prog'),tick=false;
  function onScroll(){
    var y=window.scrollY||document.documentElement.scrollTop,h=document.documentElement.scrollHeight-window.innerHeight;
    hdr.classList.toggle('stuck',y>24);
    prog.style.transform='scaleX('+(h>0?Math.min(y/h,1):0)+')';
    tick=false;
  }
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
  onScroll();

  [].forEach.call(document.querySelectorAll('.svc'),function(el){
    el.addEventListener('pointermove',function(ev){
      var r=el.getBoundingClientRect();
      el.style.setProperty('--mx',(ev.clientX-r.left)+'px');
      el.style.setProperty('--my',(ev.clientY-r.top)+'px');
    });
  });

  var hero=document.querySelector('.hero'),artp=document.getElementById('artp');
  if(!rm&&hero&&artp&&matchMedia('(hover:hover)').matches){
    hero.addEventListener('pointermove',function(ev){
      var r=hero.getBoundingClientRect();
      var x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;
      artp.style.transform='translate('+(x*-14).toFixed(1)+'px,'+(y*-10).toFixed(1)+'px)';
    });
    hero.addEventListener('pointerleave',function(){artp.style.transform=''});
  }

  var btn=document.getElementById('copy'),msg=document.getElementById('okmsg'),fone=document.getElementById('fone');
  function say(t){msg.textContent=t;setTimeout(function(){msg.textContent=''},2400)}
  if(btn)btn.addEventListener('click',function(){
    var t='(64) 3411-0647';
    function fallback(){
      var r=document.createRange();r.selectNodeContents(fone);
      var s=getSelection();s.removeAllRanges();s.addRange(r);
      say('Número selecionado, é só copiar');
    }
    try{
      navigator.clipboard.writeText(t).then(function(){say('Número copiado')},fallback);
    }catch(e){fallback()}
  });
  var cnt=document.getElementById('cnt');
  if(cnt&&!rm&&'IntersectionObserver' in window){
    var to=+cnt.dataset.to,done=false;
    new IntersectionObserver(function(es,o){
      if(done||!es[0].isIntersecting)return;done=true;o.disconnect();
      var t0=performance.now(),dur=1800;
      (function step(t){
        var p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,4);
        cnt.textContent=Math.round(to*e);
        if(p<1)requestAnimationFrame(step);
      })(t0);
    },{threshold:.6}).observe(cnt);
  }
  var wa=document.getElementById('waBub'),waX=document.getElementById('waX');
  if(wa&&waX){
    var seen=false;try{seen=sessionStorage.getItem('waBub')==='1'}catch(e){}
    if(!seen){
      setTimeout(function(){wa.hidden=false},rm?600:4500);
      setTimeout(function(){wa.hidden=true},rm?600:4500+14000);
    }
    waX.addEventListener('click',function(){wa.hidden=true;try{sessionStorage.setItem('waBub','1')}catch(e){}});
  }
})();
