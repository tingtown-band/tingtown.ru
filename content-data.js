/* ТингТаун · наполнение из файлов content/*.json (их правит админка Pages CMS, см. .pages.yml).
   Порядок работы: content.js кладёт в window.TT стартовые тексты (они же — запасные),
   этот файл при загрузке запрашивает content/site.json и content/sections/<раздел>.json,
   переводит их в формат шаблона page.js и поверх стартовых текстов выставляет свежие.
   Если файл не загрузился (сайт открыт с диска, нет сети, файл повреждён) — остаётся стартовый текст
   этого раздела, страница работает как раньше. view-switch.js ждёт TTContent.ready и только потом запускает карту/реку. */
(function(){
  var DIR='content/';   // от корня сайта (index.html)
  var SAFE_URL=/^(https?:|mailto:|tel:)/i;

  /* адрес из админки → путь, который понимает страница из папки pc/ или m/ (там стоит <base>) */
  function asset(p){
    p=String(p||'').trim();
    if(!p) return '';
    if(/^(https?:)?\/\//i.test(p)) return p;
    return '../'+p.replace(/^\/+/,'').replace(/[\s"'()<>\\]/g,encodeURIComponent);
  }
  /* ссылка: только https/http/почта/телефон или файл сайта; всё остальное (javascript: …) отбрасываем */
  function link(u){
    u=String(u||'').trim();
    if(!u) return '';
    if(SAFE_URL.test(u)) return u;
    if(/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';
    return asset(u);
  }
  function list(x){return Array.isArray(x)?x:[]}
  function text(x){return x==null?'':String(x)}

  function links(items){
    return list(items).map(function(l){
      return [text(l&&l.title),link(l&&(l.url||l.file))];
    }).filter(function(l){return l[0]||l[1]});
  }

  function block(b){
    if(!b) return null;
    switch(b.type){
      case 'chapter': return [text(b.title),text(b.text)];
      case 'picture': return b.image?{img:asset(b.image),alt:text(b.alt),cap:text(b.caption)}:null;
      case 'links':   return {links:links(b.items)};
      case 'quote':   return b.text?{quote:text(b.text),who:text(b.who)}:null;
      case 'album':   return {album:{
          title:text(b.title),year:text(b.year),cover:asset(b.cover),
          tracks:list(b.tracks).map(text).filter(Boolean),links:links(b.links)}};
    }
    return null;
  }

  function card(c){
    return {title:text(c&&c.title),cover:asset(c&&c.cover),url:link(c&&c.url)};
  }

  function fetchJson(name){
    return fetch(new URL(DIR+name,location.href).href,{cache:'no-cache'}).then(function(r){
      if(!r.ok) throw new Error(name+' '+r.status);
      return r.json();
    });
  }

  function apply(){
    var TT=window.TT;
    if(!TT||!window.fetch||!window.Promise) return Promise.resolve();
    var jobs=[fetchJson('site.json').then(function(d){
      if(typeof d.vk==='string'&&(!d.vk||/^https?:/i.test(d.vk.trim()))) TT.vk=d.vk.trim();
      if(list(d.imprint).length) TT.imprint=list(d.imprint).map(text);
    }).catch(function(){})];
    TT.sections.forEach(function(s){
      if(s.ext) return;
      jobs.push(fetchJson('sections/'+s.k+'.json').then(function(d){
        s.lead=text(d.lead);
        s.b=list(d.blocks).map(block).filter(Boolean);
        s.c=list(d.cards).map(card).filter(function(c){return c.title||c.cover});
        s.sample=d.sample!==false;
      }).catch(function(){}));
    });
    return Promise.all(jobs);
  }

  window.TTContent={ready:apply()};
})();
