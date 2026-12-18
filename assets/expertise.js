(()=>{
 const q=s=>document.querySelector(s),all=s=>document.querySelectorAll(s)
 const chat=q('.nx-chat'), widget=q('.nx-widget'), choices=q('.nx-options')
 function toggleChat(state){choices.hidden=!state;chat.setAttribute('aria-expanded',String(state))}
 chat.addEventListener('click',()=>toggleChat(choices.hidden))
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!choices.hidden){toggleChat(false);chat.focus()}})
 document.addEventListener('click',e=>{if(!e.target.closest('.nx-widget'))toggleChat(false)})
 const sc=()=>{widget.hidden=window.scrollY<80;if(widget.hidden)toggleChat(false)}
 window.addEventListener('scroll',sc,{passive:true});sc()
 function open(id){
   const el=document.getElementById(id)
   toggleChat(false)
   el.showModal()
   el.scrollTop=0
 }
 all('[data-nx-open]').forEach(x=>x.addEventListener('click',()=>open(x.dataset.nxOpen)))
 all('.nx-layer').forEach(el=>{
  el.addEventListener('click',e=>{
   const box=el.getBoundingClientRect()
   if(e.target.closest('[data-nx-close],a[href^="#"]')||e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)el.close()
  })
 })
 all('.nx-form form').forEach(form=>{
  const msg=form.querySelector('.success-block')
  form.addEventListener('submit',e=>{e.preventDefault();msg.textContent='Это локальная копия сайта. Заявка не отправлена.'})
  form.addEventListener('input',()=>{msg.textContent=''})
 })
 const domain=q('#url_audit')
 const nextAudit=document.createElement('a')
 nextAudit.className='nx-results'
 nextAudit.target='_blank'
 nextAudit.rel='noopener noreferrer'
 nextAudit.hidden=true
 domain.form.append(nextAudit)
 domain.form.addEventListener('submit',e=>{
  e.preventDefault()
  const url=domain.value.trim()
  let parsed
  try{
   parsed=new URL(url.includes('://')?url:'https://'+url)
   if(!/^https?:$/.test(parsed.protocol)||!parsed.hostname.includes('.')||parsed.username||parsed.password||!parsed.hostname.split('.').every(part=>/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/i.test(part)))throw Error()
  }catch{domain.setCustomValidity('Введите адрес сайта');domain.reportValidity();return}
  nextAudit.href='https://start.optimism.ru/'+parsed.hostname+'#main'
  nextAudit.textContent='Получить аудит '+parsed.hostname+' ↗'
  nextAudit.hidden=false
  nextAudit.focus()
 })
 domain.addEventListener('input',()=>{nextAudit.hidden=true;domain.setCustomValidity('')})
 if(location.hash==='#form-popup-3')open('form-popup-3')
 const count=q('.nx-count'),items=all('.nx-count .slideit-list>span')
 let i=0
 function next(){
  items[i].classList.remove('active')
  i=(i+1)%items.length
  items[i].classList.add('active')
 }
 count.addEventListener('click',next)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{
  if(!document.hidden&&!count.matches(':hover,:focus')&&count.getBoundingClientRect().top<innerHeight)next()
 },4000)
 const cookies=q('.nx-footer [data-opt-cookie]'),link=cookies.querySelector('a')
 let off=false
 try{off=localStorage.getItem('nx-opt-cookie')==='off'}catch{}
 function apply(){
  link.textContent=off?'принять cookies':'отключить cookies'
  cookies.lastChild.textContent=off?' для вашего удобства.':' для вашего спокойствия.'
 }
 link.addEventListener('click',e=>{
  e.preventDefault()
  off=!off
  try{localStorage.setItem('nx-opt-cookie',off?'off':'on')}catch{}
  apply()
 })
 apply()
})()

;
/* Constant brand. Nine topics. Authored canvas depth field, no external animation library. */
(() => {
  const services = [
  {
    "title": "SEO-продвижение",
    "href": "https://optimism.ru/services/prodvijenie-saytov-seo/",
    "description": "Ваш бизнес — в центре поиска. Стратегия, технологии и контент, которые помогают клиентам выбрать вас.",
    "words": [
      "Поисковые запросы",
      "Индексация",
      "Семантика",
      "SEO",
      "Структура сайта",
      "Поисковая выдача",
      "Контент",
      "Яндекс",
      "Google",
      "Внутренние ссылки",
      "Оптимизация",
      "Технический аудит",
      "Органический трафик",
      "Видимость",
      "Скорость сайта",
      "Страницы входа"
    ],
    "light": [
      15,
      72
    ]
  },
  {
    "title": "Интернет-реклама",
    "href": "https://optimism.ru/services/advertising/context/",
    "description": "Внимание нужной аудитории. Соединяем стратегию кампаний и посадочные страницы, чтобы работать со всем путём к обращению.",
    "words": [
      "Реклама",
      "Аудитория",
      "Поисковые кампании",
      "Посадочная страница",
      "Объявления",
      "Медиаплан",
      "Бюджет",
      "Ключевые фразы",
      "Ретаргетинг",
      "Яндекс Директ",
      "Конверсия",
      "Креатив",
      "Целевой трафик",
      "Сегменты",
      "Аналитика",
      "Обращения"
    ],
    "light": [
      85,
      65
    ]
  },
  {
    "title": "Аналитика и UX",
    "href": "https://optimism.ru/services/analytics/",
    "description": "Точность, которая меняет решения. Исследуем путь клиента и находим потенциал роста в данных и интерфейсе.",
    "words": [
      "Аналитика",
      "UX",
      "Путь клиента",
      "События",
      "Вебвизор",
      "Воронка",
      "Конверсия",
      "Интерфейс",
      "Формы",
      "Карта кликов",
      "Цели",
      "Точки роста",
      "Пользовательский опыт",
      "Исследования",
      "Гипотезы",
      "Яндекс Метрика"
    ],
    "light": [
      20,
      20
    ]
  },
  {
    "title": "Разработка сайтов",
    "href": "https://optimism.ru/services/sitemaking/",
    "description": "Сайт, достойный ваших амбиций. Соединяем образ бренда, технологии и удобство в каждом пользовательском сценарии.",
    "words": [
      "Разработка",
      "Интерфейс",
      "Прототип",
      "Структура",
      "Скорость",
      "Адаптивность",
      "Каталог",
      "Интеграции",
      "Тестирование",
      "Навигация",
      "Дизайн",
      "Сайт",
      "CMS",
      "Архитектура",
      "Код",
      "Запуск"
    ],
    "light": [
      80,
      25
    ]
  },
  {
    "title": "Контент-маркетинг",
    "href": "https://optimism.ru/services/content/kontent-marketing/",
    "description": "Экспертность, которую замечают. Раскрываем ценность продукта в материалах, которые отвечают на вопросы вашей аудитории.",
    "words": [
      "Контент",
      "Редакция",
      "Экспертиза",
      "Истории",
      "Статьи",
      "Блог",
      "Содержание",
      "Редплан",
      "Продукт",
      "Форматы",
      "Интервью",
      "Сценарий",
      "Материалы",
      "Дистрибуция",
      "Коммуникация",
      "Читатель"
    ],
    "light": [
      10,
      65
    ]
  },
  {
    "title": "Социальные сети",
    "href": "https://optimism.ru/services/smm/",
    "description": "У бренда есть голос. Помогаем ему звучать в социальных сетях — через стратегию, содержание и диалог с аудиторией.",
    "words": [
      "Соцсети",
      "Сообщество",
      "Контент",
      "Telegram",
      "ВКонтакте",
      "Аудитория",
      "Публикации",
      "Диалог",
      "Подписчики",
      "Стратегия",
      "Видео",
      "Реакции",
      "Продвижение",
      "Форматы",
      "Вовлечение",
      "Бренд"
    ],
    "light": [
      90,
      70
    ]
  },
  {
    "title": "Продвижение бренда",
    "href": "#service-brand",
    "description": "Бренд, который выбирают осознанно. Выстраиваем позиционирование и коммуникации вокруг вашей сильной идеи.",
    "words": [
      "Бренд",
      "Позиционирование",
      "Узнаваемость",
      "Коммуникация",
      "Репутация",
      "Ценности",
      "Стратегия",
      "Аудитория",
      "Образ",
      "Смысл",
      "Медиа",
      "Каналы",
      "Сообщение",
      "Восприятие",
      "Доверие",
      "Выбор"
    ],
    "light": [
      20,
      50
    ]
  },
  {
    "title": "Разработка AI-агента",
    "href": "#service-ai",
    "description": "Интеллект становится частью команды. Проектируем AI-агентов под ваши данные, процессы и рабочие инструменты.",
    "words": [
      "AI-агент",
      "База знаний",
      "Интеграции",
      "Диалог",
      "Данные",
      "Рабочие процессы",
      "Автоматизация",
      "Контекст",
      "Сценарии",
      "Инструменты",
      "Задачи",
      "Модели",
      "API",
      "Ассистент",
      "Контроль",
      "Команда"
    ],
    "light": [
      75,
      20
    ]
  },
  {
    "title": "GEO-продвижение",
    "href": "#service-geo",
    "description": "Новая среда поиска. Работаем с контентом и фактами, чтобы экспертиза вашего бренда была понятна генеративным системам.",
    "words": [
      "GEO",
      "Генеративный поиск",
      "Ответы AI",
      "Упоминания",
      "Источники",
      "Факты",
      "Бренд",
      "Контекст",
      "Нейросети",
      "Структура контента",
      "Цитирование",
      "Поиск",
      "Экспертиза",
      "Видимость",
      "Знания",
      "Релевантность"
    ],
    "light": [
      15,
      30
    ]
  }
];
  const hero = document.querySelector('.hero-typographic');
  if (!hero) return;
  const buttons = [...hero.querySelectorAll('[data-slide]')];
  const copy = hero.querySelector('.hero-service-copy');
  const serviceLink = hero.querySelector('#hero-service-link');
  const actions = hero.querySelector('.home-actions');
  const canvas = hero.querySelector('canvas');
  const context = canvas.getContext('2d', {alpha: true});
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const field = hero.querySelector('.hero-atmosphere');
  let active = 3, elapsed = 0, previous = 0, frame = 0, lastPaint = 0;
  let visible = true, focused = false, actionFocused = false, actionHovered = false, running = false;
  let width = 0, height = 0, density = 1, burst = 0;
  let words = [], sprites = [], oldField = null, fieldStarted = 0, copyAnimations = [];

  // Deterministic spacing keeps the same topic recognisable on revisit.
  function random(seed) {const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453;return v - Math.floor(v);}
  function buildField() {
    if (!context || !width || !height) return;
    const pool = services[active].words;
    const baseSize = width < 700 ? 24 : Math.min(38, width / 75);
    // Cache text once; no per-frame font rasterisation, blur, or canvas filters.
    sprites = pool.map((text, i) => {
      const sprite = document.createElement('canvas');
      const c = sprite.getContext('2d');
      const size = Math.round(baseSize * (i % 4 === 0 ? 1.2 : 1));
      c.font = `700 ${size}px Manrope, sans-serif`;
      sprite.width = Math.ceil(c.measureText(text).width) + 8;
      sprite.height = Math.ceil(size * 1.5);
      c.font = `700 ${size}px Manrope, sans-serif`;
      c.textBaseline = 'middle';
      c.fillStyle = i % 3 === 0 ? '#56d1f5' : '#80b9de';
      c.fillText(text, 4, sprite.height / 2);
      return sprite;
    });
    const count = width < 700 ? 38 : 64;
    words = Array.from({length: count}, (_, i) => ({
      x:(random(i + active * 51 + 1) - .5) * 2.8,
      y:(random(i + active * 37 + 77) - .5) * 2.2,
      z:.32 + random(i + 193) * 1.55,
      sprite:i % sprites.length
    }));
    render(0);
  }
  function resize() {
    oldField = null;
    const bounds = field.getBoundingClientRect();
    width = bounds.width;height = bounds.height;
    density = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(3000000 / (width * height)));
    canvas.width = Math.round(width * density);canvas.height = Math.round(height * density);
    buildField();
  }
  function render(delta) {
    if (!context || !width) return;
    context.setTransform(density, 0, 0, density, 0, 0);
    context.clearRect(0, 0, width, height);
    const mix = oldField ? Math.min(1, (performance.now() - fieldStarted) / 850) : 1;
    if (oldField && mix < 1) {
      context.globalAlpha = 1 - mix;
      context.drawImage(oldField, 0, 0, oldField.width, oldField.height, 0, 0, width, height);
    } else oldField = null;
    burst = Math.max(0, burst - delta / 1000);
    for (const word of words) {
      word.z -= delta * .000045 * (1 + burst * 1.2);
      if (word.z < .24) word.z += 1.63;
      const depth = .85 / word.z;
      const x = width / 2 + word.x * width * .48 * depth;
      const y = height * .47 + word.y * height * .51 * depth;
      const sprite = sprites[word.sprite];
      const w = sprite.width * depth, h = sprite.height * depth;
      if (x < -w || x > width + w || y < -h || y > height + h) continue;
      const enter = Math.min(1, (1.87 - word.z) / .3);
      const leave = Math.min(1, (word.z - .24) / .18);
      context.globalAlpha = Math.max(0, enter * leave * (.19 + .2 * depth)) * mix;
      context.drawImage(sprite, x - w / 2, y - h / 2, w, h);
    }
    context.globalAlpha = 1;
  }
  function select(index, manual = false) {
    elapsed = 0;
    if (index === active) return;
    if (context && !motion.matches && running && !focused && !actionFocused && !actionHovered) {
      oldField = document.createElement('canvas');oldField.width = canvas.width;oldField.height = canvas.height;
      oldField.getContext('2d').drawImage(canvas, 0, 0);fieldStarted = performance.now();
    } else oldField = null;
    active = index;
    const service = services[active];
    serviceLink.setAttribute('href', service.href);
    serviceLink.setAttribute('aria-label', 'К услуге «' + service.title + '»');
    serviceLink.dataset.cta = 'hero-service-' + active;
    buttons.forEach((button, i) => {
      button.classList.toggle('is-active', i === active);
      button.setAttribute('aria-pressed', String(i === active));
    });
    copy.setAttribute('aria-live', manual ? 'polite' : 'off');
    hero.querySelector('#hero-service-title').textContent = service.title;
    hero.querySelector('#hero-service-description').textContent = service.description;
    hero.dataset.activeService = String(active);
    hero.style.setProperty('--flow-x', service.light[0] + '%');
    hero.style.setProperty('--flow-y', service.light[1] + '%');
    // The background changes its subject; the brand and actions never move.
    buildField();burst = motion.matches ? 0 : 1;
    copyAnimations.forEach(animation=>animation.cancel());copyAnimations=[];
    if (!motion.matches) {
      [hero.querySelector('#hero-service-title'), hero.querySelector('#hero-service-description')].forEach((node,i)=>{
        copyAnimations.push(node.animate([
          {clipPath:'inset(0 0 25% 0)',transform:'translateY(10px)',opacity:.3},
          {clipPath:'inset(0)',transform:'translateY(0)',opacity:1}
        ],{duration:650,delay:i*70,fill:'backwards',easing:'cubic-bezier(.16,1,.3,1)'}));
      });
    }
    if (manual) hero.dispatchEvent(new CustomEvent('optimism:interaction', {
      bubbles:true, detail:{event:'hero_service_select',page:'homepage-preview',block:'N-01',target:String(index)}
    }));
  }
  function sync() {
    const shouldRun = !document.getElementById("audit-dialog")?.open && !motion.matches && visible && !focused && !actionFocused && !actionHovered && !document.hidden;
    hero.classList.toggle('is-paused', !shouldRun);
    if (shouldRun && !running) {running = true;previous = performance.now();frame = requestAnimationFrame(tick);}
    if (!shouldRun && running) {
      running = false;cancelAnimationFrame(frame);
      // Settle the selected topic before pausing a blend midway (focus / hidden / offscreen).
      oldField = null;render(0);
    }
  }
  function tick(now) {
    if (!running) return;
    const delta = Math.min(now - previous, 80);previous = now;
    elapsed += delta;
    if (now - lastPaint >= 32) {
      render(motion.matches ? 0 : now - lastPaint > 100 ? 32 : now - lastPaint);
      lastPaint = now;
    }
    if (elapsed >= 5000) select((active + 1) % services.length);
    frame = requestAnimationFrame(tick);
  }
  buttons.forEach((button, i) => {
    button.addEventListener('click', event => {focused = event.detail === 0;select(i, true);sync();});
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (i + 1) % buttons.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (i + buttons.length - 1) % buttons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = buttons.length - 1;
      if (next === undefined) return;
      event.preventDefault();buttons[next].focus();select(next, true);
    });
  });
  hero.querySelector('.hero-services').addEventListener('focusin', () => {focused=true;sync();});
  hero.querySelector('.hero-services').addEventListener('focusout', event => {
    if (!event.relatedTarget || !hero.querySelector('.hero-services').contains(event.relatedTarget)) {focused=false;sync();}
  });
  // Keep the selected destination stable while the visitor points at or focuses an action.
  actions.addEventListener('pointerenter', () => {actionHovered=true;sync();});
  actions.addEventListener('pointerleave', () => {actionHovered=false;sync();});
  actions.addEventListener('focusin', () => {actionFocused=true;sync();});
  actions.addEventListener('focusout', event => {actionFocused=!!event.relatedTarget&&actions.contains(event.relatedTarget);sync();});
  serviceLink.addEventListener('click', event => {
    const href=serviceLink.getAttribute('href');
    if(!href.startsWith('#')||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const target=document.querySelector(href);if(!target)return;
    event.preventDefault();
    target.dispatchEvent(new CustomEvent('optimism:service-open',{bubbles:true}));
    
    history.pushState(null,'',href);
  });
  document.addEventListener('visibilitychange', sync);document.addEventListener('audit:toggle',sync);
  new IntersectionObserver(entries => {
    visible=entries[0].isIntersecting;
    document.body.classList.toggle('hero-in-view',visible);sync();
  },{threshold:.15}).observe(hero);
  motion.addEventListener('change', () => {oldField=null;copyAnimations.forEach(a=>a.cancel());copyAnimations=[];sync();render(0);});
  if (context) {
    hero.classList.add('hero-has-canvas');
    new ResizeObserver(resize).observe(field);
    document.fonts.ready.then(resize);
  }
  sync();

})();

/* Фирменное «О». Оптическое кольцо из повёрнутых пластин. */
(()=>{
const c=document.querySelector('#prism'),ctx=c.getContext('2d');
if(!ctx)return;
const {sin,cos,PI,pow,abs}=Math;
c.width=c.height=1620;
ctx.scale(2.7,2.7);ctx.translate(300,300);
function draw(){
 const a=-.70, xang=.82, N=166, R=187, sheets=[];
 const project=(x,y,z)=>{
 let Y=y*cos(xang)-z*sin(xang);
 return [x*cos(a)-Y*sin(a), x*sin(a)+Y*cos(a), y*sin(xang)+z*cos(xang)]};
 for(let i=0;i<N;i++){
 const t=(i+.28)*2*PI/N, twist=t*.5+.7;
 const u=cos(t),v=sin(t), mid=project(R*u,R*v,0);
 const pt=(X,Y)=>{
 let q=X*cos(twist)-Y*sin(twist),r=Y*cos(twist)+X*sin(twist);
 return project((R+q)*u,(R+q)*v,r)
 };
 const path=new Path2D(),w=93,h=56,b=8;
 const mov=(x,y)=>path.moveTo(...pt(x,y).slice(0,2)),L=(x,y)=>path.lineTo(...pt(x,y).slice(0,2)),Q=(x,y,z,a)=>path.quadraticCurveTo(...pt(x,y).slice(0,2),...pt(z,a).slice(0,2));
 mov(-w+b,-h);L(w-b,-h);Q(w,-h,w,-h+b);L(w,h-b);Q(w,h,w-b,h);L(-w+b,h);Q(-w,h,-w,h-b);L(-w,-h+b);Q(-w,-h,-w+b,-h);path.closePath();
 const grad=(x,y,xx,yy)=>ctx.createLinearGradient(...pt(x,y).slice(0,2),...pt(xx,yy).slice(0,2));
 const g=grad(-w,-h*.63,w,h*.63),tint=grad(-w,h,w,-h);
 const f=pow(.5+.5*cos(t*3-1.6),2),gl=pow(.5+.5*cos(4*t+.64),5),edge=pow(.5+.5*cos(2*t-1.3),7);
 const stops=[[0,'#defcff'],[.018,'#55eaff'],[.054,'#009fe5'],[.16,'#0057a5'],[.28,'#052658'],[.47,'#031e44'],[.6,'#004583'],[.81,'#0086c7'],[.925,'#48dcff'],[.99,'#a8faff'],[1,'#e9ffff']];
 for(let [s,col] of stops)g.addColorStop(s,col);
 const k=.23+f*.7;
 for(let [s,col] of [[0,'#d7faff'],[.02,'#26cfff'],[.18,'#0071cd'],[.45,'#001d5d'],[.66,'#0064bd'],[.92,'#1ddbff'],[1,'#ceffff']])tint.addColorStop(s,col);
 sheets.push({z:mid[2],paint:()=>{
 ctx.globalCompositeOperation="source-over";ctx.globalAlpha=.78;ctx.fillStyle='#001531';ctx.fill(path);
 ctx.globalAlpha=.29+f*.49;ctx.fillStyle=g;ctx.fill(path);
 ctx.globalAlpha=.18+gl*.43;ctx.fillStyle=tint;ctx.fill(path);
 ctx.lineWidth=1.35;ctx.strokeStyle=tint;ctx.globalAlpha=.86;ctx.stroke(path);
 ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.25+.45*gl;ctx.lineWidth=.82;ctx.strokeStyle=g;ctx.stroke(path);
 ctx.lineWidth=.45;ctx.globalAlpha=.2+.6*edge;ctx.strokeStyle='#c2fbff';ctx.stroke(path);
 ctx.globalCompositeOperation="source-over";ctx.globalAlpha=1;
 }});
 }
 sheets.sort((a,b)=>a.z-b.z).forEach(s=>s.paint());
}
draw();
const h=document.querySelector('#intro'), m=matchMedia('(prefers-reduced-motion: reduce)');
let last=0;
h.addEventListener('pointermove',ev=>{
 if(m.matches||ev.pointerType!=='mouse'||performance.now()-last<32)return;
 last=performance.now();let box=h.getBoundingClientRect();
 c.style.setProperty('--tilt',(ev.clientX/box.width-.5)*8+'deg');
 c.style.setProperty('--rise',((ev.clientY-box.top)/box.height-.5)*-20+'px');
});
h.addEventListener('pointerleave',()=>{c.style.removeProperty('--tilt');c.style.removeProperty('--rise')});
new MutationObserver(()=>{c.style.setProperty('--turn',((+h.dataset.activeService-3)*7)+'deg')}).observe(h,{attributes:true,attributeFilter:['data-active-service']});
})();
/* Графическая версия знака в сетке проектов */
(()=>{
 const a=document.querySelector('.studio-case-more'),ns="http://www.w3.org/2000/svg";
 const draw=document.createElementNS(ns,'svg');draw.setAttribute('viewBox','0 0 640 640');draw.setAttribute('aria-hidden','true');draw.setAttribute('class','optical');
 for(let i=0;i<80;i++){
   const k=i/79;
   let el=document.createElementNS(ns,'ellipse');
   el.setAttribute('cx',284+115*k);el.setAttribute('cy',308+20*Math.sin(k*4));
   el.setAttribute('rx',225-111*k);el.setAttribute('ry',287-28*Math.sin(k*3.14));
   el.setAttribute('transform','rotate('+(18+k*93)+' '+(284+115*k)+' '+(308+20*Math.sin(k*4))+')');
   el.setAttribute('fill','none');el.setAttribute('stroke','hsl('+(199-k*8)+' 92% '+(36+21*k)+'%)');el.setAttribute('stroke-width',1.25);
   draw.appendChild(el);
 }
 a.append(draw);
})();

/* Selection leads the choreography; content is readable without motion or scripts. */
(() => {
  const section=document.querySelector('.solutions-workspace');if(!section)return;
  const tabs=[...section.querySelectorAll('[data-solution]')],panels=[...section.querySelectorAll('[data-solution-panel]')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),compact=matchMedia('(max-width:700px)');
  let active=-1,animations=[];
  const orientation=()=>section.querySelector('[role=tablist]').setAttribute('aria-orientation',compact.matches?'vertical':'horizontal');
  orientation();compact.addEventListener('change',orientation);
  function select(index,manual=false){
    if(index===active)return;animations.forEach(a=>a.cancel());animations=[];active=index;
    tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(index===i));tab.tabIndex=index===i?0:-1;panels[i].hidden=index!==i;});
    if(manual){
      const panel=panels[index];
      if(reduced.matches){}
      else{
        const title=panel.querySelector('h3');
        animations.push(title.animate([{clipPath:'inset(0 0 30% 0)',opacity:.4,transform:'translateY(8px)'},{clipPath:'inset(0)',opacity:1,transform:'translateY(0)'}],{duration:580,easing:'cubic-bezier(.16,1,.3,1)'}));
        [panel.querySelector('.solution-description'),...panel.querySelectorAll('.solution-steps li'),panel.querySelector('.solution-actions')].forEach((node,i)=>animations.push(node.animate([{opacity:.3,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:460,delay:Math.min(i*45,180),easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})));
      }
      section.dispatchEvent(new CustomEvent('optimism:interaction',{bubbles:true,detail:{event:'solution_select',page:'homepage-preview',block:'N-02',target:tabs[index].dataset.solution}}));
    }
  }
  new IntersectionObserver(entries=>document.body.classList.toggle('solutions-in-view',entries[0].isIntersecting)).observe(section);
  select(0);section.classList.add('solutions-ready');
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>select(i,true));
    tab.addEventListener('keydown',event=>{
      let index;if(event.key==='ArrowDown'||event.key==='ArrowRight')index=(i+1)%tabs.length;
      if(event.key==='ArrowUp'||event.key==='ArrowLeft')index=(i+tabs.length-1)%tabs.length;
      if(event.key==='Home')index=0;if(event.key==='End')index=tabs.length-1;if(index===undefined)return;
      event.preventDefault();tabs[index].focus();select(index,true);
    });
  });
  reduced.addEventListener('change',()=>{animations.forEach(a=>a.cancel());animations=[];});
})();

/* Static preview: no submission, no personal data in analytics events. */
(() => {
  const root = document.getElementById('homepage');
  const form = document.getElementById('home-project-form');
  if (!root || !form) return;
  form.querySelector('button[type=submit]').disabled = false;
  const emit = (event, detail = {}) => root.dispatchEvent(new CustomEvent('optimism:interaction', {
    bubbles: true, detail: { event, page: 'homepage-preview', ...detail }
  }));
  root.addEventListener('click', event => {
    const a = event.target.closest('a');
    if (!a) return;
    emit(a.dataset.case ? 'case_open' : 'cta_click', {
      block: a.closest('[data-block]')?.dataset.block || '',
      target: a.dataset.case || a.dataset.cta || (a.hash ? a.hash : 'external-link')
    });
  });
  root.querySelectorAll('details').forEach(details => details.addEventListener('toggle', () => {
    if (details.open) emit('detail_open', { block: details.closest('[data-block]')?.dataset.block || '' });
  }));
  let started = false;
  form.addEventListener('input', () => {
    if (!started) { emit('form_start', { form: 'project' }); started = true; }
    document.getElementById('project-status').textContent = '';
  });
  const phone = document.getElementById('project-phone');
  const consent = document.getElementById('project-consent');
  const error = (input, id, message) => {
    const node = document.getElementById(id);
    node.textContent = message;
    node.hidden = !message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const digits = phone.value.replace(/\D/g, '');
    const validPhone = /^[+\d\s().-]+$/.test(phone.value.trim()) && digits.length >= 10 && digits.length <= 15;
    error(phone, 'phone-error', validPhone ? '' : 'Введите телефон с кодом страны: от 10 до 15 цифр.');
    error(consent, 'consent-error', consent.checked ? '' : 'Для продолжения необходимо согласие.');
    if (!validPhone || !consent.checked) {
      emit('form_validation_error', { field: !validPhone ? 'phone' : 'consent' });
      (!validPhone ? phone : consent).focus();
      return;
    }
    const status = document.getElementById('project-status');
    status.textContent = 'Форма проверена. Это демоверсия: данные не отправлены и не сохранены. Свяжитесь с агентством по телефону на странице.';
    status.focus();
    emit('form_demo_complete', { form: 'project' });
  }, true);
})();

/* Native scrolling and disclosures, with bounded tactile motion below the first screen. */
(() => {
  const flow = document.querySelector('.studio-flow');
  if (!flow) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const animations = new Map();
  new IntersectionObserver(entries=>{
    document.body.classList.toggle('studio-body-in-view',entries[0].isIntersecting);
  }).observe(flow);

  function expand(details, open, start = details.getBoundingClientRect().height) {
    const previous = animations.get(details);
    if (previous) {previous.animation.cancel();animations.delete(details);}
    if (reduced.matches || !details.animate) {details.open = open;return;}
    if (open) details.open = true;
    const end = open ? details.getBoundingClientRect().height : details.querySelector('summary').getBoundingClientRect().height;
    // Very large archive disclosures keep native behavior rather than animating the full document.
    if (Math.abs(end-start) > 1100) {details.open=open;return;}
    const animation = details.animate([{height:start+'px'},{height:end+'px'}],{
      duration:open ? 550 : 340,easing:'cubic-bezier(.16,1,.3,1)'
    });
    const originalOverflow = details.style.overflow;
    details.style.overflow='hidden';
    animations.set(details,{animation,open});
    animation.onfinish=()=>{
      if (animations.get(details)?.animation !== animation) return;
      details.open=open;details.style.overflow=originalOverflow;animations.delete(details);animation.cancel();
    };
    animation.oncancel=()=>{details.style.overflow=originalOverflow;};
  }
  flow.querySelectorAll('.home-faq details,.home-roles details').forEach(details=>{
    details.querySelector('summary').addEventListener('click',event=>{
      event.preventDefault();
      const open=!(animations.get(details)?.open ?? details.open);
      const start=details.getBoundingClientRect().height;
      expand(details,open,start);
    });
  });

  // Service disclosure motion lives in services-motion.js.

  // Keep the click target fixed; only the small arrow follows the pointer inside it.
  flow.querySelectorAll('[data-magnetic],.studio-circle-link').forEach(link=>{
    const arrow=link.querySelector('.studio-arrow,.studio-link-arrow,svg');
    if (!arrow) return;
    link.addEventListener('pointermove',event=>{
      if (!fine.matches || reduced.matches) return;
      const rect=link.getBoundingClientRect();
      const x=Math.max(-7,Math.min(7,(event.clientX-rect.x-rect.width/2)*.08));
      const y=Math.max(-7,Math.min(7,(event.clientY-rect.y-rect.height/2)*.12));
      arrow.style.transform=`translate(${x}px,${y}px)`;
    });
    const reset=()=>{arrow.style.transform='';};
    link.addEventListener('pointerleave',reset);link.addEventListener('blur',reset);
  });

  const covers=[...flow.querySelectorAll('.studio-case-media')];
  const visibleCovers=new Set();
  let mediaFrame=0;
  function renderCovers() {
    mediaFrame=0;
    visibleCovers.forEach(cover=>{
      if (reduced.matches) {cover.style.removeProperty('--media-y');return;}
      const rect=cover.getBoundingClientRect();
      const limit=rect.width<700 ? 6 : 12;
      const offset=Math.max(-limit,Math.min(limit,(innerHeight/2-rect.y-rect.height/2)*.025));
      cover.style.setProperty('--media-y',offset+'px');
    });
  }
  function requestCovers() {
    if (!mediaFrame && visibleCovers.size && !document.hidden) mediaFrame=requestAnimationFrame(renderCovers);
  }
  const coverObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      entry.target.classList.toggle('is-in-view',entry.isIntersecting);
      if(entry.isIntersecting)visibleCovers.add(entry.target);else visibleCovers.delete(entry.target);
    });requestCovers();
  },{rootMargin:'80px 0px'});
  covers.forEach(cover=>coverObserver.observe(cover));
  addEventListener('scroll',requestCovers,{passive:true});addEventListener('resize',requestCovers,{passive:true});

  const steps=flow.querySelectorAll('.home-steps li');
  const stepObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>entry.target.classList.toggle('is-current',entry.isIntersecting));
  },{rootMargin:'-25% 0px -30% 0px'});
  steps.forEach(step=>stepObserver.observe(step));

  // Two authored title moments; explanatory text and the other headings remain still.
  const titleObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if (!entry.isIntersecting) return;
      titleObserver.unobserve(entry.target);
      if (reduced.matches) return;
      const projectClose=entry.target.id==='project-title';
      entry.target.animate([
        {clipPath:projectClose?'inset(18% 0 18%)':'inset(0 12% 0 0)',opacity:.65},
        {clipPath:'inset(0)',opacity:1}
      ],{duration:950,easing:'cubic-bezier(.16,1,.3,1)'});
    });
  },{threshold:.25});
  flow.querySelectorAll('#projects h2,#project-title').forEach(title=>titleObserver.observe(title));

  // Cursor hint is limited to actual case links on fine pointers. Native cursors remain elsewhere.
  const cursor=document.createElement('span');cursor.className='studio-cursor';cursor.setAttribute('aria-hidden','true');cursor.textContent='Смотреть';
  document.getElementById('homepage').append(cursor);flow.classList.add('studio-cursor-ready');
  let cursorFrame=0,px=-150,py=-150;
  const hideCursor=()=>{cursor.classList.remove('is-visible');};
  covers.forEach(cover=>{
    cover.addEventListener('pointermove',event=>{
      if(!fine.matches || reduced.matches)return;
      px=event.clientX;py=event.clientY;cursor.classList.add('is-visible');
      if(!cursorFrame)cursorFrame=requestAnimationFrame(()=>{cursorFrame=0;cursor.style.transform=`translate(${px-53}px,${py-53}px)`;});
    });
    cover.addEventListener('pointerleave',hideCursor);cover.addEventListener('click',hideCursor);
  });
  addEventListener('scroll',hideCursor,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hideCursor();else requestCovers();});
  reduced.addEventListener('change',()=>{
    hideCursor();requestCovers();
    if(reduced.matches)animations.forEach(({animation,open},details)=>{animation.cancel();details.open=open;animations.delete(details);});
  });
})();

document.querySelectorAll('[data-view]').forEach(a=>{a.href=a.dataset.view;a.target='_blank';a.rel='noopener';});

;
(()=>{
 const $=s=>document.querySelector(s), modal=$('#audit-dialog'),form=$('#request-audit');
 const notify=()=>document.dispatchEvent(new Event('audit:toggle'));
 $('#audit-trigger').addEventListener('click',()=>{modal.showModal();notify();modal.scrollTop=0});
 modal.querySelector('.audit-close').onclick=()=>modal.close();
 modal.addEventListener('close',notify);
 modal.addEventListener('click',e=>{
   const r=modal.getBoundingClientRect();
   if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()
 });
 const site=$('#audit-site'),phone=$('#audit-phone'),agree=$('#audit-agree'),draft=$('#audit-draft'),fallback=$('#audit-fallback'),copy=$('#copy-audit');
 const err=(field,message)=>{let p=$('#'+field.id+'-error');p.hidden=!message;p.textContent=message;field.setAttribute('aria-invalid',String(!!message))};
 form.addEventListener('input',e=>{if(e.target===draft)return;err(e.target,'');fallback.hidden=true;copy.textContent='Скопировать заявку';draft.hidden=true;draft.value=''});
 form.addEventListener('submit',e=>{
   e.preventDefault();
   const s=site.value.trim(),tel=phone.value.trim(),digits=tel.replace(/\D/g,'');
   let domain='';
   try{
    const url=new URL(/^[a-z]+:\/\//i.test(s)?s:'https://'+s);
    if(/^https?:$/.test(url.protocol)&&!url.username&&!url.password&&url.hostname.includes('.')&&url.hostname.split('.').every(t=>/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/i.test(t))) domain=s.replace(/^https?:\/\//i,'').split(/[?#]/)[0].replace(/\/$/,'');
   }catch{}
   err(site,domain?'':'Введите адрес сайта, например example.ru.');
   err(phone,/^\+?[\d\s().-]+$/.test(tel)&&digits.length>=10&&digits.length<=15?'':'Введите номер с кодом страны, от 10 до 15 цифр.');
   err(agree,agree.checked?'':'Подтвердите согласие на обработку данных.');
   const bad=form.querySelector('[aria-invalid=true]');
   if(bad){bad.focus();return}
   draft.value='Добрый день! Прошу провести бесплатный аудит сайта '+domain+'.\r\n\r\nТелефон для связи: '+tel+'.\r\nПрошу связаться со мной для обсуждения результатов.';
   fallback.hidden=false;
   const address='mailto:go@optimism.ru?subject='+encodeURIComponent('Заявка на бесплатный аудит сайта '+domain)+'&body='+encodeURIComponent(draft.value);
   const request=new CustomEvent('optimism:request-draft',{cancelable:true,detail:{address}});
   if(form.dispatchEvent(request))location.href=address;
   fallback.scrollIntoView({block:'nearest'});
 });
 copy.addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText(draft.value);copy.textContent='Заявка скопирована'}
   catch{draft.hidden=false;draft.focus();draft.select();copy.textContent=document.execCommand('copy')?'Заявка скопирована':'Выделите и скопируйте текст'}
 });
})();
(()=>{
 const section=document.querySelector('#directions'), frame=section.querySelector('.home-container'), board=section.querySelector('.home-services');
 const rows=[...board.querySelectorAll('details.studio-service')],n=rows.length;
 const title=frame.querySelector('.home-section-head'),ctrls=[],panels=[],header=document.querySelector('.nx-head');
 const motion=matchMedia('(prefers-reduced-motion:reduce)');
 const el=(name,cls)=>{let e=document.createElement(name);e.className=cls;return e};
 const pad=i=>String(i+1).padStart(2,'0');
 const artwork=[
  '<circle cx="18" cy="18" r="13"/><path class="lit" d="M27.3 27.3 37 37M10.7 18A7.3 7.3 0 0 1 18 10.7"/><path d="M16 23h7v-7m0 7-8-8" opacity=".01"/>',
  '<path d="m3.3 18.1 34-13.5L26.8 38l-8.3-12.8-7 6.8.6-10.6Z"/><path class="lit" d="m12.2 21.3 25-16.5-18.7 20.4"/>',
  '<path d="M5 34V24h7v10M17.5 34V18.5h7V34M30 34V12h7v22"/><path class="lit" d="m4 17 10.7-6.7 6.3 2L33.4 4m-6 0h6v6"/>',
  '<rect x="3.5" y="6" width="35" height="29" rx="3"/><path d="M4 13h34M9 9.5h.2m4.2 0h.2"/><path class="lit" d="m14 20-5 4 5 4m14-8 5 4-5 4m-5-10-4 12"/>',
  '<path d="M27 5H8a2 2 0 0 0-2 2v28a2 2 0 0 0 2 2h22a2 2 0 0 0 2-2v-8M12 12h10M12 18h6M12 30h5"/><path class="lit" d="m20 23 14-14 4 4-14 14-5 1Z M31 12l4 4"/>',
  '<path d="M18 29H8a4.5 4.5 0 0 1-4.5-4.5v-13A4.5 4.5 0 0 1 8 7h17a4.5 4.5 0 0 1 4.5 4.5V16M12 29l-4.5 5.2V29"/><path class="lit" d="M35 17H22a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h7l5 4v-4h1a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3Z M25 24.5h.4m3 0h.4m3 0h.4"/>',
  '<path d="m4.2 20.7 10.2-4.2 13.9-10 5 22.8-17.1-2.6L6.5 30z M14.4 16.5l1.8 10.2M10.4 29.1 14 37l5-1.6-3.1-8.3"/><path class="lit" d="m34 8 2-3m-.5 11 4-1m-2.8 8 3.2 1.8"/>',
  '<path d="m20 2.8 15 8.6v17.2l-15 8.6-15-8.6V11.4z M5 11.4l9.1 5.2m11.8.1 9.1-5.3M20 27v10"/><path class="lit" d="m20 11 2.4 6.5L29 20l-6.6 2.4L20 29l-2.5-6.6L11 20l6.5-2.5Z M35 27v11m-5.5-5.5h11"/>',
  '<path d="M22 4a16 16 0 1 0 15 18m-16-18c-10 7-10 25 0 32m0-32q4 4 5 9m2 10q-.6 8-7 13M6 21h23M9 12h16M9 30h24"/><path class="lit" d="M34 3.5 36 10l5.5 2-5.5 2-2 6.5-2-6.5-5.5-2 5.5-2Z"/>'
];
const symbol=i=>'<svg width="40" height="40" viewBox="0 0 43 42" stroke-width="1.85" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+artwork[i]+'</svg>';
function ribbon(){
 let d='';
 const num=83;
 for(let j=0;j<=num;j++){
  const t=j/num,s=Math.sin(Math.PI*t),u=t**.8,
  x1=-58+470*u, x2=202+122*u-286*s, x3=-25+183*u+52*s, x4=18+158*u+164*s;
  const f=a=>a.toFixed(2);
  d+='<path d="M'+f(x1)+' -3 C'+f(x2)+' '+f(150-35*s)+' '+f(x3)+' '+f(320-95*s)+' '+f(x4)+' 503" opacity="'+f(.11+.58*t+.3*s)+'"/>';
 }
 return '<svg class="svc-wave" viewBox="0 0 800 500" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="arcphoto" clipPathUnits="objectBoundingBox"><path d="M.515 0 C.405 .30 .1975 .64 .22 1 H1 V0Z"/></clipPath><linearGradient id="tide" gradientUnits="userSpaceOnUse" x1="20" y1="460" x2="186" y2="15"><stop stop-color="#167ADD"/><stop offset=".23" stop-color="#1bcfff"/><stop offset=".49" stop-color="#aeefff"/><stop offset=".67" stop-color="#16c2ff"/><stop offset="1" stop-color="#1152aa"/></linearGradient></defs><g stroke="url(#tide)" fill="none" stroke-width="1.05">'+d+'</g></svg>';
}
function phoneRibbon(){
 let d='';
 for(let i=0;i<36;i++){
   const k=i/35;
   d+='<path d="M-1 '+(45-43*k)+' Q165 '+(60+33*k)+' 420 '+(14+64*k)+'" opacity="'+(.35+.5*k)+'"/>';
 }
 return '<svg class="svc-wave-phone" viewBox="0 0 420 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="arcphone" clipPathUnits="objectBoundingBox"><path d="M0 0H1V.656 Q.39 .84 0 .78Z"/></clipPath><linearGradient id="tidephone"><stop stop-color="#1282bd"/><stop offset=".38" stop-color="#53f0ff"/><stop offset=".8" stop-color="#23bbff"/><stop offset="1" stop-color="#0854aa"/></linearGradient></defs><g stroke="url(#tidephone)" fill="none" stroke-width=".58">'+d+'</g></svg>';
}
// Interpolate the actual ribbon geometry; interrupted transitions resume where they are.
let waveA=0,waveB=0,waveFrame=0;
function paintWave(a,b){
 const phone=matchMedia('(max-width:760px)').matches;
 if(!phone)frame.querySelectorAll('.svc-wave g path').forEach((path,j)=>{
  const t=j/83,s=Math.sin(Math.PI*t),u=Math.pow(t,.8),f=v=>v.toFixed(2);
  path.setAttribute('d','M'+f(-58+470*u+95*b*s)+' -3 C'+f(202+122*u-286*s+130*a*s)+' '+f(150-35*s+105*b*s)+' '+f(-25+183*u+52*s-120*b*s)+' '+f(320-95*s+125*a*s)+' '+f(18+158*u+164*s+95*a*s)+' 503');
 });
 if(phone)frame.querySelectorAll('.svc-wave-phone g path').forEach((path,j)=>{
  const k=j/35;
  path.setAttribute('d','M-1 '+(45-43*k)+' Q'+(165+86*a)+' '+(60+33*k-21*b)+' 420 '+(14+64*k));
 });
}
function changeWave(i){
 cancelAnimationFrame(waveFrame);
 const a=[0,.84,-1,.45,-.5,.9,-.85,.3,-.67][i],b=[0,-.7,.3,1,-1,.35,.88,-.8,.52][i];
 const fromA=waveA,fromB=waveB,started=performance.now();
 const tick=now=>{
  const t=motion.matches||document.hidden?1:Math.min(1,(now-started)/850);
  const eased=t===1?1:1-Math.pow(2,-10*t);
  waveA=fromA+(a-fromA)*eased;waveB=fromB+(b-fromB)*eased;
  paintWave(waveA,waveB);
  waveFrame=t<1?requestAnimationFrame(tick):0;
 };
 tick(started);
}
addEventListener('resize',()=>paintWave(waveA,waveB),{passive:true});

 const index=el('div','svc-index'),views=el('div','svc-views'),top=el('div','svc-top'),count=el('span','svc-count');
 index.setAttribute('role','tablist');index.setAttribute('aria-label','Направления работы');
 const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="21" height="21"><path d="M4 12H20M13 5L20 12L13 19"/></svg>';
 const jump=el('a','svc-jump');jump.href='#projects';jump.innerHTML='К кейсам'+arrow;
 const meter=el('span','svc-meter');meter.setAttribute('aria-hidden','true');
 const fine=title.querySelector('.service-art-note');
 const more=el('div','svc-fine');
 more.append(fine,jump);
 title.querySelector('p').append(more);
 const back=el('button','svc-back'),forward=el('button','svc-next');
 for (let b of [back,forward]){
   b.type='button'; b.innerHTML=arrow;
   b.setAttribute('aria-label',b===back?'Предыдущая услуга':'Следующая услуга');
   b.addEventListener('click',()=>manual((active+(b===back?n-1:1))%n,false));
 }
 top.append(back,count,forward);
 const scene=el('div','svc-scene');
 scene.append(views);scene.insertAdjacentHTML('beforeend',ribbon()+phoneRibbon());scene.append(top);
 const rail=el('div','svc-rail');rail.append(index,meter);
 rows.forEach((row,i)=>{
  const b=el('button','svc-item'),num=el('span','svc-no'),name=el('span','svc-name'),mark=el('span','svc-mark');
  const label=row.querySelector('h3').textContent;
  num.textContent=pad(i);name.textContent=label;
  mark.innerHTML=symbol(i);num.append(row.querySelector('summary svg'));
  b.append(mark,name,num);b.type='button';b.id='dir-tab-'+i;
  b.setAttribute('role','tab');b.setAttribute('aria-label',label);
  const area=el('article','svc-view'),body=row.querySelector('.studio-service-body'),h=row.querySelector('h3');
  area.id=row.id||'service-'+(i+1);area.setAttribute('role','tabpanel');area.setAttribute('aria-labelledby',b.id);
  b.setAttribute('aria-controls',area.id);const text=body.querySelector('.studio-service-copy');
  const lead=text.querySelector('p');
  lead.classList.add('svc-lead');
  text.prepend(h);
  body.querySelector('img').loading='eager';
  area.append(body);
  area.addEventListener('optimism:service-open',()=>manual(i,true));
  index.appendChild(b);views.appendChild(area);
  b.addEventListener('click',()=>manual(i,false));
  b.addEventListener('keydown',e=>{
   let next=({ArrowDown:(i+1)%n,ArrowRight:(i+1)%n,ArrowUp:(i+n-1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1})[e.key];
   if(next!==undefined){e.preventDefault();manual(next,true)}
  });
  ctrls.push(b);panels.push(area)
 });
 board.replaceChildren(scene,rail);
 const touch={};
 scene.addEventListener("touchstart",e=>{touch.x=e.touches[0].clientX;touch.y=e.touches[0].clientY},{passive:true});
 scene.addEventListener("touchend",e=>{
  const dx=e.changedTouches[0].clientX-touch.x, dy=e.changedTouches[0].clientY-touch.y;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)manual((active+(dx<0?1:n-1))%n,false);
 },{passive:true});
 section.classList.add('svc-ready');
 let active=-1,topAt=0,dist=0,step=0,requested=0;
 const set=i=>{
   if(i===active)return;
   if(panels[active]?.contains(document.activeElement))ctrls[i].focus({preventScroll:true});
   const dir=active===-1?0:(i-active>0?1:-1);
   section.style.setProperty('--shift',dir*16+'px');
   section.style.setProperty('--accent-no',i);
   const previous=active;
   if(previous>=0&&!motion.matches){
    const leaving=panels[previous];leaving.classList.add('is-leaving');
    clearTimeout(leaving._leaveTimer);
    leaving._leaveTimer=setTimeout(()=>leaving.classList.remove('is-leaving'),500);
   }
   panels[i].classList.remove('is-leaving');clearTimeout(panels[i]._leaveTimer);
   active=i;section.dataset.service=i+1;changeWave(i);
   ctrls.forEach((b,j)=>{
    const on=i===j;b.tabIndex=on?0:-1;b.setAttribute('aria-selected',on?'true':'false');
    panels[j].classList.toggle('is-open',on);panels[j].inert=!on;panels[j].setAttribute('aria-hidden',String(!on));
   });
   count.innerHTML='<b>'+pad(i)+'</b><span> / '+pad(n-1)+'</span>';
   meter.style.setProperty('--pos',i);
   meter.style.setProperty('--len',(i+1)/n);
 };
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 function manual(i,focus){
   set(i);
   if(dist>0){
    const target=section.getBoundingClientRect().top+scrollY-topAt+step*(i+.5);
    window.scrollTo({top:target,behavior:'instant'});
   }else if(!focus&&board.getBoundingClientRect().top<0)board.scrollIntoView({block:'start'});
   else if(focus)board.scrollIntoView({block:'start'});
   if(focus)ctrls[i].focus({preventScroll:true});
 }
 function render(){
    requested=0;if(!dist)return;
    const pos=(topAt-section.getBoundingClientRect().top)/step;
    const current=clamp(Math.floor(pos+.0001),0,n-1);
    set(current);
 }
 const schedule=()=>{if(!requested)requested=requestAnimationFrame(render)};
 function measure(){
    const mobile=matchMedia('(max-width:760px)').matches;
    index.setAttribute('aria-orientation','horizontal');
    const navH=getComputedStyle(header).position==='sticky'?header.offsetHeight:0;
    const vh=document.documentElement.clientHeight,avail=vh-navH;
    const bh=board.offsetHeight,fh=frame.offsetHeight,by=board.getBoundingClientRect().top-frame.getBoundingClientRect().top;
    const offset=el=>Math.round(el.getBoundingClientRect().top-frame.getBoundingClientRect().top);
    const heading=offset(title),copy=offset(title.querySelector("p"));
    const extra=avail-bh;
    if(fh<=avail)topAt=navH+Math.floor((avail-fh)/2);
    else if(extra>=by-heading+16)topAt=navH+8-heading;
    else if(mobile&&extra>=by-copy+16)topAt=navH+8-copy;
    else if(extra>=by-offset(more)+16)topAt=navH+8-offset(more);
    else topAt=navH+Math.min(14,Math.max(4,Math.floor(extra/2)))-Math.round(by);
    step=clamp(Math.round(vh*.39),220,400);
    dist=!motion.matches&&bh<=avail-8?step*n:0;
    section.classList.toggle('is-pinned',dist>0);
    frame.style.top=dist?topAt+'px':'';
    section.style.height=dist?fh+dist+'px':'auto';
    if(dist)render();
 }
 function navigate(){
   const i=panels.findIndex(p=>'#'+p.id===location.hash);
   if(i>=0)manual(i,true)
 }
 set(0);measure();
 document.fonts.ready.then(()=>{measure();navigate()});
 motion.addEventListener('change',()=>{
  const selected=active,box=board.getBoundingClientRect();
  const inView=box.bottom>header.offsetHeight&&box.top<innerHeight;
  cancelAnimationFrame(waveFrame);changeWave(selected);measure();
  if(inView)manual(selected,false);
 });
 addEventListener('resize',measure);
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('hashchange',navigate);
 new ResizeObserver(measure).observe(frame);
})();
