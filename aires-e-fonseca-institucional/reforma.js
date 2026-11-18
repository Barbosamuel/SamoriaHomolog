(function(){
  'use strict';
  var $=function(id){return document.getElementById(id)};
  var brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
  var pct=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2});
  function money(v){return brl.format(v)}
  function parseMoney(s){
    s=String(s||'').replace(/[^\d.,]/g,'');if(!s)return 0;
    if(s.indexOf(',')>-1)s=s.replace(/\./g,'').replace(',','.');
    else if((s.match(/\./g)||[]).length>1)s=s.replace(/\./g,'');
    else if(/\.\d{3}$/.test(s))s=s.replace('.','');
    var n=parseFloat(s);return isFinite(n)?n:0;
  }

  /* ---------- Linha do tempo 2026–2033 ---------- */
  var Y={
    2026:{t:'Ano de teste',p:'A nota fiscal passa a trazer CBS (0,9%) e IBS (0,1%) em fase de teste. Para quem cumpre as obrigações acessórias, não há custo a mais: o valor é compensado no PIS e na Cofins. Os prazos dos documentos fiscais eletrônicos têm sido ajustados por atos da Receita Federal e do Comitê Gestor do IBS, então confirme com o seu contador.',pc:100,ic:100,cbs:'Teste · 0,9%',ibs:'Teste · 0,1%',cw:6,iw:2},
    2027:{t:'A CBS começa para valer',p:'PIS e Cofins saem e entra a CBS. O IPI é zerado (exceto produtos que concorrem com a Zona Franca de Manaus). O Imposto Seletivo está previsto para começar. A alíquota de referência da CBS será fixada pelo Senado até 15/12/2026; o TCU calculou 11,3%.',pc:0,ic:100,cbs:'Alíquota cheia',ibs:'Simbólico · 0,1%',cw:100,iw:2},
    2028:{t:'Mesmo modelo de 2027',p:'Segue a CBS no lugar de PIS e Cofins. O IBS ainda é simbólico, em 0,1%, e ICMS e ISS continuam com 100% do que são hoje.',pc:0,ic:100,cbs:'Alíquota cheia',ibs:'Simbólico · 0,1%',cw:100,iw:2},
    2029:{t:'O IBS começa a crescer',p:'ICMS e ISS caem para 90% do que são hoje, e o IBS passa a cobrir os outros 10%. É o primeiro ano em que estados e municípios sentem a troca.',pc:0,ic:90,cbs:'Alíquota cheia',ibs:'10% do IBS',cw:100,iw:10},
    2030:{t:'ICMS e ISS a 80%',p:'A transição avança: ICMS e ISS a 80% e IBS a 20% da alíquota final.',pc:0,ic:80,cbs:'Alíquota cheia',ibs:'20% do IBS',cw:100,iw:20},
    2031:{t:'ICMS e ISS a 70%',p:'ICMS e ISS a 70% e IBS a 30%. Empresas com operação em vários estados sentem mais a mudança para o modelo de cobrança no destino.',pc:0,ic:70,cbs:'Alíquota cheia',ibs:'30% do IBS',cw:100,iw:30},
    2032:{t:'ICMS e ISS a 60%',p:'Última etapa antes do modelo completo: ICMS e ISS a 60% e IBS a 40%.',pc:0,ic:60,cbs:'Alíquota cheia',ibs:'40% do IBS',cw:100,iw:40},
    2033:{t:'Novo modelo completo',p:'ICMS e ISS deixam de existir. O consumo passa a ser tributado por CBS e IBS (mais o Imposto Seletivo, quando for o caso), com cobrança no destino e crédito amplo.',pc:0,ic:0,cbs:'Alíquota cheia',ibs:'IBS pleno',cw:100,iw:100}
  };
  var yb=$('yr-tabs');
  if(yb){
    var yrs=Object.keys(Y);
    var cur=2027;
    yrs.forEach(function(y){
      var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=y;b.setAttribute('aria-selected',+y===cur?'true':'false');
      b.addEventListener('click',function(){cur=+y;show()});yb.appendChild(b);
    });
    var show=function(){
      var d=Y[cur];
      [].forEach.call(yb.children,function(b){b.setAttribute('aria-selected',+b.textContent===cur?'true':'false')});
      $('yr-t').textContent=cur+': '+d.t;$('yr-p').textContent=d.p;
      function set(id,w,v){$(id).style.setProperty('--w',w+'%');$(id+'v').textContent=v}
      set('b-pc',d.pc,d.pc+'%');set('b-ic',d.ic,d.ic+'%');
      $('b-cbs').style.setProperty('--w',d.cw+'%');$('b-cbsv').textContent=d.cbs;
      $('b-ibs').style.setProperty('--w',d.iw+'%');$('b-ibsv').textContent=d.ibs;
    };
    show();
  }

  /* ---------- Como o tributo passa de mão em mão ---------- */
  var ra=$('ch-rate');
  if(ra){
    var ins=[$('ch-1'),$('ch-2'),$('ch-3')];
    var f=function(){
      var r=(+ra.value)/100,vals=ins.map(function(i){return parseMoney(i.value)});
      $('ch-ratev').textContent=pct.format(+ra.value)+'%';
      var prev=0,totalPay=0,cum=0;
      vals.forEach(function(v,k){
        var tax=v*r,cred=prev,pay=tax-cred;prev=tax;totalPay+=pay;cum+=tax;
        $('s'+k+'-v').textContent=money(v);$('s'+k+'-t').textContent=money(tax);$('s'+k+'-c').textContent=money(cred);
        var pe=$('s'+k+'-p');pe.textContent=pay<0?('saldo credor '+money(-pay)):money(pay);
        var denom=tax||1,cw=Math.min(cred/denom,1)*100;
        $('s'+k+'-bc').style.width=(tax?cw:0)+'%';$('s'+k+'-bp').style.width=(tax?100-cw:0)+'%';
      });
      $('cmp-a').textContent=money(totalPay);
      $('cmp-b').textContent=money(cum);
      var last=vals[2]||0;
      $('cmp-as').textContent=last?('Equivale a '+pct.format(totalPay/last*100)+'% do preço final, a mesma alíquota.'):'Informe os valores de venda.';
      $('cmp-bs').textContent=last?('Equivale a '+pct.format(cum/last*100)+'% do preço final: o tributo se acumula a cada etapa.'):'';
    };
    ra.addEventListener('input',f);ins.forEach(function(i){i.addEventListener('input',f)});
    $('ch-1').value='200,00';$('ch-2').value='400,00';$('ch-3').value='600,00';f();
  }

  /* ---------- Calculadora de CBS e IBS ---------- */
  var sc=$('c-cen');
  if(sc){
    var STD=27.91;
    var rates={cbs27:11.3,pad:STD,r30:STD*0.7,r40:STD*0.6,r50:STD*0.5,r60:STD*0.4,r70:STD*0.3,r80:STD*0.2,zero:0};
    var vi=$('c-val'),md=$('c-modo'),cp=$('c-comp'),pr=$('c-pers'),pw=$('c-pwrap');
    var g=function(){
      var key=sc.value,rate=key==='pers'?(parseFloat(String(pr.value).replace(',','.'))||0):rates[key];
      pw.hidden=key!=='pers';
      var v=parseMoney(vi.value),comp=parseMoney(cp.value),r=rate/100;
      var base=md.value==='com'?v/(1+r):v;
      var tax=base*r,total=base+tax,cred=comp*r,pay=tax-cred;
      $('o-rate').textContent=pct.format(rate)+'%';
      $('o-base').textContent=money(base);$('o-tax').textContent=money(tax);$('o-total').textContent=money(total);
      $('o-cred').textContent=money(cred);
      var po=$('o-pay'),lb=$('o-paylab');
      if(pay>=0){po.textContent=money(pay);lb.textContent='Imposto a recolher (estimativa)'}else{po.textContent=money(-pay);lb.textContent='Saldo credor (estimativa)'}
      $('o-carga').textContent=base?pct.format(pay/base*100)+'% da venda sem imposto':'—';
    };
    [sc,vi,md,cp,pr].forEach(function(e){e.addEventListener('input',g);e.addEventListener('change',g)});
    vi.value='10.000,00';cp.value='4.000,00';pr.value='27,91';g();
  }
})();
