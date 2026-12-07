/* ТингТаун · компас — бегунок прокрутки листа раздела. Общий для компьютера и телефона.
   На правой полосе орнамента лежит бумажная ленточка-путь: сверху «С» (начало листа), снизу «Ю» (конец).
   Пройденная часть пути прочерчена чернилами, впереди — пунктир. Засечки-вехи — главы листа
   (заголовки с атрибутом data-mile) — светлые эллипсы; клик переносит к главе. Названий глав компас не показывает: не мешает читать.
   Компас можно тянуть мышью или пальцем, клик по пути переносит в это место,
   с клавиатуры — стрелки, PageUp/PageDown, Home/End.
   Подключение: TTCompass.attach({sheet: лист, rail: полоса, knob: 34, touch: false}) → {refresh()} */
(function(){
  var SVG = '<svg viewBox="-15 -15 30 30" aria-hidden="true"><circle r="12.5" fill="#efdcb8" stroke="#3a2414" stroke-width="1.4"/>'+
    '<circle r="9.6" fill="none" stroke="#3a2414" stroke-width=".5" stroke-dasharray="1 1.6"/>'+
    '<path d="M0 -11 L3 0 L0 11 L-3 0 Z" fill="#3a2414"/><path d="M0 -11 L3 0 L-3 0 Z" fill="#a24a32"/>'+
    '<path d="M-11 0 L0 -2.4 L11 0 L0 2.4 Z" fill="none" stroke="#3a2414" stroke-width="1"/>'+
    '<circle r="1.6" fill="#efdcb8" stroke="#3a2414"/></svg>';

  var reduce=false; try{reduce=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
  function hinted(){try{return sessionStorage.getItem('ttcDragged')==='1'}catch(e){return false}}
  function setHinted(){try{sessionStorage.setItem('ttcDragged','1')}catch(e){}}

  function attach(o){
    var sheet=o.sheet, rail=o.rail, K=o.knob||34, touch=!!o.touch;
    var end=o.end||Math.round(K*.66);
    rail.innerHTML='';
    var root=document.createElement('div'); root.className='ttc';
    root.style.setProperty('--ttc-knob',K+'px'); root.style.setProperty('--ttc-end',end+'px');
    if(o.ribbon) root.style.setProperty('--ttc-rib',o.ribbon+'px');
    if(o.labelSize) root.style.setProperty('--ttc-lfs',o.labelSize+'px');
    if(touch){root.style.setProperty('--ttc-hit','32px');root.style.setProperty('--ttc-ew','17px');root.style.setProperty('--ttc-eh','10px')}
    root.innerHTML='<div class="ttc__ribbon"><div class="ttc__path"></div><div class="ttc__done"></div></div>'+
      '<div class="ttc__end" data-end="n">С</div><div class="ttc__end" data-end="s">Ю</div>'+
      '<div class="ttc__miles"></div>'+
      '<div class="ttc__knob" role="scrollbar" tabindex="0" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Компас: прокрутка страницы. Тяните или нажимайте стрелки">'+SVG+'</div>'+
      '<div class="ttc__label" aria-hidden="true"></div>';
    rail.appendChild(root);
    if(sheet.id) root.querySelector('.ttc__knob').setAttribute('aria-controls',sheet.id);
    var rib=root.querySelector('.ttc__ribbon'), done=root.querySelector('.ttc__done'), knob=root.querySelector('.ttc__knob'),
        lab=root.querySelector('.ttc__label'), milesBox=root.querySelector('.ttc__miles'),
        eN=root.querySelector('[data-end=n]'), eS=root.querySelector('[data-end=s]');
    if(o.paper) root.style.setProperty('--ttc-paper','url('+o.paper+')');
    var READ=o.read||24; // «линия чтения»: глава считается открытой, когда её заголовок подошёл к верху листа
    var T=0,L=1,max=0,miles=[],drag=null,labTimer=0,hoverKnob=false;

    function prog(){return max>0?Math.min(1,Math.max(0,sheet.scrollTop/max)):0}
    function yOf(p){return T+p*L}
    function showLabel(text,y,ms){
      clearTimeout(labTimer);
      if(!text){lab.classList.remove('ttc__label--on');return}
      lab.textContent=text; lab.style.top=y+'px'; lab.classList.add('ttc__label--on');
      if(ms) labTimer=setTimeout(function(){lab.classList.remove('ttc__label--on')},ms);
    }
    function chapterAt(){var t='',st=sheet.scrollTop+2;for(var i=0;i<miles.length;i++){if(miles[i].top<=st||(st>=max-2&&miles[i].p>=1))t=miles[i].t}return t}
    function draw(){
      var p=prog(), y=yOf(p);
      knob.style.top=y+'px'; done.style.height=y+'px';
      knob.setAttribute('aria-valuenow',Math.round(p*100));
      var st=sheet.scrollTop+2;miles.forEach(function(m){m.el.classList.toggle('ttc__mile--done',m.top<=st||(st>=max-2&&m.p>=1))});
      if(hoverKnob) lab.style.top=y+'px';
    }
    function refresh(){
      var H=rail.clientHeight, SH=sheet.scrollHeight; max=Math.max(0,SH-sheet.clientHeight);
      // путь компаса — между «С» и «Ю», компас в начале и в конце встаёт сразу под «С» и над «Ю»
      var gap=end+3+K/2; T=gap; L=Math.max(1,H-2*gap);
      rib.style.top='0px'; rib.style.height=H+'px';
      eN.style.top=(end/2+1)+'px'; eS.style.top=(H-end/2-1)+'px';
      root.classList.toggle('ttc--idle',max<8);
      // вехи — заголовки листа, помеченные data-mile
      milesBox.innerHTML=''; miles=[];
      if(max>=8){
        var top0=sheet.getBoundingClientRect().top-sheet.scrollTop;
        // веха стоит там, где окажется компас, когда эта глава встанет наверх листа (чуть ниже верхнего края):
        // клик по вехе ставит главу наверх, и компас встаёт ровно на веху.
        // Последние главы, которые наверх уже не поднимаются (лист кончился), собираются у «Ю» с шагом 18 px.
        var list=[];
        [].forEach.call(sheet.querySelectorAll('[data-mile]'),function(h){
          var top=Math.max(0,h.getBoundingClientRect().top-top0-READ);
          list.push({t:h.getAttribute('data-mile')||h.textContent.trim(),top:Math.min(max,top),p:Math.min(1,top/max)});
        });
        var GAP=touch?22:18;
        for(var i=list.length-1;i>=0;i--){list[i].y=yOf(list[i].p);
          if(i<list.length-1&&list[i].y>list[i+1].y-GAP) list[i].y=list[i+1].y-GAP}
        list.forEach(function(m,i){
          if(m.y<T-2) return; // не помещается выше начала пути — пропускаем
          var b=document.createElement('button'); b.type='button'; b.className='ttc__mile';
          b.setAttribute('aria-label','Перейти к главе: '+m.t); b.style.top=m.y+'px';
          // подсказка мышью — только для мыши; на телефоне название показывается после касания
          b.addEventListener('click',function(e){e.stopPropagation();go(m.top,true)});
          b.addEventListener('pointerdown',function(e){e.stopPropagation()});
          milesBox.appendChild(b); miles.push({p:m.p,top:m.top,t:m.t,el:b});
        });
      }
      if(!drag) showLabel(''); // новое содержимое листа — старая подпись больше не к месту
      draw();
    }
    function go(top,smooth){
      top=Math.min(max,Math.max(0,top));
      if(smooth&&!reduce&&sheet.scrollTo) sheet.scrollTo({top:top,behavior:'smooth'}); else sheet.scrollTop=top;
    }
    function pOfEvent(e){var r=rail.getBoundingClientRect();return (e.clientY-r.top-T)/L}

    // тянуть компас
    knob.addEventListener('pointerdown',function(e){
      if(max<8) return; e.preventDefault(); e.stopPropagation();
      try{knob.setPointerCapture(e.pointerId)}catch(_){}
      drag={id:e.pointerId,dy:pOfEvent(e)-prog()}; root.classList.add('ttc--drag'); showLabel(''); setHinted(); draw();
    });
    knob.addEventListener('pointermove',function(e){
      if(!drag||e.pointerId!==drag.id) return;
      sheet.scrollTop=Math.min(1,Math.max(0,pOfEvent(e)-drag.dy))*max; draw();
    });
    function stop(e){
      if(!drag||(e&&e.pointerId!==drag.id)) return;
      drag=null; root.classList.remove('ttc--drag'); setHinted();
      showLabel(''); draw();
    }
    knob.addEventListener('pointerup',stop); knob.addEventListener('pointercancel',stop);
    knob.addEventListener('lostpointercapture',stop);
    // наведение: подпись «тяните», пока человек ни разу не потянул
    knob.addEventListener('mouseenter',function(){hoverKnob=true;if(!drag&&max>=8){if(!hinted())showLabel('тяните',yOf(prog()))}});
    knob.addEventListener('mouseleave',function(){hoverKnob=false;if(!drag)showLabel('')});
    // клик по пути — перенести в это место
    root.addEventListener('pointerdown',function(e){
      if(max<8||e.target===knob||knob.contains(e.target)) return;
      go(Math.min(1,Math.max(0,pOfEvent(e)))*max,true);
    });
    // клавиатура
    knob.addEventListener('keydown',function(e){
      var s=sheet.scrollTop,h=sheet.clientHeight,k=e.key,n=null;
      if(k==='ArrowDown')n=s+40; else if(k==='ArrowUp')n=s-40;
      else if(k==='PageDown'||k===' ')n=s+h*.9; else if(k==='PageUp')n=s-h*.9;
      else if(k==='Home')n=0; else if(k==='End')n=max;
      if(n!==null){e.preventDefault();go(n,true)}
    });
        knob.addEventListener('blur',function(){if(!drag)showLabel('')});

    sheet.addEventListener('scroll',draw,{passive:true});
    addEventListener('resize',refresh);
    // картинки, шрифт и новое содержимое меняют высоту листа — пересчитать путь и вехи
    var rq=0; function later(){cancelAnimationFrame(rq);rq=requestAnimationFrame(refresh)}
    if(window.ResizeObserver){var ro=new ResizeObserver(later);ro.observe(rail);
      if(sheet.firstElementChild)ro.observe(sheet.firstElementChild)}
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(later);
    refresh();
    return {refresh:refresh};
  }
  window.TTCompass={attach:attach};
})();
