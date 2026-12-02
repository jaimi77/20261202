const STORY_PAGES = [
  {
    img: '그림1.png',
    title: '1쪽 · 반짝이는 바닷속 친구들',
    text: '햇살이 부서지는 푸른 바다에서 아기 고래 보라와 할머니 거북이가 헤엄치고 있어요. 저기 위에서 아이가 하얀 비닐봉투를 들고 다가오네요!'
  },
  {
    img: '그림1.png',
    title: '2쪽 · 맛있는 해파리인가요?',
    text: '하늘거리는 하얀 비닐봉투가 꼭 말랑한 해파리처럼 보였어요. 배가 고픈 아기 고래 보라는 그만 입을 크게 벌리고 말았답니다.'
  },
  {
    img: '그림2.png',
    title: '3쪽 · 아기 고래의 배 속은 지금…',
    text: '삼킨 비닐과 플라스틱 조각은 배 속에서 사라지지 않아요. 작고 날카로운 미세플라스틱이 되어 보라를 아프게 만들지요.'
  },
  {
    img: '그림1.png',
    title: '4쪽 · 우리가 바다를 지킬 수 있어요!',
    text: '비닐봉투와 플라스틱을 줄이고 바르게 분리배출하면, 보라와 거북이 할머니는 다시 맑은 바다에서 웃으며 헤엄칠 수 있어요!'
  }
];

let currentPage = 0;
const storyImg = document.getElementById('story-img');
const storyNum = document.getElementById('story-num');
const storyTitle = document.getElementById('story-title');
const storyText = document.getElementById('story-text');
const prevBtn = document.getElementById('story-prev');
const nextBtn = document.getElementById('story-next');

function renderStory() {
  const page = STORY_PAGES[currentPage];
  storyImg.src = page.img;
  storyNum.textContent = `${currentPage + 1} / ${STORY_PAGES.length} 쪽`;
  storyTitle.textContent = page.title;
  storyText.textContent = page.text;
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === STORY_PAGES.length - 1;
}

prevBtn.addEventListener('click', () => {
  if (currentPage > 0) {
    currentPage--;
    renderStory();
  }
});

nextBtn.addEventListener('click', () => {
  if (currentPage < STORY_PAGES.length - 1) {
    currentPage++;
    renderStory();
  }
});

renderStory();

/* Simple Ocean Cleanup Game */
const stage = document.getElementById('game-stage');
const overlay = document.getElementById('game-overlay');
const overlayTitle = document.getElementById('game-overlay-title');
const overlayDesc = document.getElementById('game-overlay-desc');
const startBtn = document.getElementById('game-start-btn');
const scoreEl = document.getElementById('game-score');
const timeEl = document.getElementById('game-time');

const TRASH_ICONS = ['🛍️', '🥤', '🧴', '🥡'];
const FRIEND_ICONS = ['🐟', '🐠', '🫧'];

let score = 0;
let timeLeft = 25;
let gameRunning = false;
let spawnTimer = null;
let countdownTimer = null;

function showFloatingText(x, y, text, color) {
  const el = document.createElement('div');
  el.className = 'game-feedback';
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.color = color;
  el.textContent = text;
  stage.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

function spawnObject() {
  if (!gameRunning) return;
  const isTrash = Math.random() < 0.68;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'game-item';
  btn.textContent = isTrash
    ? TRASH_ICONS[Math.floor(Math.random() * TRASH_ICONS.length)]
    : FRIEND_ICONS[Math.floor(Math.random() * FRIEND_ICONS.length)];
  btn.setAttribute('aria-label', isTrash ? '바다 쓰레기' : '바다 친구');

  const maxX = Math.max(40, stage.clientWidth - 64);
  const maxY = Math.max(40, stage.clientHeight - 64);
  let x = 20 + Math.random() * maxX;
  let y = 20 + Math.random() * maxY;
  const vx = (Math.random() - 0.5) * 2.4;
  const vy = (Math.random() - 0.5) * 1.6;

  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
  stage.appendChild(btn);

  let alive = true;
  const moveInterval = setInterval(() => {
    if (!alive || !gameRunning) {
      clearInterval(moveInterval);
      return;
    }
    x = Math.max(10, Math.min(stage.clientWidth - 56, x + vx));
    y = Math.max(10, Math.min(stage.clientHeight - 56, y + vy));
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
  }, 30);

  const removeTimeout = setTimeout(() => {
    alive = false;
    clearInterval(moveInterval);
    btn.remove();
  }, 3200);

  btn.addEventListener('click', () => {
    if (!gameRunning || !alive) return;
    alive = false;
    clearInterval(moveInterval);
    clearTimeout(removeTimeout);
    if (isTrash) {
      score += 10;
      showFloatingText(x, y, '+10 깨끗해졌어요! ⭐', '#564A3E');
    } else {
      score = Math.max(0, score - 5);
      showFloatingText(x, y, '앗! 바다 친구예요 🐟', '#B68775');
    }
    scoreEl.textContent = String(score);
    btn.remove();
  });
}

function endGame() {
  gameRunning = false;
  clearInterval(spawnTimer);
  clearInterval(countdownTimer);
  stage.querySelectorAll('.game-item').forEach(el => el.remove());

  overlayTitle.textContent = `참 잘했어요! ${score}점 모았어요 🌟`;
  overlayDesc.textContent =
    score >= 80
      ? '거북이 할머니가 박수를 쳐요! 우리 바다가 정말 깨끗해졌어요!'
      : '조금만 더 모으면 아기 고래가 훨씬 행복해질 거예요. 다시 도전해 볼까요?';
  startBtn.textContent = '다시 놀이하기';
  overlay.classList.remove('hidden');
}

startBtn.addEventListener('click', () => {
  score = 0;
  timeLeft = 25;
  scoreEl.textContent = '0';
  timeEl.textContent = '25';
  gameRunning = true;
  overlay.classList.add('hidden');
  stage.querySelectorAll('.game-item').forEach(el => el.remove());

  spawnObject();
  spawnObject();
  spawnTimer = setInterval(spawnObject, 650);
  countdownTimer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = String(timeLeft);
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
});

/* Environmental Promise Counter */
const promiseChecks = document.querySelectorAll('.promise-check');
const promiseStatus = document.getElementById('promise-status');
function updatePromises() {
  const checked = [...promiseChecks].filter(c => c.checked).length;
  promiseStatus.textContent =
    checked === promiseChecks.length
      ? '와! 모든 약속을 체크했어요! 멋진 바다 지킴이예요! 🐳✨'
      : `지금까지 ${checked}개의 약속을 골랐어요!`;
}
promiseChecks.forEach(c => c.addEventListener('change', updatePromises));
updatePromises();
