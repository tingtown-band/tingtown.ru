/* ТингТаун · карта для компьютера. Перенесено из pc/index.html без изменений логики;
   подключается из view-switch.js только на этой версии. masks.js под file:// грузит тоже он. */
/* из папки (file://) маски и волны берём встроенными: иначе браузер не даёт читать их пиксели */
window.ttA=function(n){return (window.TT_DATA&&TT_DATA[n])||n};
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(id){return document.getElementById(id)};
  var stage=$('stage'),vp=$('vp'),cvL=$('cv');
  var SS=1,SX=0,SY=0;
  function fit(){
    var w=vp.clientWidth,h=vp.clientHeight,S=Math.min(h/1814,w/2560);SS=S;SX=w/2-(333+1280)*S;SY=(h-1814*S)/2;
    stage.style.transform='translate('+SX+'px,'+SY+'px) scale('+S+')';
  }
  addEventListener('resize',fit); fit();

  /* ---------------- districts: fenced plots, each with its own small life ----------------
     All coordinates are in map pixels (the upscaled scan); the map image starts at (638,235). */
  var MX=638,MY=235;
  function ell(cx,cy,rx,ry){var p=[];for(var i=0;i<28;i++){var a=i/28*Math.PI*2;p.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}return p}
  var D={
    foto:{n:'Фото',poly:[[1390,490],[1470,488],[1540,492],[1556,470],[1572,418],[1600,416],[1612,452],[1655,445],[1655,640],[1640,662],[1400,667],[1388,560]],
      fx:[['flash',1573,539],['door',1545,561,16,38],['vaneS',1562,421,33,19,1583]]},
    hud:{n:'Хижина художника',poly:[[1660,445],[1700,418],[1730,380],[1800,345],[1880,350],[1892,420],[1862,480],[1882,540],[1890,560],[1800,577],[1700,597],[1660,602]],
      fx:[['win',1746,427,21,19],['win',1777,427,19,19],['win',1805,427,34,19],['door',1752,452,19,31]]},
    gost:{n:'Гостиница',poly:[[1815,565],[1905,562],[2005,628],[2060,700],[2095,790],[2080,832],[1960,836],[1810,832],[1800,700]],
      fx:[['winR',1917,787,5],['winR',1939,787,5],['win',2017,721,5,11],['win',2034,740,5,11],['win',2001,751,5,11],['win',2031,760,5,11],['door',1965,774,11,22],['door',2008,777,11,22],['smoke',1908,712]]},
    teatr:{n:'Кинотеатр',poly:[[1470,668],[1655,662],[1660,605],[1790,578],[1810,600],[1810,790],[1700,802],[1600,806],[1470,800]],
      fx:[['winR',1775,686,10],['spot',1645,700,95,38],['stage']]},
    salon:{n:'Литературный салон',poly:[[1468,815],[1600,812],[1790,805],[1812,850],[1800,960],[1700,985],[1540,985],[1470,960]],
      fx:[['win',1624,872,11,19],['win',1656,869,25,31],['win',1690,872,11,19]]},
    muz:{n:'Музыка',poly:[[1300,612],[1395,612],[1420,680],[1445,760],[1450,840],[1420,880],[1300,886],[1215,880],[1225,790],[1260,700]],
      fx:[['wheel',1271,804.5],['win',1281,739,11,17],['win',1300,742,11,19],['win',1330,758,12,14],['win',1380,753,12,19],['door',1382,786,11,28],['smoke',1311,672]]},
    adr:{n:'Адресный стол',poly:[[1150,880],[1250,878],[1340,900],[1365,950],[1345,1000],[1325,1050],[1200,1062],[1150,1000],[1140,930]],
      fx:[['win',1170,956,16,19],['win',1267,962,15,16]]},
    afisha:{n:'Афиша',poly:[[1112,976],[1178,976],[1172,1060],[1170,1124],[1036,1126],[1034,1066],[1108,1060]],
      fx:[['poster',1124,1012,46,52]]},
    ting:{n:'Тинг',vk:1,poly:ell(1275,1150,88,82),fx:[['rings',1275,1148]]},
    verih:{n:'Мифология',poly:[[2230, 262], [2223, 268], [2231, 271], [2232, 277], [2212, 287], [2190, 307], [2168, 347], [2168, 361], [2180, 374], [2181, 382], [2201, 396], [2200, 401], [2163, 380], [2141, 378], [2124, 383], [2111, 376], [2084, 380], [2092, 391], [2084, 392], [2083, 405], [2091, 406], [2095, 415], [2090, 433], [2081, 435], [2080, 470], [2087, 475], [2110, 478], [2100, 505], [2100, 519], [2110, 530], [2095, 537], [2095, 542], [2108, 564], [2144, 568], [2141, 557], [2147, 542], [2154, 537], [2222, 545], [2244, 568], [2245, 598], [2216, 615], [2212, 642], [2223, 649], [2234, 649], [2255, 637], [2304, 640], [2288, 686], [2288, 694], [2301, 702], [2300, 707], [2282, 708], [2237, 694], [2211, 696], [2212, 700], [2246, 702], [2243, 723], [2263, 723], [2257, 717], [2263, 709], [2317, 712], [2325, 702], [2353, 622], [2351, 609], [2338, 605], [2337, 599], [2354, 583], [2368, 600], [2380, 633], [2376, 668], [2361, 692], [2326, 727], [2322, 741], [2326, 753], [2309, 758], [2314, 770], [2365, 765], [2380, 757], [2405, 715], [2415, 677], [2415, 647], [2409, 609], [2399, 586], [2381, 559], [2347, 523], [2347, 518], [2367, 506], [2381, 481], [2386, 480], [2398, 501], [2412, 513], [2426, 514], [2435, 525], [2447, 520], [2451, 496], [2456, 495], [2456, 370], [2439, 352], [2438, 345], [2417, 332], [2418, 317], [2403, 306], [2366, 296], [2337, 296], [2333, 283], [2326, 280], [2294, 284], [2279, 278], [2260, 284], [2255, 277], [2259, 264]],fx:[]},
    mayak:{n:'Маяк',nogo:1,poly:[[2185,1295],[2205,1280],[2215,1212],[2252,1212],[2270,1275],[2272,1320],[2250,1337],[2200,1337]],fx:[['beam',2237,1225]]},
    isle:{n:'Остров Natrix Vibakari',nogo:1,poly:[[2237,1475],[2257,1465],[2280,1450],[2300,1430],[2315,1420],[2350,1425],[2370,1430],[2400,1395],[2420,1435],[2450,1460],[2456,1482],[2430,1497],[2390,1502],[2350,1497],[2300,1497],[2260,1488]],
      rainbow:1,fx:[['winR',2368,1460,4],['label',2345,1380,'Остров','Natrix Vibakari']]}
  };
  var TX=[1010,1369,1728,2087,2446];
  var T=[['muz','hud','foto','teatr','salon',16,248],['verih','adr','afisha','ting','gost',1566,230]];
  var dl=$('districts'),hits=$('hits'),tl=$('tiles'),NS='http://www.w3.org/2000/svg';
  Object.keys(D).forEach(function(k){
    var P=D[k].poly.map(function(p){return [p[0]-MX,p[1]-MY]});
    var xs=P.map(function(p){return p[0]}),ys=P.map(function(p){return p[1]});
    var pad=30,x=Math.min.apply(0,xs)-pad,y=Math.min.apply(0,ys)-pad,w=Math.max.apply(0,xs)-x+pad,h=Math.max.apply(0,ys)-y+pad;
    var cxp=(Math.min.apply(0,xs)+Math.max.apply(0,xs))/2-x, cyp=(Math.min.apply(0,ys)+Math.max.apply(0,ys))/2-y;
    var d=document.createElement('div'); d.className='d'; d.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;transform-origin:'+cxp+'px '+(cyp+20)+'px';
    var poly='polygon('+P.map(function(p){return (p[0]-x)+'px '+(p[1]-y)+'px'}).join(',')+')';
    d.innerHTML=k==='verih'?'':'<div class="plot" style="-webkit-mask-image:url('+ttA('pm_'+k+'.png')+');mask-image:url('+ttA('pm_'+k+'.png')+');background-position:'+(-x)+'px '+(-y)+'px"></div>';
    var L=function(ux,uy){return [ux-MX-x,uy-MY-y]};   // map pixel -> position inside this plot
    var smokeAt=[];
    D[k].fx.forEach(function(f){
      var t=f[0],q=L(f[1],f[2]),el='';
      if(t==='win') el='<i class="fx win" style="left:'+q[0]+'px;top:'+q[1]+'px;width:'+f[3]+'px;height:'+f[4]+'px"></i>';
      if(t==='winA') el='<i class="fx win" style="left:'+q[0]+'px;top:'+q[1]+'px;width:'+f[3]+'px;height:'+f[4]+'px;border-radius:50% 50% 2px 2px"></i>';
      if(t==='winR') el='<i class="fx win" style="left:'+(q[0]-f[3])+'px;top:'+(q[1]-f[3])+'px;width:'+2*f[3]+'px;height:'+2*f[3]+'px;border-radius:50%"></i>';
      if(t==='door') el='<i class="fx doorway" style="left:'+q[0]+'px;top:'+q[1]+'px;width:'+f[3]+'px;height:'+f[4]+'px"></i><i class="fx leaf" style="left:'+q[0]+'px;top:'+q[1]+'px;width:'+f[3]+'px;height:'+f[4]+'px;background-position:'+(-(f[1]-MX))+'px '+(-(f[2]-MY))+'px"></i>';
      if(t==='vane'||t==='flag') el='<i class="fx patch" style="left:'+q[0]+'px;top:'+q[1]+'px;width:'+f[3]+'px;height:'+f[4]+'px;background:'+f[5]+'"></i><i class="fx '+t+'" style="left:'+q[0]+'px;top:'+q[1]+'px;width:'+f[3]+'px;height:'+f[4]+'px;background-position:'+(-(f[1]-MX))+'px '+(-(f[2]-MY))+'px"></i>';
      if(t==='vaneS') el='<img class="fx vaneS" src="vane.png" alt="" style="left:'+q[0]+'px;top:'+q[1]+'px;width:'+f[3]+'px;height:'+f[4]+'px;transform-origin:'+(f[5]-f[1])+'px 100%">';
      if(t==='stage'){ // the curtains part: light opens behind them and tiny figures appear
        var S=function(ux,uy){var r=L(ux,uy);return r[0]+'px '+r[1]+'px'};
        var closed='polygon('+S(1711,659)+','+S(1712,659)+','+S(1712,685)+','+S(1711,685)+')';
        var open_='polygon('+S(1704,653)+','+S(1719,653)+','+S(1736,690)+','+S(1690,690)+')';
        var o=L(1690,650);
        el='<i class="fx stagelight" style="--c:'+closed+';--o:'+open_+'"></i>'+
           '<svg class="fx actors" style="left:'+(o[0]+3)+'px;top:'+(o[1]+5)+'px" width="38" height="35" viewBox="0 0 46 42">'+
           '<g fill="none" stroke="#2a1608" stroke-width="1.2" stroke-linecap="round">'+
           '<g class="a1"><circle cx="15" cy="23" r="1.6" fill="#2a1608"/><path d="M15 25 v6 M15 31 l-2 5 M15 31 l2 5 M15 27 l-3 2 M15 27 l3 -2"/></g>'+
           '<g class="a2"><circle cx="23" cy="21" r="1.7" fill="#2a1608"/><path d="M23 23 v7 M23 30 l-2 6 M23 30 l2 6 M23 25 l-3 -2 M23 25 l3 2"/></g>'+
           '<g class="a3"><circle cx="30" cy="24" r="1.5" fill="#2a1608"/><path d="M30 26 v5 M30 31 l-1.6 5 M30 31 l1.6 5 M30 28 l-2.5 1"/></g></g></svg>';
      }
      if(t==='poster') el='<i class="fx poster" style="left:'+q[0]+'px;top:'+q[1]+'px;width:'+f[3]+'px;height:'+f[4]+'px;background-position:'+(-(f[1]-MX))+'px '+(-(f[2]-MY))+'px"></i>';
      if(t==='flash') el='<i class="fx flash" style="left:'+(q[0]-40)+'px;top:'+(q[1]-40)+'px"></i>';
      if(t==='spot') el='<i class="fx spot" style="left:'+(q[0]-f[3])+'px;top:'+(q[1]-f[4])+'px;width:'+2*f[3]+'px;height:'+2*f[4]+'px"></i>';
      if(t==='rings') el='<i class="fx ring" style="left:'+(q[0]-70)+'px;top:'+(q[1]-66)+'px"></i><i class="fx ring" style="left:'+(q[0]-70)+'px;top:'+(q[1]-66)+'px;animation-delay:-1.1s"></i><i class="fx ring" style="left:'+(q[0]-70)+'px;top:'+(q[1]-66)+'px;animation-delay:-2.2s"></i>';
      if(t==='clock') el='<svg class="fx clock" style="left:'+(q[0]-f[3])+'px;top:'+(q[1]-f[3])+'px" width="'+2*f[3]+'" height="'+2*f[3]+'" viewBox="-7 -7 14 14"><line class="hm" x1="0" y1="0" x2="0" y2="-6"/><line class="hh" x1="0" y1="0" x2="4" y2="0"/></svg>';
      if(t==='wheel'){var wx=f[1]-MX-35,wy=f[2]-MY-35; el='<div class="wheel" style="left:'+(wx-x)+'px;top:'+(wy-y)+'px"><div><div class="spin" style="background-position:'+(-wx)+'px '+(-wy)+'px"></div></div></div>';}
      if(t==='beam') el='<div class="beam" style="left:'+q[0]+'px;top:'+q[1]+'px"></div>';
      if(t==='label') el='<div class="fx label" style="left:'+q[0]+'px;top:'+q[1]+'px"><b>'+f[3]+'</b>'+f[4]+'</div>';
      if(t==='smoke') smokeAt.push([f[1]+333,f[2]]);
      d.insertAdjacentHTML('beforeend',el);
    });
    if(k==='verih'){D[k].el=$('verihG');D[k].smoke=[];}
    if(D[k].rainbow){ d.classList.add('rainbow');
      d.insertAdjacentHTML('beforeend','<div class="tint" style="-webkit-mask-image:url('+ttA('pm_'+k+'.png')+');mask-image:url('+ttA('pm_'+k+'.png')+')"><i style="--c:#d98e86;left:25%;top:60%;--d:5s"></i><i style="--c:#a7b7c2;left:55%;top:40%;--d:6s"></i><i style="--c:#e2b467;left:75%;top:65%;--d:4.5s"></i><i style="--c:#e48f45;left:45%;top:70%;--d:5.5s"></i><i style="--c:#e3a49b;left:85%;top:35%;--d:7s"></i></div>');
      for(var si=0;si<10;si++){var sp_=document.createElement('i');sp_.className='sparkle';
        var a_=P[Math.floor(Math.random()*P.length)],b_=P[Math.floor(Math.random()*P.length)],f_=Math.random();
        sp_.style.left=((a_[0]+b_[0])/2*f_+(Math.min.apply(0,xs)+Math.max.apply(0,xs))/2*(1-f_)-x)+'px';
        sp_.style.top=((a_[1]+b_[1])/2*f_+(Math.min.apply(0,ys)+Math.max.apply(0,ys))/2*(1-f_)-y)+'px';
        sp_.style.animationDelay=(-Math.random()*1.8)+'s'; d.appendChild(sp_);}
    }
    if(k!=='verih'){D[k].el=d; D[k].smoke=smokeAt; dl.appendChild(d);}
    var h=document.createElementNS(NS,'polygon'); h.setAttribute('points',P.map(function(p){return p[0]+','+p[1]}).join(' '));
    if(!D[k].nogo) h.setAttribute('class','go');
    if(k==='verih') h.id='hVerih';
    h.addEventListener('mouseenter',function(){on(k); if(k==='verih') gust();});
    h.addEventListener('mouseleave',function(){off(k)});
    h.addEventListener('click',function(){open(k)});
    hits.appendChild(h);
  });
  T.forEach(function(row){
    for(var i=0;i<5;i++){
      var k=row[i],t=document.createElement('a');
      t.className='tile'; t.href='#'; t.setAttribute('aria-label',D[k].n+(D[k].vk?' — откроется ВКонтакте':''));
      t.style.cssText='left:'+TX[i]+'px;top:'+row[5]+'px;width:348px;height:'+row[6]+'px;background-position:'+(-(TX[i]-333))+'px '+(-row[5])+'px';
      (function(k){
        t.addEventListener('mouseenter',function(){on(k)}); t.addEventListener('mouseleave',function(){off(k)});
        t.addEventListener('focus',function(){on(k)}); t.addEventListener('blur',function(){off(k)});
        t.addEventListener('click',function(ev){ev.preventDefault();open(k)});
      })(k);
      D[k].tile=t; tl.appendChild(t);
    }
  });
  var mapEl=$('map'),active=null,smokeTimer=null;
  function on(k){active=k;D[k].el.classList.add('on'); if(D[k].tile) D[k].tile.classList.add('on'); mapEl.classList.add('dim');
    clearInterval(smokeTimer); if(D[k].smoke.length&&!reduce) smokeTimer=setInterval(function(){D[k].smoke.forEach(function(s){chimney(s[0],s[1])})},520);}
  function off(k){if(active===k)active=null;D[k].el.classList.remove('on'); if(D[k].tile) D[k].tile.classList.remove('on'); mapEl.classList.remove('dim'); clearInterval(smokeTimer);}
  var tt;
  function open(k){
    if(D[k].nogo) return;
    if(D[k].vk){
      if(window.TT&&TT.vk){window.open(TT.vk,'_blank','noopener');return}
      $('toastT').textContent=D[k].n; $('toastS').textContent='Здесь откроется беседа группы ВКонтакте';
      $('toast').classList.add('on'); clearTimeout(tt); tt=setTimeout(function(){$('toast').classList.remove('on')},2200);
      return;
    }
    if(location.hash!=='#'+k) location.hash=k; else showPage(k);
  }
  /* section pages share their text with the phone (content.js); the address keeps the open section (#muz …) */
  var SEC={};(window.TT?TT.sections:[]).forEach(function(s){SEC[s.k]=s});
  // порядок плашек — как в рамке главной: верхний ряд, затем нижний
  var TORDER=['muz','hud','foto','teatr','salon','verih','adr','afisha','ting','gost'];
  function showPage(k){
    var s=SEC[k]; if(!s||s.ext) return;
    // вход в раздел: рисунок района «наезжает», как будто наклонились к карте
    var im=$('pimg'); im.classList.remove('enter'); im.style.setProperty('--hero','url("dist/'+k+'.jpg")');
    if(!reduce){im.style.transform='scale(1.22)'; im.offsetWidth; im.classList.add('enter'); im.style.transform='scale(1)';
      setTimeout(function(){im.classList.remove('enter')},1150)} else im.style.transform='';
    $('phead').innerHTML=TTPage.head(s);
    $('pinner').innerHTML=TTPage.render(s,{head:false,cover:'dist/'+k+'.jpg',end:'<button class="tomap" id="tomap" type="button">← на карту</button>'});
    var tl=$('ptiles'); tl.innerHTML='';
    TORDER.forEach(function(t){var li=document.createElement('li'),a=document.createElement('a');
      a.href='#'+t; a.style.setProperty('--tile','url("tiles/'+t+'.webp")'); a.setAttribute('aria-label',SEC[t].n+(SEC[t].ext?' — откроется ВКонтакте':''));
      if(t===k) a.setAttribute('aria-current','page');
      // через <base href> ссылка «#раздел» вела бы на другой адрес — переключаем раздел сами
      a.addEventListener('click',function(e){e.preventDefault();if(SEC[t].ext)open(t);else if(location.hash!=='#'+t)location.hash=t});
      li.appendChild(a); tl.appendChild(li)});
    $('psheet').scrollTop=0;
    var pg=$('page'); pg.hidden=false; $('pback').hidden=false;
    TTPage.fit($('phead')); TTPage.fit($('pinner'));
    requestAnimationFrame(function(){pg.classList.add('on')});
    $('tomap').onclick=closePage; pcompass.refresh(); $('psheet').setAttribute('tabindex','-1'); $('psheet').focus({preventScroll:true});
  }
  // колесо мыши над окном района листает страницу справа
  $('pside').addEventListener('wheel',function(e){$('psheet').scrollTop+=e.deltaY;e.preventDefault()},{passive:false});
  // окно района: при прокрутке страницы рисунок медленно приближается к деталям
  $('psheet').addEventListener('scroll',function(){
    if(reduce) return; var sh=$('psheet'),p=sh.scrollTop/Math.max(1,sh.scrollHeight-sh.clientHeight);
    $('pimg').style.transform='scale('+(1+p*0.16).toFixed(4)+') translateY('+(-p*2.5).toFixed(3)+'%)';
  },{passive:true});
  function hidePage(){var pg=$('page'); if(pg.hidden) return; pg.classList.remove('on'); $('pback').hidden=true; setTimeout(function(){pg.hidden=true},350)}
  function closePage(){if(location.hash) history.replaceState(null,'',location.pathname+location.search); hidePage()}
  function fromHash(){var k=location.hash.slice(1); if(SEC[k]&&!SEC[k].ext) showPage(k); else hidePage()}
  addEventListener('hashchange',fromHash);
  $('pback').onclick=closePage;
  addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('page').hidden)closePage()});
  /* компас на правой полосе — бегунок прокрутки листа (общий компонент, ../compass.js) */
  var pcompass=TTCompass.attach({sheet:$('psheet'),rail:$('prail'),knob:36,read:112,paper:'../m/paper.jpg',ribbon:8,labelSize:26});
  setTimeout(fromHash,0);
  function chimney(x,y){
    var p=document.createElement('div');p.className='puff';$('smoke').appendChild(p);
    var t0=performance.now(),dur=3200,s0=5+Math.random()*3;
    (function step(now){var k=(now-t0)/dur; if(k>1){p.remove();return}
      var s=s0+k*20; p.style.width=p.style.height=s+'px';
      p.style.transform='translate('+(x+k*(14+g*80)-s/2)+'px,'+(y-k*48-s/2)+'px)'; p.style.opacity=(1-k)*.8; requestAnimationFrame(step)})(t0);
  }

  /* ---------------- wind: one envelope g (0..1) drives everything ---------------- */
  var gustT=-1e9,GD=3600,g=0;
  function gust(){var now=performance.now(); if(now-gustT<GD+800||reduce) return; gustT=now; flyers();}
  function scheduleGust(){setTimeout(function(){gust();scheduleGust()},16000+Math.random()*22000)}
  scheduleGust();
  var LEAF='<svg viewBox="0 0 34 20" width="34" height="20"><path d="M2 10 C10 0 26 0 32 10 C26 20 10 20 2 10 Z M2 10 L30 10" fill="#b98c4a" fill-opacity=".55" stroke="#3a2414" stroke-width="1.6"/></svg>';
  var BLADE='<svg viewBox="0 0 60 16" width="60" height="16"><path d="M2 12 C18 4 36 2 58 6" fill="none" stroke="#5a3a1e" stroke-width="1.5" stroke-linecap="round"/><path d="M40 4 l6 -3 M28 6 l5 -4" fill="none" stroke="#5a3a1e" stroke-width="1.1" stroke-linecap="round"/></svg>';
  function flyers(){
    var box=$('wind');
    for(var i=0;i<14;i++){(function(i){
      var blade=i%3===2, l=document.createElement('div');l.className='fly';l.innerHTML=blade?BLADE:LEAF;box.appendChild(l);
      var y0=150+Math.random()*1500,t0=performance.now()+300+i*160+Math.random()*200,dur=2600+Math.random()*1400,sc=.8+Math.random()*.8,ph=Math.random()*6,x0=-120-Math.random()*200;
      (function step(now){var p=(now-t0)/dur; if(p<0){requestAnimationFrame(step);return}
        if(p>1){l.remove();return}
        var e=p*p*(3-2*p), x=x0+e*3600, y=y0+Math.sin(p*5+ph)*38-p*90;
        var r=blade?(Math.sin(p*6+ph)*18-8):(p*300+ph*40);
        l.style.transform='translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+sc+')';
        l.style.opacity=Math.min(1,p*6,(1-p)*4);
        requestAnimationFrame(step)})(performance.now());
    })(i)}
  }

  /* ---------------- water: wave lines bend, like hand animation (12 fps) ---------------- */
  var WV={map:[48,38,1773,1281,'wvM','waves_map.png'],worldR:[2891,233,335,1324,'wvR','waves_worldR.png'],worldL:[0,1296,344,100,'wvL','waves_worldL.png']};
  var layers=[];
  Object.keys(WV).forEach(function(k){
    var v=WV[k],c=$(v[4]),img=new Image();
    c.width=v[2];c.height=v[3];c.style.left=v[0]+'px';c.style.top=v[1]+'px';c.style.width=v[2]+'px';c.style.height=v[3]+'px';
    img.onload=function(){
      // find which small tiles actually hold ink, so each frame only redraws those
      var tmp=document.createElement('canvas');tmp.width=v[2];tmp.height=v[3];var tc=tmp.getContext('2d');tc.drawImage(img,0,0);
      var data=tc.getImageData(0,0,v[2],v[3]).data, TW=6, TH=48, tiles=[];
      for(var ty=0;ty<v[3];ty+=TH)for(var tx=0;tx<v[2];tx+=TW){
        var hit=false;
        for(var yy=ty;yy<Math.min(ty+TH,v[3])&&!hit;yy+=2)for(var xx=tx;xx<Math.min(tx+TW,v[2]);xx+=2){if(data[(yy*v[2]+xx)*4+3]>20){hit=true;break}}
        if(hit)tiles.push([tx,ty,Math.min(TW,v[2]-tx),Math.min(TH,v[3]-ty)]);
      }
      layers.push({ctx:c.getContext('2d'),img:img,tiles:tiles,w:v[2],h:v[3],ox:v[0],oy:v[1]});
      drawWaves(0);
    };
    img.src=ttA(v[5]);
  });
  function drawWaves(t){
    var amp=2.2+3.2*g, sp=1.3+1.6*g;
    layers.forEach(function(L){
      var c=L.ctx; c.clearRect(0,0,L.w,L.h);
      for(var i=0;i<L.tiles.length;i++){var q=L.tiles[i],X=q[0]+L.ox,Y=q[1]+L.oy;
        var dy=amp*(.65*Math.sin(X*.085-t*sp+Y*.013)+.35*Math.sin(X*.031+t*sp*.6-Y*.02));
        var dx=amp*.35*Math.sin(Y*.05+t*sp*.8);
        c.drawImage(L.img,q[0],q[1],q[2],q[3],q[0]+dx,q[1]+dy,q[2],q[3]);
      }
    });
  }

  /* ---------------- railway: traced from the drawn rails, through the whole canvas ---------------- */
  var RW=[[-612.7,310.7],[-600.8,312.4],[-588.9,314.3],[-577.1,316.4],[-565.4,318.9],[-553.7,321.5],[-542.0,324.3],[-530.4,327.3],[-518.8,330.3],[-507.2,333.3],[-495.6,336.3],[-483.9,339.3],[-472.2,342.0],[-460.5,344.7],[-448.8,347.1],[-437.0,349.4],[-425.2,351.6],[-413.4,353.7],[-401.6,355.8],[-389.8,357.9],[-378.0,360.2],[-366.2,362.7],[-354.6,365.5],[-343.0,368.7],[-331.6,372.3],[-320.3,376.5],[-309.3,381.2],[-298.5,386.4],[-288.0,392.2],[-277.7,398.4],[-267.7,405.1],[-258.0,412.2],[-248.6,419.5],[-239.3,427.2],[-230.2,435.0],[-221.2,442.9],[-212.2,450.9],[-203.3,458.9],[-194.4,466.9],[-185.4,474.9],[-176.4,482.8],[-167.3,490.7],[-158.3,498.6],[-149.3,506.5],[-140.3,514.4],[-131.4,522.5],[-122.6,530.7],[-114.0,539.0],[-105.7,547.7],[-97.6,556.5],[-89.7,565.6],[-82.2,574.9],[-75.0,584.5],[-68.0,594.3],[-61.3,604.2],[-54.7,614.3],[-48.3,624.4],[-41.9,634.6],[-35.5,644.7],[-29.0,654.8],[-22.3,664.7],[-15.4,674.5],[-8.1,684.1],[-0.6,693.5],[0,694.3],[30,721.0],[60,743.4],[90,761.9],[120,777.1],[150,789.3],[180,798.9],[210,806.5],[240,812.4],[270,817.1],[300,821.1],[330,824.8],[372,832],[470,850],[700,920]];   // left, beyond the frame (world)
  var RM=[[640,955],[674,976],[702,1005],[727,1035],[752,1065],[782,1095],[807,1107],[847,1120],[897,1130],[947,1140],[977,1145],[997,1135],[1022,1132],[1042,1140],[1050,1165],[1050,1190],[1052,1208],[1057,1220],[1080,1232],[1130,1252],[1175,1267],[1230,1280],[1280,1290],[1330,1295],[1370,1295],[1395,1280],[1415,1250],[1425,1227],[1435,1212],[1455,1200],[1480,1197],[1502,1196],[1565,1186],[1602,1167],[1621,1136],[1631,1099],[1640,1067],[1659,1046],[1690,1033],[1721,1024],[1752,1014],[1790,1003],[1820,990],[1850,967],[1880,940],[1900,917],[1920,905],[1947,897],[1980,893],[2020,892],[2061,892],[2172,894],[2283,900],[2394,910],[2460,916],[2530,920]]
    .map(function(p){return [p[0]+333,p[1]]});                                                           // the map, in canvas pixels
  var RE=[[2900,931],[2950,935],[3000,936],[3050,938],[3100,946],[3150,951],[3200,954],[3330,958]];      // the bridge, right of the frame
  var R=RW.concat(RM,RE);
  var RP=[];for(var i=0;i<R.length-1;i++){var p0=R[Math.max(0,i-1)],p1=R[i],p2=R[i+1],p3=R[Math.min(R.length-1,i+2)],n=Math.max(2,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/3));
    for(var j=0;j<n;j++){var t=j/n,t2=t*t,t3=t2*t;RP.push([0,1].map(function(c){return .5*((2*p1[c])+(-p0[c]+p2[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t2+(-p0[c]+3*p1[c]-3*p2[c]+p3[c])*t3)}))}}
  RP.push(R[R.length-1]);
  var L=[0];for(var i=1;i<RP.length;i++)L.push(L[i-1]+Math.hypot(RP[i][0]-RP[i-1][0],RP[i][1]-RP[i-1][1]));
  var TOT=L[L.length-1];
  // the station platform: the straight stretch from the end of the bridge eastwards. The whole train (≈250 px) must stand on it.
  var BE=(function(){var sx=1088+333,sy=1238,best=1e9,bi=0;for(var i=0;i<RP.length;i++){var d=Math.hypot(RP[i][0]-sx,RP[i][1]-sy);if(d<best){best=d;bi=i}}return L[bi]})();
  var TRAINLEN=61+86+86+14;
  function pt(d){d=Math.max(0,Math.min(TOT,d));var lo=1,hi=L.length-1;while(lo<hi){var m=(lo+hi)>>1;if(L[m]<d)lo=m+1;else hi=m}
    var i=lo,f=(d-L[i-1])/((L[i]-L[i-1])||1);return [RP[i-1][0]+(RP[i][0]-RP[i-1][0])*f,RP[i-1][1]+(RP[i][1]-RP[i-1][1])*f]}
  // each carriage stands on two bogies that both sit on the rail: the body follows the chord between them
  var CARS=[{el:$('train0'),w:61,ax:30.5,ay:54},{el:$('train1'),w:86,ax:43,ay:44},{el:$('train2'),w:86,ax:43,ay:44}];
  var CHX=16.5,CHY=-49, smoke=$('smoke'), springs=$('springs'), running=false, dir=1;
  function spring(a,b,ph){ // little coil between two coupler points
    var dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,s='M'+a[0].toFixed(1)+' '+a[1].toFixed(1),n=7;
    for(var i=1;i<n;i++){var f=i/n,o=(i%2?1:-1)*2.3;s+=' L'+(a[0]+dx*f+nx*o).toFixed(1)+' '+(a[1]+dy*f+ny*o).toFixed(1)}
    return s+' L'+b[0].toFixed(1)+' '+b[1].toFixed(1);
  }
  function startTrain(){
    if(running) return; running=true;
    var cruise=50*(window.TT_FAST||1), total=TOT+260, lastPuff=0, head=0, v=cruise, last=performance.now(), waitUntil=0, stopped=false;
    if(window.TT_DIR){dir=window.TT_DIR;window.TT_DIR=0}
    var fwd=dir>0; dir=-dir; springs.setAttribute('opacity',1);
    // the locomotive stops at the station, stands 6 s, then pulls away (both directions)
    var stopAt=fwd?(BE+8+TRAINLEN):(TOT-(BE+8)+30.5), A_=12*Math.pow(window.TT_FAST||1,2);               // A_: braking / pulling force, px/s²
    (function step(now){
      var dt=Math.min(.05,(now-last)/1000); last=now;
      if(head>total){CARS.forEach(function(c){c.el.style.opacity=0});springs.setAttribute('d','');running=false;return}
      if(!stopped){var togo=stopAt-head;
        if(togo>0&&togo<v*v/(2*A_)+1){v=Math.max(0,v-A_*dt);if(v<0.6||togo<0.4){v=0;head=stopAt;stopped=true;waitUntil=now+6000/(window.TT_FAST||1)}}
        else v=Math.min(cruise,v+A_*dt);}
      else if(now>waitUntil){v=Math.min(cruise,v+A_*0.7*dt);}
      else v=0;
      head+=v*dt;
      var off=0, t=now/1000, ends=[], sp='';
      CARS.forEach(function(c,i){
        var gap=i?6+1.2*Math.sin(t*2.6+i)*Math.min(1,v/cruise):0; off+=gap;
        var mid=head-off-c.w/2; off+=c.w;
        var b=c.w*.36, d1=mid+b, d2=mid-b;                     // front and rear bogie along the rail
        var A=pt(fwd?d1:TOT-d1), B=pt(fwd?d2:TOT-d2);
        var cx=(A[0]+B[0])/2, cy=(A[1]+B[1])/2, a=Math.atan2(A[1]-B[1],A[0]-B[0]);
        var vis=mid>-c.w&&mid<TOT+c.w, sx=1;
        if(!fwd){a+=Math.PI; sx=-1;}                            // going left: mirror the drawing, keep it upright
        var ef=Math.max(0,Math.min(1,(cx+480)/300,(3256-cx)/140));
        c.el.style.opacity=vis?ef:0;
        c.el.style.transform='translate('+cx+'px,'+cy+'px) rotate('+a+'rad) scale('+sx+',1) translate('+(-c.ax)+'px,'+(-c.ay)+'px)';
        var ca=Math.cos(a),sa=Math.sin(a),hy=-9;               // couplers sit a little above the wheels
        var P=function(u,v){u*=sx;return [cx+u*ca-v*sa,cy+u*sa+v*ca]};
        var fr=P(c.w/2-2,hy), rr=P(-c.w/2+2,hy);
        ends.push({f:fr,r:rr,vis:vis&&ef>.3});
        if(i===0&&vis&&now-lastPuff>(v<1?1100:420)){lastPuff=now;
          var lx=CHX*sx,ly=CHY,c2=Math.cos(a),s2=Math.sin(a);
          puff(cx+lx*c2-ly*s2,cy+lx*s2+ly*c2,fwd?-1:1)}
      });
      for(var i=1;i<ends.length;i++) if(ends[i].vis&&ends[i-1].vis) sp+=spring(ends[i-1].r,ends[i].f)+' ';
      springs.setAttribute('d',sp);
      requestAnimationFrame(step)})(last);
  }
  function puff(x,y,back){
    var p=document.createElement('div');p.className='puff';smoke.appendChild(p);
    var t0=performance.now(),dur=3800,dx=back*(18+Math.random()*18),s0=9+Math.random()*5;
    (function step(now){var k=(now-t0)/dur; if(k>1){p.remove();return}
      var s=s0+k*40, wind=g*190*k;
      p.style.width=p.style.height=s+'px';
      p.style.transform='translate('+(x+dx*k+wind-s/2)+'px,'+(y-k*(80-40*g)-s/2)+'px)';
      p.style.opacity=(1-k)*.95; requestAnimationFrame(step)})(t0);
  }
  function scheduleTrain(){setTimeout(function(){if(!running)startTrain();scheduleTrain()},20000+Math.random()*20000)}
  // the next trip is planned only after the previous one ends (one trip is about a minute)
  if(!reduce){setTimeout(startTrain,1200); scheduleTrain();}

  /* ---------------- lizard: a new random run every time, anywhere on dry land ----------------
     land.png is a quarter-size mask of the canvas: opaque = land you can see (left strip, inside the window). */
  var LAND=null,LW=0,LH=0;
  (function(){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=LW=im.width;c.height=LH=im.height;
    var x=c.getContext('2d');x.drawImage(im,0,0);LAND=x.getImageData(0,0,LW,LH).data};im.src=ttA('land.png')})();
  function isLand(x,y){if(!LAND)return false;var i=Math.round(x/4),j=Math.round(y/4);if(i<0||j<0||i>=LW||j>=LH)return false;return LAND[(j*LW+i)*4+3]>128}
  // land.png: quarter-size mask of the canvas. Alpha = ground the lizard may use (open land, plants, mountains;
  // no water, no buildings, never on or near the rails). Red = which patch of ground, so a run never leaves its patch.
  function zone(x,y){if(!LAND)return 0;var i=Math.round(x/4),j=Math.round(y/4);if(i<0||j<0||i>=LW||j>=LH)return 0;var o=(j*LW+i)*4;return LAND[o+2]>128?LAND[o]:0}
  function nearEdge(x,y,z){for(var a=0;a<8;a++){var an=a/8*Math.PI*2;if(zone(x+Math.cos(an)*18,y+Math.sin(an)*18)!==z)return true}return false}
  function randPoint(z,edge){for(var n=0;n<3000;n++){var x=Math.random()*3226,y=Math.random()*1814,q=zone(x,y);
    if(q&&(!z||q===z)&&(!edge||nearEdge(x,y,q)))return [x,y,q]}return null}
  function makeRoute(){
    var S=randPoint(0,true); if(!S)return null; var z=S[2];
    var E=null;for(var n=0;n<40;n++){var c=randPoint(z,true);if(c&&Math.hypot(c[0]-S[0],c[1]-S[1])>220){E=c;break}} if(!E)return null;
    var M=randPoint(z,false);
    var goals=M?[M,E]:[E],p=[S[0],S[1]],h=Math.atan2(goals[0][1]-S[1],goals[0][0]-S[0]),pts=[p.slice()],gi=0;
    for(var k=0;k<1200;k++){
      var G=goals[gi],want=Math.atan2(G[1]-p[1],G[0]-p[0]),dh=Math.atan2(Math.sin(want-h),Math.cos(want-h));
      h+=dh*.14+(Math.random()-.5)*.5;
      var ok=false;
      for(var tr=0;tr<14&&!ok;tr++){var hh=h+(tr?((tr%2?1:-1)*Math.ceil(tr/2)*.33):0);
        var nx=p[0]+Math.cos(hh)*8,ny=p[1]+Math.sin(hh)*8;
        if(zone(nx,ny)===z&&zone(p[0]+Math.cos(hh)*18,p[1]+Math.sin(hh)*18)===z){h=hh;p=[nx,ny];ok=true}}
      if(!ok){if(Math.hypot(G[0]-p[0],G[1]-p[1])<60){gi++;if(gi>=goals.length)break;continue} return pts.length>40?pts:null}
      pts.push(p.slice());
      if(Math.hypot(G[0]-p[0],G[1]-p[1])<16){gi++;if(gi>=goals.length)break}
    }
    return pts.length>30?pts:null;
  }
  var lzG=$('lizard'),lzBody=$('lzBody'),lzTail=$('lzTail'),lzTail2=$('lzTail2'),lzLegs=$('lzLegs'),lzHead=$('lzHead'),steps=$('steps'),lizRun=false;
  function lizard(){
    if(lizRun||reduce) return;
    var P=null;for(var n=0;n<30&&!P;n++)P=makeRoute(); if(!P) return;
    lizRun=true;
    var A=[0];for(var i=1;i<P.length;i++)A.push(A[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
    var len=A[A.length-1];
    function base(s){s=Math.max(0,Math.min(len,s));var lo=1,hi=A.length-1;while(lo<hi){var m=(lo+hi)>>1;if(A[m]<s)lo=m+1;else hi=m}
      var i=lo,f=(s-A[i-1])/((A[i]-A[i-1])||1),a=P[Math.max(0,i-2)],b=P[Math.min(P.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;
      return [P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f,dx/l,dy/l]}
    function pos(s){var b=base(s),w=5.5*Math.sin(s/7);return [b[0]-b[3]*w,b[1]+b[2]*w]}
    var s=0,last=performance.now(),pauseUntil=0,burst=60+Math.random()*80,nextStep=0,side=1;
    lzG.setAttribute('opacity',1);
    (function step(now){
      var dt=Math.min(.05,(now-last)/1000); last=now;
      if(now<pauseUntil){draw(false)}else{
        var v=360; s+=v*dt; burst-=v*dt;
        if(burst<=0){pauseUntil=now+200+Math.random()*700; burst=50+Math.random()*120}
        if(s>=nextStep){nextStep=s+6.5; side=-side; print(s,side)}
        draw(true);
      }
      if(s<len) requestAnimationFrame(step); else {lzG.setAttribute('opacity',0); lizRun=false}
    })(last);
    function draw(moving){
      var pts=[];for(var k=0;k<=44;k+=2)pts.push(pos(s-k));
      lzG.setAttribute('opacity',Math.max(0,Math.min(1,s/30,(len-s)/30)).toFixed(2));
      var h=pts[0],h2=pts[1],ang=Math.atan2(h[1]-h2[1],h[0]-h2[0]);
      var hx=h[0]+Math.cos(ang)*2,hy=h[1]+Math.sin(ang)*2;
      lzHead.setAttribute('cx',hx);lzHead.setAttribute('cy',hy);lzHead.setAttribute('transform','rotate('+(ang*180/Math.PI)+' '+hx+' '+hy+')');
      lzBody.setAttribute('d','M'+pts.slice(0,8).map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' L'));
      lzTail.setAttribute('d','M'+pts.slice(7,14).map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' L'));
      lzTail2.setAttribute('d','M'+pts.slice(13).map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' L'));
      var legs='',sw=moving?Math.sin(s/3.2)*.9:0.35;
      [[2,1],[6,-1]].forEach(function(o,j){var p=pts[o[0]],q=pts[o[0]+1],a=Math.atan2(p[1]-q[1],p[0]-q[0]),n=a+Math.PI/2;
        [1,-1].forEach(function(sd){var sws=(j?-1:1)*sd*sw;
          var ex=p[0]+Math.cos(n)*sd*7+Math.cos(a)*(sws*4),ey=p[1]+Math.sin(n)*sd*7+Math.sin(a)*(sws*4);
          legs+='M'+p[0].toFixed(1)+' '+p[1].toFixed(1)+' L'+ex.toFixed(1)+' '+ey.toFixed(1)+' ';})});
      lzLegs.setAttribute('d',legs);
    }
    function print(s,side){
      var p=pos(s),b=base(s),c=document.createElementNS(NS,'circle');
      var j1=(Math.random()-.5)*3,j2=(Math.random()-.5)*3;c.setAttribute('cx',p[0]-b[3]*side*(4.5+j1)+j2);c.setAttribute('cy',p[1]+b[2]*side*(4.5+j1)+j1);c.setAttribute('r',(0.9+Math.random()*.6).toFixed(2));
      steps.appendChild(c); var t0=performance.now();
      (function f(now){var k=(now-t0)/2600; if(k>1){c.remove();return} c.setAttribute('opacity',(.7*(1-k)).toFixed(2)); requestAnimationFrame(f)})(t0);
    }
  }
  function scheduleLizard(){setTimeout(function(){lizard();scheduleLizard()},18000+Math.random()*22000)}
  if(!reduce){setTimeout(lizard,4000); scheduleLizard();}

  /* ---------------- main loop: parallax (one canvas), wind envelope, ships, water ---------------- */
  var tx=0,ty=0,cx=0,cy=0;
  addEventListener('mousemove',function(e){tx=e.clientX/innerWidth*2-1; ty=e.clientY/innerHeight*2-1});
  /* ---------- zoom: the frame stays, the whole canvas (map + world beyond) scales as one; up to ×2 ---------- */
  var ZMAX=2,zm=1.015,zT=1.015,px=-24,py=-14,pxT=px,pyT=py;
  function clampPan(z,x,y){ // the window must always be filled with the map
    var x1=1011-25-z*971, x0=2789+25-z*2829, y1=275-18-z*235, y0=1552+18-z*1592;
    return [Math.max(x0,Math.min(x1,x)),Math.max(y0,Math.min(y1,y))]}
  function zoomAt(f,sx,sy){ // sx,sy in stage px
    var nz=Math.max(1.015,Math.min(ZMAX,zT*f)); if(nz===zT)return;
    var wx=(sx-pxT)/zT, wy=(sy-pyT)/zT; var c=clampPan(nz,sx-wx*nz,sy-wy*nz);
    zT=nz;pxT=c[0];pyT=c[1];updZ()}
  function toStage(e){return [(e.clientX-SX)/SS,(e.clientY-SY)/SS]}
  var zIn=$('zin'),zOut=$('zout'),zRes=$('zres');
  function updZ(){zOut.disabled=zT<=1.02;zIn.disabled=zT>=ZMAX-.01;zRes.disabled=zT<=1.02;cvL.classList.toggle('grab',zT>1.02)}
  vp.addEventListener('wheel',function(e){e.preventDefault();var s=toStage(e);zoomAt(Math.exp(-e.deltaY*(e.ctrlKey?0.01:0.0018)),s[0],s[1])},{passive:false});
  zIn.onclick=function(){zoomAt(1.35,1900,913)};zOut.onclick=function(){zoomAt(1/1.35,1900,913)};
  zRes.onclick=function(){zT=1.015;pxT=-24;pyT=-14;updZ()};
  addEventListener('keydown',function(e){if(e.key==='+'||e.key==='=')zIn.onclick();if(e.key==='-')zOut.onclick();if(e.key==='0')zRes.onclick()});
  var drag=null,dragMoved=false;
  vp.addEventListener('pointerdown',function(e){if(zT<=1.02||e.button!==0||e.target.closest('.tile,#demo,#zoom'))return;drag=[e.clientX,e.clientY,pxT,pyT];dragMoved=false});
  addEventListener('pointermove',function(e){if(!drag)return;var dx=(e.clientX-drag[0])/SS,dy=(e.clientY-drag[1])/SS;if(Math.abs(dx)+Math.abs(dy)>4){dragMoved=true;cvL.classList.add('grabbing')}
    var c=clampPan(zT,drag[2]+dx,drag[3]+dy);pxT=c[0];pyT=c[1]});
  addEventListener('pointerup',function(){drag=null;setTimeout(function(){cvL.classList.remove('grabbing')},0)});
  addEventListener('click',function(e){if(dragMoved){e.stopPropagation();e.preventDefault();dragMoved=false}},true);
  // two-finger pinch on touch screens
  var tp={},pinch0=null;
  vp.addEventListener('touchstart',function(e){if(e.touches.length===2){var a=e.touches[0],b=e.touches[1];pinch0=[Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),zT]}},{passive:true});
  vp.addEventListener('touchmove',function(e){if(pinch0&&e.touches.length===2){e.preventDefault();var a=e.touches[0],b=e.touches[1],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
    var s=toStage({clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2});zoomAt(pinch0[1]*d/pinch0[0]/zT,s[0],s[1])}},{passive:false});
  vp.addEventListener('touchend',function(){pinch0=null});
  updZ();
  /* ---------------- ships: sail freely in the bay, in and out of the window; rock softly ---------------- */
  function shipZone(x,y){if(!LAND)return 0;var i=Math.round(x/4),j=Math.round(y/4);if(i<0||j<0||i>=LW||j>=LH)return 0;return LAND[(j*LW+i)*4+1]}
  var SHIPS=[{el:$('ship1'),z:1,w:92,h:85,x:2800,y:648,vx:-1,tg:null,ph:0},{el:$('ship2'),z:2,w:88,h:88,x:2748,y:1180,vx:1,tg:null,ph:2}];
  function pickTarget(s){for(var n=0;n<400;n++){var x=2380+Math.random()*820,y=260+Math.random()*1280;if(shipZone(x,y)===s.z&&Math.hypot(x-s.x,y-s.y)>90)return [x,y]}return null}
  var hd=[0,0];
  function sailShips(dt,t){
    SHIPS.forEach(function(s,i){
      if(LAND&&!s.placed){s.placed=1;if(shipZone(s.x,s.y)!==s.z){for(var n=0;n<2000;n++){var x=2480+Math.random()*290,y=320+Math.random()*1200;if(shipZone(x,y)===s.z){s.x=x;s.y=y;break}}}}
      if(!s.tg||Math.hypot(s.tg[0]-s.x,s.tg[1]-s.y)<20) s.tg=pickTarget(s);
      if(s.tg){var want=Math.atan2(s.tg[1]-s.y,s.tg[0]-s.x); if(s.hd===undefined)s.hd=want;
        s.hd+=Math.atan2(Math.sin(want-s.hd),Math.cos(want-s.hd))*Math.min(1,dt*.35);
        var v=13+12*g, nx=s.x+Math.cos(s.hd)*v*dt, ny=s.y+Math.sin(s.hd)*v*dt;
        if(shipZone(nx,ny)===s.z){s.x=nx;s.y=ny}else s.tg=pickTarget(s)}
      var dir=Math.cos(s.hd||0)>=0?1:-1; s.face=(s.face===undefined?dir:s.face+(dir-s.face)*Math.min(1,dt*1.5));
      s.ph+=dt*(1.1+.5*g);                                   // rocking phase: integrated, so a gust never makes it jitter
      var amp=2.5+5*g, rot=amp*Math.sin(s.ph), bob=1.6*Math.sin(s.ph*.7+1);
      s.el.style.transform='translate('+s.x+'px,'+(s.y+bob)+'px) rotate('+rot+'deg) scale('+s.face.toFixed(3)+',1) translate('+(-s.w/2)+'px,'+(-s.h*.85)+'px)';
    });
  }
  /* ---------------- Verikh soars: body rises and sinks, wings open and close, feathers and fur stir ---------------- */
  var VG=$('verihG'),VWL=VG.querySelector('.vwl'),VWR=VG.querySelector('.vwr'),FO=$('featherO'),UO=$('furO'),vph=0,fph=0;
  function soar(dt){
    vph+=dt*(1.25+.5*g); fph+=dt*(10+14*g);
    var lift=Math.sin(vph), wing=Math.sin(vph+1.3);
    VG.style.transform='translateY('+(-4.5*lift).toFixed(2)+'px)';
    VWL.style.transform='rotate('+(-(2.6+1.6*g)*wing).toFixed(3)+'deg)';
    VWR.style.transform='rotate('+((2.2+1.4*g)*wing).toFixed(3)+'deg)';
    FO.setAttribute('dx',fph.toFixed(1)); FO.setAttribute('dy',(fph*.4).toFixed(1));
    UO.setAttribute('dx',(fph*.5).toFixed(1));
  }
  var lastW=0,lastF=performance.now(),lastSoar=0;
  (function loop(now){
    var dt=Math.min(.05,(now-lastF)/1000); lastF=now;
    cx+=(tx-cx)*.05; cy+=(ty-cy)*.05; if(reduce){cx=cy=0}
    zm+=(zT-zm)*.2; px+=(pxT-px)*.2; py+=(pyT-py)*.2;
    cvL.style.transform='translate('+(px-cx*22/zm)+'px,'+(py-cy*16/zm)+'px) scale('+(zm*1.0)+')';
    var TX=px-cx*22/zm, TY=py-cy*16/zm, L_=(1011-TX)/zm-971, T_=(275-TY)/zm-235, R_=1858-((2789-TX)/zm-971), B_=1357-((1552-TY)/zm-235);
    mapEl.style.clipPath='inset('+Math.max(0,T_-2).toFixed(1)+'px '+Math.max(0,R_-2).toFixed(1)+'px '+Math.max(0,B_-2).toFixed(1)+'px '+Math.max(0,L_-2).toFixed(1)+'px)';
    var p=(now-gustT)/GD; g=p>0&&p<1?Math.pow(Math.sin(p*Math.PI),2):0;
    stage.style.setProperty('--g',g.toFixed(3));
    if(false){
      DOL.forEach(function(d,i){var k=((now/1000-d.t0)%d.T)/1.5;            // each dolphin hops now and then
        if(k<1&&k>=0){var yv=-14*Math.sin(k*Math.PI),rt=-30+70*k;d.el.style.transform='translate('+(k*12-6)+'px,'+yv.toFixed(1)+'px) rotate('+rt.toFixed(1)+'deg)'}
        else d.el.style.transform='translateY('+(1.2*Math.sin(now/700+i)).toFixed(2)+'px)'})}
    var t=now/1000;
    if(!reduce){sailShips(dt,t); if(now-lastSoar>33){soar((now-lastSoar)/1000>0.2?0.033:(now-lastSoar)/1000);lastSoar=now}}
    else{SHIPS.forEach(function(s){s.el.style.transform='translate('+s.x+'px,'+s.y+'px) translate('+(-s.w/2)+'px,'+(-s.h*.85)+'px)'})}
    if(now-lastW>83&&!reduce){lastW=now; drawWaves(t)}
    requestAnimationFrame(loop);
  })(performance.now());


})();
