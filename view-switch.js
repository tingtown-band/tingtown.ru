/* ТингТаун · выбор версии: карта для компьютера (pc) или барабан для телефона (m).
   Одно и то же правило на входе, на страницах pc/ и m/, при изменении размера окна
   и на кнопках переключения. Ручной выбор кнопкой живёт только в этой вкладке
   (sessionStorage) и снимается, когда окно снова пересечёт порог.
   Параметр ?v= и localStorage версию не закрепляют: чужая ссылка всегда
   открывается по правилу устройства. */
(function(){
  var MANUAL='ttViewManual';
  var DELAY=300;
  var timer=0;

  function detect(){
    var w=innerWidth,h=innerHeight,coarse=false;
    try{coarse=matchMedia('(pointer:coarse)').matches}catch(e){}
    return (w<760||(coarse&&Math.min(w,h)<600))?'m':'pc';
  }

  function here(){
    var v=document.documentElement.getAttribute('data-view');
    return (v==='m'||v==='pc')?v:null;
  }

  function getManual(){
    try{var s=sessionStorage.getItem(MANUAL);if(s==='m'||s==='pc')return s}catch(e){}
    return null;
  }

  function setManual(v){
    try{
      if(v==='m'||v==='pc') sessionStorage.setItem(MANUAL,v);
      else sessionStorage.removeItem(MANUAL);
    }catch(e){}
  }

  function clearManual(){
    try{sessionStorage.removeItem(MANUAL)}catch(e){}
  }

  /* старые флаги не читаем: иначе ссылка или прошлый визит залипают */
  function forgetLegacy(){
    try{sessionStorage.removeItem('ttView')}catch(e){}
    try{
      localStorage.removeItem('ttView');
      localStorage.removeItem('ttViewManual');
    }catch(e){}
  }

  function queryWithoutV(){
    var q=location.search.replace(/[?&]v=(pc|m)\b/g,'').replace(/^&/,'?');
    return q==='?'?'':q;
  }

  /* Сохраняем имя страницы (index.html или подстраница), query без ?v= и hash.
     Относительный путь, чтобы открытие с диска (file://) не ломалось. */
  function urlFor(v){
    var tail=queryWithoutV()+location.hash;
    var m=location.pathname.match(/\/(pc|m)\/([^/]*)$/);
    if(here()&&m) return '../'+v+'/'+m[2]+tail;
    if(here()) return '../'+v+'/index.html'+tail;
    return v+'/index.html'+tail;
  }

  function go(v,replace){
    if(v!=='m'&&v!=='pc') return;
    if(v===here()) return;
    var url=urlFor(v);
    if(replace) location.replace(url); else location.assign(url);
  }

  function wanted(){
    return getManual()||detect();
  }

  function enter(){
    forgetLegacy();
    location.replace(urlFor(wanted()));
  }

  /* На pc/ и m/: перейти на подходящую версию, если в этой вкладке
     не было ручного выбора. ?v= игнорируется и убирается из адреса. */
  function syncOnLoad(){
    forgetLegacy();
    var view=here();
    var target=wanted();
    if(target!==view){
      go(target,true);
      return;
    }
    if(/[?&]v=(pc|m)\b/.test(location.search)){
      try{history.replaceState(null,'',location.pathname+queryWithoutV()+location.hash)}catch(e){}
    }
  }

  window.ttSwitch=function(v){
    if(v!=='m'&&v!=='pc') return;
    if(v===here()) return;
    setManual(v);
    go(v,false);
  };

  function onResize(){
    var view=here();
    if(!view) return;
    var detected=detect();
    var manual=getManual();
    if(manual){
      if(detected===manual) clearManual();
      else return;
    }
    if(detected!==view) go(detected,true);
  }

  if(!here()) enter();
  else{
    syncOnLoad();
    addEventListener('resize',function(){
      clearTimeout(timer);
      timer=setTimeout(onResize,DELAY);
    });
  }
})();
