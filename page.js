/* ТингТаун · шаблон листа раздела. Общий для компьютера и телефона: обе версии берут разметку отсюда,
   а размеры и шрифты задают у себя. Наполнение — content.js.
   Какие блоки понимает шаблон (поле b раздела, по порядку сверху вниз):
     ['Заголовок', 'Текст']                 — глава: заголовок почерком + текст; абзацы разделяются пустой строкой (\n\n).
                                              Заголовок становится вехой на пути компаса.
     {img:'путь', alt:'что на картинке', cap:'подпись'} — картинка с подписью
     {links:[['Яндекс Музыка','https://…'], …]}         — ряд кнопок-ссылок (открываются в новой вкладке)
     {quote:'текст', who:'кто сказал'}                 — цитата
     {album:{title,year,cover,tracks:[…],links:[[…]]}}  — альбом: обложка, список треков, кнопки-ссылки
   Поле c — карточки (видео, работы, события): строка-заглушка или {title,cover,url}.
   Тексты вставляются как текст (знаки < > & безопасны). Наполнение приходит из content/*.json
   (см. content-data.js), этот файл только рисует. */
(function(){
  function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function paras(t){return String(t||'').split(/\n\s*\n/).map(function(x){return '<p>'+esc(x)+'</p>'}).join('')}
  function attr(t){return String(t||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
  function linkList(links){
    return '<ul class="sec-links">'+links.map(function(l){
      var ok=l[1]&&l[1]!=='#';
      return '<li><a class="sec-links__btn" href="'+attr(ok?l[1]:'#')+'"'+(ok?' target="_blank" rel="noopener"':' aria-disabled="true"')+'>'+esc(l[0])+'</a></li>'}).join('')+'</ul>';
  }
  function block(b){
    if(Array.isArray(b)){
      var h=b[0]?'<h3 class="sec-chapter__title" data-mile="'+attr(b[0])+'">'+esc(b[0])+'</h3>':'';
      return '<div class="sec-chapter">'+h+paras(b[1])+'</div>';
    }
    if(b.img) return '<figure class="sec-figure"><img src="'+attr(b.img)+'" alt="'+attr(b.alt)+'" loading="lazy">'+(b.cap?'<figcaption>'+esc(b.cap)+'</figcaption>':'')+'</figure>';
    if(b.links) return linkList(b.links);
    if(b.quote) return '<blockquote class="sec-quote"><p>'+esc(b.quote)+'</p>'+(b.who?'<p class="sec-quote__who">'+esc(b.who)+'</p>':'')+'</blockquote>';
    if(b.album){
      /* альбом — та же «глава»: название почерком слева, справа обложка, год, треки и кнопки-ссылки */
      var a=b.album;
      return '<div class="sec-chapter sec-album"><h3 class="sec-chapter__title" data-mile="'+attr(a.title)+'">'+esc(a.title)+'</h3>'
        +(a.year?'<p class="sec-album__year">'+esc(a.year)+'</p>':'')
        +(a.cover?'<img class="sec-album__cover" src="'+attr(a.cover)+'" alt="'+attr('Обложка альбома «'+(a.title||'')+'»')+'" loading="lazy">':'')
        +(a.tracks&&a.tracks.length?'<ol class="sec-album__tracks">'+a.tracks.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol>':'')
        +(a.links&&a.links.length?linkList(a.links):'')+'</div>';
    }
    return '';
  }
  // черновой текст-«рыба», пока Надя не дописала раздел: три главы, чтобы лист был длинным и компас работал
  var FISH=[
    ['Глава-образец','Здесь будет текст раздела. Надя дописывает его сама, по шаблону: заголовок главы, абзацы, картинка с подписью.\n\nАбзацы разделяются пустой строкой. Каждый заголовок главы появляется на пути компаса засечкой — по ней можно сразу перейти к главе.'],
    {quote:'Город звучит, звуки сплетаются в пульс, приходят друзья со своим звучанием — и рождается песня.',who:'ТингТаун'},
    ['Ещё одна глава','Текст-образец. Лист прокручивается колесом мыши, пальцем или компасом на правой полосе орнамента: тяните компас вниз — и лист поедет следом.\n\nЧем длиннее лист, тем длиннее пройденный путь от «С» к «Ю».'],
    ['Последняя глава','Текст-образец. В конце листа — дорога обратно, на карту или на реку.']
  ];
  /* шапка раздела: заголовок и вступление (на компьютере стоит в окне района слева, на телефоне — под картинкой района) */
  function head(s){
    return '<div class="sec-head"><h2 class="sec-title">'+esc(s.n)+'</h2>'+(s.lead?'<p class="sec-lead">'+esc(s.lead)+'</p>':'')+'</div>';
  }
  /* выходные данные — «последняя страница книги» в конце каждого листа. Имена в латинице уточняются. */
  var IMPRINT=[
    '© 2026 ТингТаун. Музыка и тексты — группа ТингТаун',
    'Карта города — [художница], 2011. Шрифт ТингТаун — по её почерку',
    'Фотографии — авторы снимков, указаны в альбомах',
    'Дизайн и сайт — [Анна]'
  ];
  /* s — раздел из content.js. o.head=false — без шапки (её рисует сама страница), o.cover — картинка-заглушка
     для карточек, пока нет настоящих обложек, o.fish=false — без глав-образцов, o.end — кнопка в конце листа */
  function render(s,o){
    o=o||{};
    var h=o.head===false?'':head(s);
    h+='<div class="sec-body">';
    (s.b||[]).forEach(function(b){h+=block(b)});
    if(s.c&&s.c.length) h+='<ul class="sec-cards">'+s.c.map(function(c,i){
      if(typeof c==='string') c={title:c};
      // настоящая обложка — как есть; без неё рисунок района-заглушка, разным кадром у каждой карточки
      var cover=c.cover
        ? '<div class="sec-cards__cover sec-cards__cover--img" style="background-image:url('+attr(c.cover)+')"></div>'
        : '<div class="sec-cards__cover"'+(o.cover?' style="background-image:url('+o.cover+');background-position:'+(20+i*23)%100+'% '+(30+i*17)%100+'%"':'')+'></div>';
      var card=cover+'<span class="sec-cards__cap">'+esc(c.title)+'</span>';
      if(c.url) card='<a class="sec-cards__link" href="'+attr(c.url)+'" target="_blank" rel="noopener">'+card+'</a>';
      return '<li class="sec-cards__item">'+card+'</li>'}).join('')+'</ul>';
    if(o.fish!==false&&s.sample!==false) FISH.forEach(function(b){h+=block(b)});
    h+='</div>';
    if(o.end) h+=o.end;
    h+='<footer class="sec-imprint">'+((window.TT&&TT.imprint)||IMPRINT).map(function(t){return '<p>'+esc(t)+'</p>'}).join('')+'</footer>';
    return h;
  }

  /* ---------- хвосты рукописного шрифта ----------
     У букв «ф», «р», «з», «у» хвосты уходят далеко вниз (у «ф» — на 1,33 высоты кегля), а шрифт заявляет браузеру
     только 0,3. Поэтому одинаковый отступ под заголовком не годится: под «Мифологией» он мал, под «Фото» — велик.
     fit() меряет каждый заголовок и раздвигает ровно настолько, чтобы хвост не задел ни одной буквы:
       — внутри многострочного заголовка добавляет межстрочный интервал;
       — под заголовком смотрит, что лежит ниже (строки текста, картинка, черта главы), и сдвигает это вниз,
         только если хвост действительно над чем-то висит (короткое вступление справа от хвоста не трогает);
       — в карточке добавляет поле снизу, чтобы хвост подписи не вылезал за край;
       — заголовок шире листа уменьшает, чтобы длинное слово («Литературный») не обрезалось.
     Чтобы глава не отрывалась от своего текста, над заголовком главы добавляется половина того, что
     прибавилось под ним: заголовок остаётся ближе к своему тексту, чем к предыдущей главе. */
  // глубина хвоста (в долях кегля, ниже строки) и где он по горизонтали относительно начала буквы
  // как убирать хвост из-под заголовка: 'wrap' — текст обтекает хвост, 'side' — вступление справа от заголовка,
  // 'push' — просто сдвинуть текст ниже. Для проб: ?lead=side в адресе.
  var MODE=(location.search.match(/[?&]lead=(wrap|side|push)\b/)||[])[1]||window.TT_LEAD||'wrap';
  var TAIL={'з':[0.82,-0.453,0.427],'р':[0.98,-0.035,0.195],'у':[0.67,-0.273,0.412],'ф':[1.333,0.393,0.583]};
  var TALL='ЁАБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯбдйкфё'; // буквы, поднимающиеся выше строчных
  var HAND='.sec-title,.sec-chapter__title,.sec-figure figcaption,.sec-quote__who,.sec-cards__cap';
  function chars(el){ // каждая буква: прямоугольник через Range, без изменения разметки
    var out=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n,r=document.createRange();
    while((n=w.nextNode())){for(var i=0;i<n.data.length;i++){var c=n.data[i];if(/\s/.test(c))continue;
      r.setStart(n,i);r.setEnd(n,i+1);var b=r.getClientRects()[0];if(b)out.push({c:c,l:b.left,r:b.right,t:b.top})}}
    return out;
  }
  function lines(el,fs){ // группируем буквы по строкам и находим линию шрифта у каждой строки
    var cs=chars(el); if(!cs.length) return [];
    var m=document.createElement('i'); m.style.cssText='display:inline-block;width:0;height:0;vertical-align:baseline';
    var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),t=w.nextNode(); if(!t) return [];
    t.parentNode.insertBefore(m,t); var k=m.getBoundingClientRect().bottom-cs[0].t; m.remove();
    var L=[]; cs.forEach(function(c){var ln=L[L.length-1];
      if(!ln||Math.abs(c.t-ln.t)>fs*0.35){ln={t:c.t,base:c.t+k,cs:[]};L.push(ln)} ln.cs.push(c)});
    return L;
  }
  function tails(ln,fs){return ln.cs.filter(function(c){return TAIL[c.c]}).map(function(c){var d=TAIL[c.c];
    return {x0:c.l+d[1]*fs,x1:c.l+d[2]*fs,y:ln.base+d[0]*fs}})}
  function obstacles(el,limit){ // что лежит ниже заголовка: строки текста, картинки, черты глав — до глубины хвоста
    var out=[],node=el,r=document.createRange();
    function take(e){
      var b=e.getBoundingClientRect(); if(b.top>limit) return true;
      var cs=getComputedStyle(e);
      if(parseFloat(cs.borderTopWidth)>0) out.push({x0:b.left,x1:b.right,y:b.top});
      if(e.tagName==='IMG'){out.push({x0:b.left,x1:b.right,y:b.top});return false}
      var w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n;
      while((n=w.nextNode())){if(!n.data.trim())continue;var p=n.parentNode,fsn=parseFloat(getComputedStyle(p).fontSize);
        r.selectNodeContents(n);[].forEach.call(r.getClientRects(),function(q){
          if(q.top<=limit) out.push({x0:q.left,x1:q.right,y:q.top+0.16*fsn})})}
      [].forEach.call(e.querySelectorAll('img'),function(im){var q=im.getBoundingClientRect();if(q.top<=limit)out.push({x0:q.left,x1:q.right,y:q.top})});
      return false;
    }
    while(node){var nx=node.nextElementSibling;
      while(!nx&&node.parentNode&&!node.parentNode.hasAttribute('data-fit-root')){node=node.parentNode;nx=node.nextElementSibling}
      if(!nx) break; if(take(nx)) break; node=nx}
    return out;
  }
  function fitOne(el){
    var cs=getComputedStyle(el),fs=parseFloat(cs.fontSize),clear=Math.max(5,fs*0.12);
    // 1. длинное слово шире листа — уменьшаем кегль (не меньше 60 %)
    // ширину меряем по самим буквам: scrollWidth у рукописного шрифта врёт из-за свисающих хвостов
    function over(){var b=el.getBoundingClientRect(),cs2=getComputedStyle(el),R=b.right-parseFloat(cs2.paddingRight);
      return chars(el).some(function(c){return c.r>R+1})}
    var f0=fs; while(over()&&fs>f0*0.6){fs=Math.round(fs*0.94);el.style.fontSize=fs+'px'}
    // 1а. перенос на две строки, а чуть мельче заголовок встаёт в одну — берём одну строку:
    //     хвосты первой строки иначе повисают над второй, и строки приходится далеко разводить
    if(lines(el,fs).length===2){
      var keep=fs,f=fs; while(f>f0*0.82){f=Math.round(f*0.96);el.style.fontSize=f+'px';if(lines(el,f).length===1){keep=f;break}}
      fs=keep; el.style.fontSize=keep===f0?'':keep+'px';
    }
    // 2. хвосты строки над буквами следующей строки того же заголовка — раздвигаем интервал
    for(var pass=0;pass<3;pass++){
      var L=lines(el,fs),need=0;
      for(var i=0;i+1<L.length;i++) tails(L[i],fs).forEach(function(tl){L[i+1].cs.forEach(function(c){
        if(c.r<tl.x0-clear||c.l>tl.x1+clear) return;
        var top=L[i+1].base-(TALL.indexOf(c.c)>=0?0.84:0.52)*fs; need=Math.max(need,tl.y+clear-top)})});
      if(need<=0.5) break;
      var lh=parseFloat(getComputedStyle(el).lineHeight)||fs*1.1; el.style.lineHeight=(lh+need)+'px';
    }
    // 3. хвосты последних строк над тем, что ниже
    L=lines(el,fs); var T=[]; L.forEach(function(ln){T=T.concat(tails(ln,fs))}); if(!T.length) return;
    var deepest=Math.max.apply(null,T.map(function(t){return t.y}));
    if(el.classList.contains('sec-cards__cap')){el=el.parentNode;cs=getComputedStyle(el); // в карточке: хвост не должен вылезать за нижний край
      // подпись поднимаем внутри карточки, а не растягиваем её: все карточки ряда остаются одной высоты
      var b=el.getBoundingClientRect(),over=deepest+4-b.bottom;
      if(over>0){var list=el.parentNode,cur=parseFloat(list.getAttribute('data-tail')||0),pad=parseFloat(cs.paddingBottom)+over;
        if(pad>cur){list.setAttribute('data-tail',pad);[].forEach.call(list.children,function(c){c.style.paddingBottom=pad+'px'})}}
      return;
    }
    // вариант «сбоку»: короткое вступление встаёт справа от однострочного заголовка раздела
    var head=el.parentNode, side=false;
    if(MODE==='side'&&el.classList.contains('sec-title')&&head.classList.contains('sec-head')&&L.length===1){
      var lead=head.querySelector('.sec-lead'), hw=head.clientWidth, tw=Math.max.apply(null,L[0].cs.map(function(c){return c.r}))-L[0].cs[0].l;
      if(lead&&hw-tw-40>=Math.min(300,hw*0.34)){head.classList.add('sec-head--side');side=true;
        L=lines(el,fs);T=[];L.forEach(function(ln){T=T.concat(tails(ln,fs))});deepest=Math.max.apply(null,T.map(function(t){return t.y}))}
    }
    function hits(){var ob=obstacles(side?head:el,deepest+clear+2),push=0,hx=0,first=null;
      T.forEach(function(t){ob.forEach(function(o){if(o.x1<t.x0-clear||o.x0>t.x1+clear) return;
        var d=t.y+clear-o.y; if(d>0){push=Math.max(push,d);hx=Math.max(hx,t.x1+clear)}})});
      return {push:push,hx:hx}}
    var h=hits(), push=h.push;
    // вариант «обтекание»: строки текста рядом с хвостом начинаются правее него, ниже хвоста — на обычном месте
    var nx=el.nextElementSibling;
    if(MODE!=='push'&&!side&&push>0.5&&nx&&nx.tagName==='P'){
      var nb=nx.getBoundingClientRect(), W=Math.ceil(h.hx-nb.left)+2, H=deepest+clear-nb.top,
          lh=parseFloat(getComputedStyle(nx).lineHeight)||20;
      // единое правило для всех страниц: текст стоит на своём обычном месте под заголовком,
      // хвост не сдвигает его вниз, а строки рядом с хвостом начинаются правее него.
      // Вниз — только если хвост так далеко справа, что рядом с ним не осталось места для текста.
      // Правило одно для всех страниц:
      //  — обычно текст стоит под заголовком и чуть опускается, если хвост его задевает (ровный левый край, как везде);
      //  — обход хвоста — только когда хвост входит клином в самое начало строки (левые ~40 % колонки)
      //    и сдвиг вниз дал бы разрыв больше строки текста. На деле это длинная «ф» в начале заголовка:
      //    «Мифология», «Афиша». Главы ведут себя так же, как вступление.
      var col=nx.parentNode.clientWidth;
      if(push>lh*1.1&&W>0&&W<=col*0.42&&H>0){
        if(nb.height<=lh*4.2){ // короткий абзац отодвигаем вправо целиком: край текста остаётся ровным
          nx.style.paddingLeft=W+'px';
        }else{ // длинный — обтекает хвост, ниже хвоста строки возвращаются к краю
          var g=document.createElement('span'); g.className='sec-tailgap'; g.setAttribute('aria-hidden','true');
          g.style.cssText='float:left;width:'+W+'px;height:'+H+'px'; nx.insertBefore(g,nx.firstChild);
        }
        // отступ у хвоста не должен сужать вступление: колонку расширяем на ширину отступа
        var mw=parseFloat(getComputedStyle(nx).maxWidth); if(mw) nx.style.maxWidth=(mw+W)+'px';
        nx.setAttribute('data-tailfix','');
        push=hits().push;
        // хвост длиннее короткого вступления и задевает то, что ниже (черту главы) —
        // место добавляем под вступлением: расстояние «заголовок — вступление» остаётся одинаковым на всех страницах
        if(push>0.5){nx.style.marginBottom=(parseFloat(getComputedStyle(nx).marginBottom)+push)+'px';push=0}
      }
    }
    if(push>0.5){
      if(side){head.style.marginBottom=(parseFloat(getComputedStyle(head).marginBottom)+push)+'px';return}
      el.style.marginBottom=(parseFloat(cs.marginBottom)+push)+'px';
      // иерархия: глава держится ближе к своему тексту, чем к предыдущей
      var ch=el.parentNode; if(ch.classList.contains('sec-chapter')&&ch.previousElementSibling){
        ch.style.paddingTop=(parseFloat(getComputedStyle(ch).paddingTop)+push*0.5)+'px'}
    }
  }
  function fit(root){
    if(!root) return;
    var els=[].slice.call(root.querySelectorAll(HAND));
    // сброс прошлых подгонок (после поворота экрана или смены ширины окна)
    [].forEach.call(root.querySelectorAll('.sec-tailgap'),function(g){g.remove()});
    [].forEach.call(root.querySelectorAll('[data-tailfix]'),function(p){p.style.maxWidth=p.style.paddingLeft=p.style.marginBottom='';p.removeAttribute('data-tailfix')});
    [].forEach.call(root.querySelectorAll('.sec-head'),function(h){h.classList.remove('sec-head--side');h.style.marginBottom=''});
    els.forEach(function(el){el.style.fontSize=el.style.lineHeight=el.style.marginBottom=el.style.paddingBottom='';
      if(el.parentNode.classList.contains('sec-chapter')) el.parentNode.style.paddingTop=''});
    [].forEach.call(root.querySelectorAll('[data-tail]'),function(l){l.removeAttribute('data-tail')});
    els.forEach(fitOne); // сверху вниз: каждый сдвиг учитывается следующими замерами
  }
  var timer=0,roots=[];
  function watch(root){
    root.setAttribute('data-fit-root','');
    if(roots.indexOf(root)<0) roots.push(root);
    fit(root);
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){fit(root)});
    [].forEach.call(root.querySelectorAll('img'),function(im){if(!im.complete)im.addEventListener('load',function(){fit(root)},{once:true})});
  }
  addEventListener('resize',function(){clearTimeout(timer);timer=setTimeout(function(){roots.forEach(fit)},120)});
  window.TTPage={render:render,head:head,fit:watch};
})();
