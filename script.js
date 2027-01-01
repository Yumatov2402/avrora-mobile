/* Avrora Mobile — fan portal script */
var CONFIG = {
  officialSite: '',  // официальный сайт (пока пусто — кнопка «Начать играть» ведёт на блок скачивания)
  forum: ''          // форумный сайт с гайдами (заполнишь — «Гайды» будет вести туда)
};
/* Уточнение: CONFIG можно заполнить в любой момент — сайт подхватит адреса сам. */

(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  /* --- Меню --- */
  var burger=$('#burger'), menu=$('#menu'), close=$('#menuClose');
  function setMenu(o){ if(!menu) return; menu.classList.toggle('open',o); if(burger)burger.classList.toggle('on',o); if(menu)menu.setAttribute('aria-hidden',String(!o)); if(burger)burger.setAttribute('aria-expanded',String(o)); document.body.style.overflow=o?'hidden':''; }
  if(burger) burger.addEventListener('click',function(){ setMenu(!menu.classList.contains('open')); });
  if(close) close.addEventListener('click',function(){ setMenu(false); });
  if(menu) $$('a',menu).forEach(function(a){ a.addEventListener('click',function(){ setMenu(false); }); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') setMenu(false); });

  /* --- Аккордеоны --- */
  $$('.acc-btn').forEach(function(b){
    b.addEventListener('click',function(){
      var acc=b.closest('.acc'), body=acc.querySelector('.acc-body'), was=acc.classList.contains('open');
      acc.classList.toggle('open',!was);
      body.style.maxHeight=was?'0px':body.scrollHeight+'px';
    });
  });

  /* --- Фильтр терминов --- */
  var chips=$('#termFilter'), grid=$('#termsGrid');
  if(chips&&grid){
    $$('.chip',chips).forEach(function(c){
      c.addEventListener('click',function(){
        $$('.chip',chips).forEach(function(x){x.classList.remove('active')});
        c.classList.add('active');
        var f=c.dataset.f;
        $$('.term',grid).forEach(function(t){ t.style.display=(f==='all'||t.dataset.cat===f)?'':'none'; });
      });
    });
  }

  /* --- Поиск по сайту (на главной) --- */
  var DATA=[
    {t:'Старт новичка',d:'Установка, персонаж, первые шаги',u:'start.html',w:'старт новичок установка персонаж'},
    {t:'Курьер',d:'Работа: быстрый старт без требований',u:'jobs.html',w:'курьер работа доход доставка'},
    {t:'Таксист',d:'Работа: лицензия и заказы',u:'jobs.html',w:'таксист работа такси заказы'},
    {t:'Дальнобойщик',d:'Работа: рейсы по всей карте',u:'jobs.html',w:'дальнобойщик грузы рейсы работа'},
    {t:'Городская больница (ГБ)',d:'Фракция: лечение и вызовы',u:'factions.html',w:'гб больница медик фракция'},
    {t:'Армия / ВЧ',d:'Фракция: сборы и нормативы',u:'factions.html',w:'армия вч военная часть фракция'},
    {t:'МВД',d:'Фракция: патрули и академия',u:'factions.html',w:'мвд полиция патруль фракция силовые'},
    {t:'Правила для игроков',d:'DM, MG, NonRP и чат-правила',u:'rules.html',w:'правила dm mg nonrp бан мут'},
    {t:'Термины RP',d:'IC, OOC, MG, PG, DM и другие',u:'terms.html',w:'термины rp ic ooc глоссарий'},
    {t:'Баги и помощь',d:'Не грузит, вылетает, пропал транспорт',u:'bugs.html',w:'баги помощь вылетает не грузит'},
    {t:'Скачать игру',d:'Google Play и RuStore',u:'index.html#download',w:'скачать google play rustore установить'},
    {t:'Социальные сети',d:'Telegram, Discord, VK, YouTube',u:'index.html#community',w:'соцсети телеграм дискорд вк ютуб'}
  ];
  var input=$('#searchInput'), panel=$('#searchPanel');
  if(input&&panel){
    var timer=null;
    function render(q){
      q=q.trim().toLowerCase();
      if(!q){ panel.classList.remove('open'); return; }
      var hits=DATA.filter(function(i){ return (i.t+' '+i.d+' '+i.w).toLowerCase().indexOf(q)!==-1 }).slice(0,7);
      panel.innerHTML=hits.length
        ? hits.map(function(i){ return '<a class="s-hit" href="'+i.u+'"><b>'+i.t+'</b><span>'+i.d+'</span></a>' }).join('')
        : '<div class="s-empty">Ничего не нашлось. Попробуй: «армия», «DM», «работа».</div>';
      panel.classList.add('open');
    }
    input.addEventListener('input',function(){ clearTimeout(timer); timer=setTimeout(function(){ render(input.value); },150); });
    input.addEventListener('keydown',function(e){ if(e.key==='Enter'){ clearTimeout(timer); render(input.value); } });
    document.addEventListener('click',function(e){ if(!e.target.closest('.search-wrap')) panel.classList.remove('open'); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') panel.classList.remove('open'); });
  }

  /* --- Появление блоков (лёгкое) --- */
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    },{threshold:.12});
    $$('.sec').forEach(function(s){ s.classList.add('reveal'); io.observe(s); });
  }
})();
