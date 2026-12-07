/* Старые адреса /pc/index.html и /m/index.html: ведём на общий адрес сайта, сохраняя #раздел.
   Версию выбирает главная страница по экрану; эта ссылка её не закрепляет. */
(function(){
  var q=location.search.replace(/[?&]v=(pc|m)\b/g,'').replace(/^&/,'?');
  if(q==='?') q='';
  var home=location.protocol==='file:'?'../index.html':'../';
  location.replace(home+q+location.hash);
})();
