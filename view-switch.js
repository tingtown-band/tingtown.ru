/* ТингТаун · одна страница, две версии: карта для компьютера (pc) и река-барабан для телефона (m).
   Адрес всегда один — https://tingtown.ru/ (и #раздел, если открыт).
   Правило: ширина окна < 760 или палец (pointer:coarse) и меньшая сторона < 600 → телефон.
   Версия собирается из своего <template> в index.html; её картинки, стили и код грузятся
   только при выборе этой версии. При пересечении порога (поворот, изменение окна) страница
   перезагружается на том же адресе и собирается уже другой версией — две версии никогда
   не работают одновременно и не мешают друг другу.
   Ручной выбор кнопкой живёт только в этой вкладке (sessionStorage) и снимается,
   когда окно снова пересечёт порог в сторону этого выбора. */
(function(){
  var MANUAL='ttViewManual';
  var DELAY=300;
  var SCRIPTS=['../content.js','../page.js','../compass.js'];
  var timer=0;

  function detect(){
    var w=innerWidth,h=innerHeight,coarse=false;
    try{coarse=matchMedia('(pointer:coarse)').matches}catch(e){}
    return (w<760||(coarse&&Math.min(w,h)<600))?'m':'pc';
  }

  function getManual(){
    try{var s=sessionStorage.getItem(MANUAL);if(s==='m'||s==='pc')return s}catch(e){}
    return null;
  }
  function setManual(v){try{sessionStorage.setItem(MANUAL,v)}catch(e){}}
  function clearManual(){try{sessionStorage.removeItem(MANUAL)}catch(e){}}

  /* старые флаги и ?v= версию больше не закрепляют */
  function forgetLegacy(){
    try{sessionStorage.removeItem('ttView')}catch(e){}
    try{localStorage.removeItem('ttView');localStorage.removeItem('ttViewManual')}catch(e){}
    if(/[?&]v=(pc|m)\b/.test(location.search)){
      var q=location.search.replace(/[?&]v=(pc|m)\b/g,'').replace(/^&/,'?');
      try{history.replaceState(null,'',location.pathname+(q==='?'?'':q)+location.hash)}catch(e){}
    }
  }

  function loadScripts(list,done){
    list.forEach(function(src,i){
      var s=document.createElement('script');
      s.src=src; s.async=false;
      if(i===list.length-1&&done) s.onload=s.onerror=done;
      document.body.appendChild(s);
    });
  }

  function build(v){
    var html=document.documentElement;
    html.setAttribute('data-view',v);
    html.classList.add('tt-wait');
    /* пути картинок, стилей и кода версии — от её папки, как было в pc/ и m/ */
    var base=document.createElement('base');
    base.href=v+'/';
    document.head.insertBefore(base,document.head.firstChild);

    var links=document.getElementById('tt-head-'+v).content.cloneNode(true);
    var css=links.querySelector('link');
    var shown=false;
    function show(){if(!shown){shown=true;html.classList.remove('tt-wait')}}
    css.addEventListener('load',show); css.addEventListener('error',show);
    setTimeout(show,4000);
    document.head.appendChild(links);

    var tpl=document.getElementById('tt-view-'+v);
    document.body.insertBefore(tpl.content.cloneNode(true),tpl);

    /* из папки (file://) маски и волны карты берём встроенными: иначе браузер не даёт читать их пиксели */
    var list=SCRIPTS.slice();
    if(v==='pc'&&location.protocol==='file:') list.push('masks.js');
    list.push('app.js');
    loadScripts(list);
  }

  /* Ссылки «#раздел» и «#» внутри страницы: с <base> браузер увёл бы их в папку версии.
     Делаем то же, что они делали без <base>, — меняем только якорь. */
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||a.target) return;
    var href=a.getAttribute('href');
    if(href.charAt(0)!=='#') return;
    e.preventDefault();
    if(location.hash!==href&&!(href==='#'&&!location.hash)) location.hash=href.slice(1);
  });

  /* кнопки «версия для телефона» / «карта для компьютера» */
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-switch]');
    if(b) window.ttSwitch(b.getAttribute('data-switch'));
  });

  var current=null;

  window.ttSwitch=function(v){
    if(v!=='m'&&v!=='pc'||v===current) return;
    setManual(v);
    location.reload();
  };

  function onResize(){
    var detected=detect(),manual=getManual();
    if(manual){
      if(detected===manual) clearManual();
      else return;
    }
    if(detected!==current) location.reload();
  }

  forgetLegacy();
  current=getManual()||detect();
  build(current);
  addEventListener('resize',function(){
    clearTimeout(timer);
    timer=setTimeout(onResize,DELAY);
  });
})();
