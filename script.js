const games = [
 {id:1,title:"Cyberpunk 2077",genre:"RPG",year:2020,rating:9.5,popularity:98,image:"https://images.unsplash.com/photo-1605899435973-ca2d1a8861cf?auto=format&fit=crop&w=900&q=85",description:"Погрузись в Найт-Сити — огромный мегаполис будущего, где власть, роскошь и модификации тела значат всё. Создай собственного наёмника и повлияй на судьбу города."},
 {id:2,title:"Grand Theft Auto V",genre:"Экшен",year:2013,rating:9.4,popularity:99,image:"https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85",description:"Криминальный боевик в открытом мире Лос-Сантоса. Переключайся между тремя героями, выполняй дерзкие задания и исследуй огромный живой город."},
 {id:3,title:"The Witcher 3",genre:"RPG",year:2015,rating:9.7,popularity:96,image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85",description:"Стань Геральтом из Ривии — профессиональным охотником на чудовищ. Тебя ждут непростые решения, опасные контракты и огромный фэнтезийный мир."},
 {id:4,title:"Minecraft",genre:"Песочница",year:2011,rating:9.2,popularity:97,image:"https://images.unsplash.com/photo-1587573089734-09cb69c0f2e3?auto=format&fit=crop&w=900&q=85",description:"Мир, состоящий из блоков, ограничен только твоей фантазией. Строй, исследуй, выживай в одиночку или отправляйся в приключение с друзьями."},
 {id:5,title:"Red Dead Redemption 2",genre:"Приключения",year:2018,rating:9.8,popularity:95,image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",description:"Эпическая история банды Датча ван дер Линде на закате эпохи Дикого Запада. Исследуй детализированный мир и проживи историю Артура Моргана."},
 {id:6,title:"DOOM Eternal",genre:"Шутер",year:2020,rating:9.1,popularity:89,image:"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85",description:"Стань Палачом Рока и останови демоническое вторжение. Быстрые сражения, мощный арсенал и непрерывный драйв."},
 {id:7,title:"Resident Evil Village",genre:"Хоррор",year:2021,rating:8.8,popularity:85,image:"https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=900&q=85",description:"Продолжение истории Итана Уинтерса. Исследуй мрачную деревню, разгадывай её тайны и постарайся пережить встречу с её обитателями."},
 {id:8,title:"Elden Ring",genre:"RPG",year:2022,rating:9.6,popularity:94,image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85",description:"Отправляйся в Междуземье — загадочный мир, полный древних руин, опасных врагов и великих тайн. Создай свой стиль боя и стань Владыкой Элдена."},
 {id:9,title:"God of War",genre:"Экшен",year:2018,rating:9.3,popularity:91,image:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85",description:"Кратос отправляется в суровые скандинавские земли вместе с сыном Атреем. Это история о семье, ответственности и богах."},
 {id:10,title:"The Last of Us Part I",genre:"Приключения",year:2022,rating:9.4,popularity:90,image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85",description:"В разрушенном эпидемией мире Джоэл и Элли отправляются в опасное путешествие. История о надежде, доверии и человечности."},
 {id:11,title:"Apex Legends",genre:"Шутер",year:2019,rating:8.7,popularity:87,image:"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85",description:"Командная королевская битва с уникальными героями. Выбирай легенду, координируй действия с отрядом и сражайся за победу."},
 {id:12,title:"Little Nightmares II",genre:"Хоррор",year:2021,rating:8.9,popularity:82,image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85",description:"Отправляйся в тревожное путешествие по искажённому миру вместе с мальчиком Моно. Решай головоломки, скрывайся от чудовищ и раскрой мрачную тайну."}
];

const grid = document.querySelector("#gamesGrid");
const searchInput = document.querySelector("#searchInput");
const sortSelect = document.querySelector("#sortSelect");
const genreFilters = document.querySelector("#genreFilters");
const emptyState = document.querySelector("#emptyState");
const modal = document.querySelector("#modalBackdrop");
let activeGenre = "Все";
let favorites = JSON.parse(localStorage.getItem("gamehub-favorites") || "[]");
let currentModalGame = null;
let favoritesOnly = false;

function updateFavoriteCount(){document.querySelector("#favoriteCount").textContent=favorites.length;}
function saveFavorites(){localStorage.setItem("gamehub-favorites",JSON.stringify(favorites));updateFavoriteCount();}
function renderGames(){
  const query=searchInput.value.trim().toLowerCase();
  let filtered=games.filter(game=>(activeGenre==="Все"||game.genre===activeGenre)&&(!favoritesOnly||favorites.includes(game.id))&&(game.title.toLowerCase().includes(query)||game.genre.toLowerCase().includes(query)||String(game.year).includes(query)));
  const sort=sortSelect.value;
  filtered.sort((a,b)=>sort==="rating"?b.rating-a.rating:sort==="year"?b.year-a.year:sort==="name"?a.title.localeCompare(b.title,"ru"):b.popularity-a.popularity);
  grid.innerHTML=filtered.map(game=>`
    <article class="game-card" data-id="${game.id}" tabindex="0" aria-label="Подробнее о ${game.title}">
      <div class="cover-wrap"><img src="${game.image}" alt="${game.title}" loading="lazy"><span class="game-year">${game.year}</span>
      <button class="favorite-btn ${favorites.includes(game.id)?"is-favorite":""}" data-favorite="${game.id}" aria-label="Добавить ${game.title} в избранное">${favorites.includes(game.id)?"♥":"♡"}</button></div>
      <div class="game-info"><div class="game-title-row"><h3 class="game-title">${game.title}</h3><span class="rating">★ ${game.rating}</span></div><span class="game-genre">${game.genre}</span><div class="game-bottom"><span>${game.year} · PC / Console</span><span class="details-link">Подробнее ↗</span></div></div>
    </article>`).join("");
  document.querySelector("#shownCount").textContent=filtered.length;
  emptyState.hidden=filtered.length!==0;
  grid.hidden=filtered.length===0;
}
function toggleFavorite(id){favorites=favorites.includes(id)?favorites.filter(item=>item!==id):[...favorites,id];saveFavorites();renderGames();}
function openModal(id){
  const game=games.find(item=>item.id===id);if(!game)return;currentModalGame=id;
  document.querySelector("#modalImage").src=game.image;
  document.querySelector("#modalImage").alt=game.title;
  document.querySelector("#modalMeta").textContent=`${game.genre.toUpperCase()}  /  ${game.year}`;
  document.querySelector("#modalTitle").textContent=game.title;
  document.querySelector("#modalDescription").textContent=game.description;
  document.querySelector("#modalRating").textContent=`★ ${game.rating} / 10`;
  const button=document.querySelector("#modalFavorite");
  button.textContent=favorites.includes(id)?"♥ В избранном":"♡ В избранное";
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
genreFilters.addEventListener("click",event=>{const chip=event.target.closest("[data-genre]");if(!chip)return;activeGenre=chip.dataset.genre;genreFilters.querySelectorAll(".filter-chip").forEach(item=>item.classList.toggle("selected",item===chip));favoritesOnly=false;document.querySelector("#favoritesNav").classList.remove("active");renderGames();});
grid.addEventListener("click",event=>{const favorite=event.target.closest("[data-favorite]");if(favorite){event.stopPropagation();toggleFavorite(Number(favorite.dataset.favorite));return;}const card=event.target.closest("[data-id]");if(card)openModal(Number(card.dataset.id));});
grid.addEventListener("keydown",event=>{if((event.key==="Enter"||event.key===" ")&&event.target.matches(".game-card")){event.preventDefault();openModal(Number(event.target.dataset.id));}});
searchInput.addEventListener("input",renderGames);sortSelect.addEventListener("change",renderGames);
document.querySelector("#favoritesNav").addEventListener("click",()=>{favoritesOnly=!favoritesOnly;document.querySelector("#favoritesNav").classList.toggle("active",favoritesOnly);activeGenre="Все";genreFilters.querySelectorAll(".filter-chip").forEach(item=>item.classList.toggle("selected",item.dataset.genre==="Все"));renderGames();document.querySelector("#catalog").scrollIntoView({behavior:"smooth"});});
document.querySelector("#resetFilters").addEventListener("click",()=>{searchInput.value="";sortSelect.value="popular";activeGenre="Все";favoritesOnly=false;document.querySelector("#favoritesNav").classList.remove("active");genreFilters.querySelectorAll(".filter-chip").forEach(item=>item.classList.toggle("selected",item.dataset.genre==="Все"));renderGames();});
document.querySelector("#clearSearch").addEventListener("click",()=>document.querySelector("#resetFilters").click());
document.querySelector("#modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",event=>{if(event.target===modal)closeModal();});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeModal();if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();searchInput.focus();}});
document.querySelector("#modalFavorite").addEventListener("click",()=>{if(currentModalGame!==null){toggleFavorite(currentModalGame);document.querySelector("#modalFavorite").textContent=favorites.includes(currentModalGame)?"♥ В избранном":"♡ В избранное";}});
document.querySelector("#mobileMenu").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>document.querySelector(".main-nav").classList.remove("open")));
document.querySelector("#totalGames").textContent=games.length;
updateFavoriteCount();renderGames();


// --- GAMEHUB ARCADE: мини-игры ---
(() => {
  // Тест реакции
  const zone=document.querySelector("#reactionZone"), start=document.querySelector("#reactionStart");
  const message=document.querySelector("#reactionMessage"), result=document.querySelector("#reactionResult");
  let reactionTimer=null, reactionStarted=0, reactionState="idle";
  let bestReaction=Number(localStorage.getItem("gamehub-reaction-best")||0);
  const showBest=()=>result.textContent=`Лучшее: ${bestReaction?bestReaction+" мс":"—"}`;
  showBest();
  start.addEventListener("click",()=>{
    clearTimeout(reactionTimer);reactionState="waiting";zone.className="reaction-zone waiting";
    message.textContent="Жди зелёного сигнала…";start.disabled=true;
    reactionTimer=setTimeout(()=>{reactionState="ready";reactionStarted=performance.now();zone.className="reaction-zone ready";message.textContent="ЖМИ СЕЙЧАС!";},1200+Math.random()*2800);
  });
  zone.addEventListener("click",()=>{
    if(reactionState==="waiting"){clearTimeout(reactionTimer);reactionState="idle";zone.className="reaction-zone too-soon";message.textContent="Слишком рано! Попробуй ещё раз.";start.disabled=false;}
    else if(reactionState==="ready"){const ms=Math.round(performance.now()-reactionStarted);reactionState="idle";zone.className="reaction-zone";message.textContent=`Твоя реакция: ${ms} мс`;if(!bestReaction||ms<bestReaction){bestReaction=ms;localStorage.setItem("gamehub-reaction-best",bestReaction);}showBest();start.disabled=false;}
  });

  // Кликер на 10 секунд
  const scoreNode=document.querySelector("#clickScore"), hit=document.querySelector("#clickerHit");
  const play=document.querySelector("#clickerStart"), progress=document.querySelector("#clickProgress"), status=document.querySelector("#clickerStatus");
  let score=0,clickEnd=0,clickInterval=null,clickActive=false;
  function finishClicker(){clickActive=false;clearInterval(clickInterval);hit.disabled=true;play.disabled=false;progress.style.transform="scaleX(0)";status.textContent=`Раунд завершён! Результат: ${score} очков.`;play.textContent="Ещё раз";}
  play.addEventListener("click",()=>{score=0;scoreNode.textContent="0";clickEnd=Date.now()+10000;clickActive=true;hit.disabled=false;play.disabled=true;play.textContent="Идёт раунд…";status.textContent="Поехали! Жми быстрее!";progress.style.transform="scaleX(1)";hit.focus();clearInterval(clickInterval);clickInterval=setInterval(()=>{const left=Math.max(0,clickEnd-Date.now());progress.style.transform=`scaleX(${left/10000})`;if(left<=0)finishClicker();},50);});
  hit.addEventListener("click",()=>{if(!clickActive)return;score++;scoreNode.textContent=score;});

  // Крестики-нолики для двух игроков
  const board=document.querySelector("#tttBoard"),cells=[...board.querySelectorAll("button")],tttStatus=document.querySelector("#tttStatus"),tttScore=document.querySelector("#tttScore");
  let marks=Array(9).fill(""),turn="✕",ended=false,scores={"✕":0,"◯":0};
  const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function resetBoard(){marks=Array(9).fill("");turn="✕";ended=false;cells.forEach(cell=>{cell.textContent="";cell.disabled=false;cell.classList.remove("o-mark","win-cell");});tttStatus.innerHTML='Ход: <b>✕</b>';}
  board.addEventListener("click",event=>{const cell=event.target.closest("[data-cell]");if(!cell||ended)return;const i=Number(cell.dataset.cell);if(marks[i])return;marks[i]=turn;cell.textContent=turn;cell.disabled=true;if(turn==="◯")cell.classList.add("o-mark");
    const line=wins.find(combo=>combo.every(index=>marks[index]===turn));
    if(line){ended=true;scores[turn]++;line.forEach(index=>cells[index].classList.add("win-cell"));tttStatus.innerHTML=`Победили: <b>${turn}</b>!`;cells.forEach(button=>button.disabled=true);tttScore.textContent=`✕ ${scores["✕"]} : ${scores["◯"]} ◯`;return;}
    if(marks.every(Boolean)){ended=true;tttStatus.textContent="Ничья!";return;}
    turn=turn==="✕"?"◯":"✕";tttStatus.innerHTML=`Ход: <b>${turn}</b>`;
  });
  document.querySelector("#tttReset").addEventListener("click",resetBoard);
})();
