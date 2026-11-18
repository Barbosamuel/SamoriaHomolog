(function(){
  'use strict';
  var $=function(id){return document.getElementById(id)};
  var brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
  function fmtH(min){var h=Math.floor(min/60),m=Math.round(min%60);return m?(h+'h'+('0'+m).slice(-2)):(h+'h')}
  function parseMoney(s){
    s=String(s||'').replace(/[^\d.,]/g,'');
    if(!s)return 0;
    if(s.indexOf(',')>-1)s=s.replace(/\./g,'').replace(',','.');
    else if((s.match(/\./g)||[]).length>1)s=s.replace(/\./g,'');
    else if(/\.\d{3}$/.test(s))s=s.replace('.','');
    var n=parseFloat(s);return isFinite(n)?n:0;
  }

  /* ---------- Monte uma semana ---------- */
  var names=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
  var state=['full','full','full','full','full','half','off'];
  var wk=$('week');
  var presets={
    hoje:{s:['full','full','full','full','full','half','off'],h:480},
    ideal:{s:['full','full','full','full','full','off','off'],h:480},
    t24:{s:['full','full','full','full','full','off','off'],h:504},
    sep:{s:['full','full','off','full','full','full','off'],h:480}
  };
  var dayMin=480;
  function renderWeek(){
    if(!wk)return;
    wk.innerHTML='';
    state.forEach(function(s,i){
      var b=document.createElement('button');b.type='button';b.className='dayb';b.setAttribute('data-s',s);
      var lab=s==='full'?fmtH(dayMin):(s==='half'?'4h':'folga');
      b.innerHTML='<small>'+names[i]+'</small><b>'+(s==='off'?'—':lab)+'</b><em>'+(s==='full'?'dia inteiro':(s==='half'?'meio período':'folga'))+'</em>';
      b.setAttribute('aria-label',names[i]+': '+(s==='full'?'dia inteiro de '+fmtH(dayMin):(s==='half'?'meio período de 4 horas':'folga'))+'. Toque para alterar.');
      b.addEventListener('click',function(){state[i]=s==='off'?'full':(s==='full'?'half':'off');renderWeek();calc()});
      wk.appendChild(b);
    });
  }
  function calc(){
    var off=0,full=0,half=0;
    state.forEach(function(s){if(s==='off')off++;else if(s==='full')full++;else half++});
    var total=full*dayMin+half*240,work=full+half;
    $('t-off').textContent=off;$('t-work').textContent=work;$('t-h').textContent=fmtH(total);
    function stage(id,limitMin,dayLimit,label){
      var box=$(id),issues=[],notes=[];
      if(off<2)issues.push('Tem '+off+(off===1?' folga inteira':' folgas inteiras')+'. A regra pede 2 folgas inteiras por semana (o meio período conta como dia de trabalho).');
      if(total>limitMin)issues.push(fmtH(total)+' na semana passam do máximo de '+fmtH(limitMin)+'. Faltam reduzir '+fmtH(total-limitMin)+'.');
      if(full&&dayMin>dayLimit)issues.push('Dia de '+fmtH(dayMin)+' passa do limite diário de '+fmtH(dayLimit)+'.');
      if(!issues.length&&full&&dayMin>480)notes.push('Dia de 8h24 vale só na transição: por convenção ou acordo coletivo ou, sem acordo, pela liminar do STF de 12/11/2026 (sem hora extra pelos 24 minutos, até 15/12/2027). A liminar ainda será analisada pelo Plenário.');
      if(!issues.length&&off>=2)notes.push('As duas folgas podem ser juntas ou separadas; uma delas deve ser, de preferência, no domingo.');
      var ok=!issues.length;
      box.className='res '+(ok?'good':'bad');
      box.querySelector('.pill').className='pill '+(ok?'ok':'warn');
      box.querySelector('.pill').textContent=ok?'Dentro da regra':'Precisa ajustar';
      var ul=box.querySelector('ul');ul.innerHTML='';
      (ok?notes:issues.concat([])).forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li)});
      if(!ok&&!issues.length){}
    }
    stage('r1',42*60,504,'1ª');
    stage('r2',40*60,480,'2ª');
  }
  var sel=$('dayh');
  if(sel){sel.addEventListener('change',function(){dayMin=+sel.value;renderWeek();calc()})}
  [].forEach.call(document.querySelectorAll('[data-preset]'),function(b){
    b.addEventListener('click',function(){
      var p=presets[b.getAttribute('data-preset')];state=p.s.slice();dayMin=p.h;if(sel)sel.value=String(p.h);
      [].forEach.call(document.querySelectorAll('[data-preset]'),function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
      renderWeek();calc();
    });
  });
  renderWeek();calc();

  /* ---------- Valor da hora ---------- */
  var sal=$('sal'),hor=$('horista'),com=$('comis');
  var plans=[{h:44,d:220},{h:42,d:210},{h:40,d:200}];
  function money(v){return brl.format(v)}
  function calcHora(){
    var s=parseMoney(sal.value),base=s/220;
    plans.forEach(function(p,i){
      var v=s/p.d;
      $('vh'+i).textContent=s?money(v):'—';
      $('he'+i).textContent=s?money(v*1.5):'—';
      var el=$('df'+i);
      if(i===0){el.textContent='—';el.className=''}
      else{el.textContent=s?('+ '+money(v-base)):'—';el.className=s?'up':''}
    });
    var out=$('hora-ex');
    if(s){
      out.textContent='Com salário de '+money(s)+', a hora vale '+money(s/220)+' com 44 horas, '+money(s/210)+' com 42 horas e '+money(s/200)+' com 40 horas. O salário mensal continua '+money(s)+'.';
    }else out.textContent='Digite um salário para ver o valor da hora em cada etapa.';
  }
  function calcHorista(){
    var h=parseMoney(hor.value),mes=h*220;
    $('hz-mes').textContent=h?money(mes):'—';
    $('hz-42').textContent=h?money(mes/210):'—';
    $('hz-40').textContent=h?money(mes/200):'—';
  }
  function calcDsr(){
    var c=parseMoney(com.value);
    var a=c/24*4,b=c/20*8;
    $('dsr61').textContent=c?money(a):'—';
    $('dsr52').textContent=c?money(b):'—';
    $('dsrdf').textContent=c?('+ '+money(b-a)):'—';
  }
  if(sal){sal.addEventListener('input',calcHora);sal.value='2.200,00';calcHora()}
  if(hor){hor.addEventListener('input',calcHorista);hor.value='10,00';calcHorista()}
  if(com){com.addEventListener('input',calcDsr);com.value='1.200,00';calcDsr()}

  /* ---------- Diagnóstico ---------- */
  var q={a:null,b:null};
  function diag(){
    var r=$('dg-r'),t=$('dg-t');
    if(q.a===null||q.b===null){r.className='res';r.querySelector('.pill').className='pill info';r.querySelector('.pill').textContent='Responda as duas';t.textContent='Toque em Sim ou Não nas duas perguntas.';return}
    var muda=q.a||q.b,parts=[];
    if(q.a)parts.push('Esse funcionário passa a ter 2 folgas inteiras por semana.');
    if(q.b)parts.push('As horas semanais precisam cair para 42 (a partir de 16/12/2026) e depois 40 (a partir de 16/12/2027), sem redução de salário.');
    if(!muda)parts.push('As folgas e as horas podem continuar como estão, mas vale conferir convenção coletiva e controle de ponto.');
    r.className='res '+(muda?'bad':'good');
    r.querySelector('.pill').className='pill '+(muda?'warn':'ok');
    r.querySelector('.pill').textContent=muda?'A escala muda':'Sem mudança prevista';
    t.textContent=parts.join(' ');
  }
  [].forEach.call(document.querySelectorAll('[data-q]'),function(b){
    b.addEventListener('click',function(){
      var k=b.getAttribute('data-q'),v=b.getAttribute('data-v')==='1';q[k]=v;
      [].forEach.call(document.querySelectorAll('[data-q="'+k+'"]'),function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
      diag();
    });
  });
  diag();
})();
