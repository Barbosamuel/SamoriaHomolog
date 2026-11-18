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

  /* ===== institucional: menu, guias, contagem, números ===== */
  var burger=document.getElementById('burger');
  if(burger){
    var setOpen=function(o){hdr.classList.toggle('open',o);burger.setAttribute('aria-expanded',o?'true':'false');burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')};
    burger.addEventListener('click',function(){setOpen(!hdr.classList.contains('open'))});
    [].forEach.call(document.querySelectorAll('#nav a'),function(a){a.addEventListener('click',function(){setOpen(false)})});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){setOpen(false);closeDd()}});
  }
  var dd=document.querySelector('.nav-dd');
  function closeDd(){if(dd){dd.classList.remove('open');var b=dd.querySelector('button');if(b)b.setAttribute('aria-expanded','false')}}
  if(dd){
    var ddb=dd.querySelector('button');
    ddb.addEventListener('click',function(e){e.stopPropagation();var o=!dd.classList.contains('open');dd.classList.toggle('open',o);ddb.setAttribute('aria-expanded',o?'true':'false')});
    document.addEventListener('click',function(e){if(!dd.contains(e.target))closeDd()});
  }
  [].forEach.call(document.querySelectorAll('.sc'),function(el){
    el.addEventListener('pointermove',function(ev){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(ev.clientX-r.left)+'px');el.style.setProperty('--my',(ev.clientY-r.top)+'px')});
  });

  // contagem regressiva até uma data
  [].forEach.call(document.querySelectorAll('[data-countdown]'),function(el){
    var p=el.getAttribute('data-countdown').split('-').map(Number);
    var target=new Date(p[0],p[1]-1,p[2]),now=new Date();
    var today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
    var d=Math.round((target-today)/86400000);
    var fmt=el.getAttribute('data-fmt')||'num';
    if(fmt==='num')el.textContent=Math.max(d,0);
    else if(fmt==='tag')el.textContent=d>0?('Faltam '+d+(d===1?' dia':' dias')+' para 16/12/2026'):'Já em vigor desde 16/12/2026';
  });
  [].forEach.call(document.querySelectorAll('[data-today]'),function(el){
    var n=new Date();el.textContent=('0'+n.getDate()).slice(-2)+'/'+('0'+(n.getMonth()+1)).slice(-2)+'/'+n.getFullYear();
  });
  [].forEach.call(document.querySelectorAll('[data-year]'),function(el){el.textContent=new Date().getFullYear()});

  // números que sobem ao aparecer
  var cs=[].slice.call(document.querySelectorAll('[data-count]'));
  if(cs.length&&!rm&&'IntersectionObserver' in window){
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;cio.unobserve(e.target);
      var el=e.target,to=+el.getAttribute('data-count'),t0=performance.now(),dur=1700;
      (function step(t){var p=Math.min((t-t0)/dur,1),k=1-Math.pow(1-p,4);el.textContent=Math.round(to*k);if(p<1)requestAnimationFrame(step)})(t0);
    })},{threshold:.6});
    cs.forEach(function(el){cio.observe(el)});
  }

  // índice lateral dos serviços (destaca a seção visível)
  var svs=[].slice.call(document.querySelectorAll('.sv')),links=[].slice.call(document.querySelectorAll('.sv-nav a'));
  if(svs.length&&links.length&&'IntersectionObserver' in window){
    var sio=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)});
        var on=document.querySelector('.sv-nav a.on');if(on&&window.innerWidth<=920)on.scrollIntoView({block:'nearest',inline:'center'})}
    })},{rootMargin:'-30% 0px -60% 0px'});
    svs.forEach(function(s){sio.observe(s)});
  }

  // lista de passos marcáveis, com progresso guardado neste aparelho
  [].forEach.call(document.querySelectorAll('[data-steps]'),function(box){
    var key='afi-'+box.getAttribute('data-steps'),inputs=[].slice.call(box.querySelectorAll('input[type=checkbox]'));
    var txt=document.querySelector('[data-steps-txt="'+box.getAttribute('data-steps')+'"]'),fill=document.querySelector('[data-steps-fill="'+box.getAttribute('data-steps')+'"]');
    var saved=[];try{saved=JSON.parse(localStorage.getItem(key)||'[]')}catch(e){}
    inputs.forEach(function(i,n){i.checked=saved.indexOf(n)>-1;i.addEventListener('change',upd)});
    function upd(){
      var on=[];inputs.forEach(function(i,n){if(i.checked)on.push(n)});
      try{localStorage.setItem(key,JSON.stringify(on))}catch(e){}
      if(txt)txt.textContent=on.length+' de '+inputs.length+' passos';
      if(fill)fill.style.width=(on.length/inputs.length*100)+'%';
    }
    upd();
  });

  // abas simples
  [].forEach.call(document.querySelectorAll('[data-tabs]'),function(box){
    var btns=[].slice.call(box.querySelectorAll('[data-tab]')),panes=[].slice.call(box.querySelectorAll('.tp'));
    btns.forEach(function(b){b.addEventListener('click',function(){
      btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
      panes.forEach(function(p){p.classList.toggle('on',p.id===b.getAttribute('data-tab'))});
    })});
  });

  // contato: monta a mensagem e abre o WhatsApp
  var cf=document.getElementById('cform');
  if(cf){
    cf.addEventListener('submit',function(e){
      e.preventDefault();
      var g=function(id){var el=document.getElementById(id);return el?el.value.trim():''};
      var nome=g('cf-nome'),emp=g('cf-emp'),ass=g('cf-ass'),msg=g('cf-msg');
      var t='Olá! Vim pelo site da Aires & Fonseca.';
      if(nome)t+='\nNome: '+nome;
      if(emp)t+='\nEmpresa: '+emp;
      if(ass)t+='\nAssunto: '+ass;
      if(msg)t+='\n'+msg;
      var url='https://wa.me/5564981394288?text='+encodeURIComponent(t);
      var a=document.getElementById('cf-go');a.href=url;
      var ok=document.getElementById('cf-ok');ok.hidden=false;
      var w=null;try{w=window.open(url,'_blank','noopener')}catch(err){}
      ok.querySelector('span').textContent=w?'Abrimos o WhatsApp em outra aba com a sua mensagem pronta.':'Mensagem pronta. Toque no botão abaixo para abrir o WhatsApp.';
    });
  }
})();
