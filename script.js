const pageBody = document.getElementById('pageBody');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const choiceArena = document.getElementById('choiceArena');
const charmerCatBox = document.getElementById('charmerCatBox');
const transitionCurtain = document.getElementById('transitionCurtain');
const balloonSkyLayer = document.getElementById('balloonSkyLayer');
const royalWhitePinkFlash = document.getElementById('royalWhitePinkFlash');

const scenes = {
  scene1: document.getElementById('scene-1'),
  scene2: document.getElementById('scene-2'),
  scene3: document.getElementById('scene-3'),
  scene4: document.getElementById('scene-4'),
  scene5: document.getElementById('scene-5'),
  scene6: document.getElementById('scene-6'),
};
const { scene1, scene2, scene3, scene4, scene5, scene6 } = scenes;

const backFromCakeBtn = document.getElementById('backFromCakeBtn');
const continueToScene3Btn = document.getElementById('continueToScene3Btn');
const backToScene2Btn = document.getElementById('backToScene2Btn');
const toScene4GiftsBtn = document.getElementById('toScene4GiftsBtn');
const backToScene3Btn = document.getElementById('backToScene3Btn');
const toScene5Btn = document.getElementById('toScene5Btn');
const backToScene4Btn = document.getElementById('backToScene4Btn');
const toScene6SignatureBtn = document.getElementById('toScene6SignatureBtn');
const replayFromScene6Btn = document.getElementById('replayFromScene6Btn');

const openCakeStage = document.getElementById('openCakeStage');
const grandCakeBox = document.getElementById('grandCakeBox');
const grandBirthdayTitle = document.getElementById('grandBirthdayTitle');
const blessingLine = document.getElementById('blessingLine');
const blowHoldBtn = document.getElementById('blowHoldBtn');
const blowHoldLabel = document.getElementById('blowHoldLabel');
const blowMeterFill = document.getElementById('blowMeterFill');

const heartMeterPercent = document.getElementById('heartMeterPercent');
const heartMeterProgress = document.getElementById('heartMeterProgress');
const pulseHeartBtn = document.getElementById('pulseHeartBtn');
const winkStickerBurstWrap = document.getElementById('winkStickerBurstWrap');

const sparklingJuiceBtn = document.getElementById('sparklingJuiceBtn');
const balloonCountBadge = document.getElementById('balloonCountBadge');
const wishesTagsWrap = document.getElementById('wishesTagsWrap');

const royalEnvelopeCover = document.getElementById('royalEnvelopeCover');
const royalWaxSealBtn = document.getElementById('royalWaxSealBtn');
const royalScrollAssembly = document.getElementById('royalScrollAssembly');
const scrollCylinder = document.getElementById('scrollCylinder');
const royalNobleLetterSheet = document.getElementById('royalNobleLetterSheet');
const royalSalutation = document.getElementById('royalSalutation');
const royalBodyText = document.getElementById('royalBodyText');
const royalSignoff = document.getElementById('royalSignoff');
const finishTypingNowBtn = document.getElementById('finishTypingNowBtn');
const recloseEnvelopeBtn = document.getElementById('recloseEnvelopeBtn');

const answerLevelPills = document.querySelectorAll('.answer-level-pill');
const futureReplyLine = document.getElementById('futureReplyLine');

const continuityParallaxStage = document.getElementById('continuityParallaxStage');
const continuityShockwaveLayer = document.getElementById('continuityShockwaveLayer');

const interactiveStickers = document.querySelectorAll('.interactive-sticker');
const catEyes0 = charmerCatBox?.querySelector('.cat-eyes-stage-0');
const catEyes1 = charmerCatBox?.querySelector('.cat-eyes-stage-1');
const catEyes2 = charmerCatBox?.querySelector('.cat-eyes-stage-2');

let yesClicks = 0;
let blowProgress = 0;
let blowTimerId = null;
let candlesExtinguished = false;
let heartScore = 0;

let balloonDelayTimer = null;
let balloonSpawnInterval = null;
const activeTimeouts = new Set();
const poppedWishes = [];

let letterTypingTimer = null;
const letterTimeouts = [];

const ANONYMOUS_REPLY_TEXT = "Ne crois pas que je vais te juger, choisis ce que tu veux, c’est anonyme.";
const ROYAL_SALUTATION_TEXT = 'Ma chère Malicka,';
const ROYAL_BODY_TEXT =
  "En ce jour qui célèbre tes dix-neuf années passées sur cette planète bleue, avec tout le respect et la douceur qu'inspire une présence aussi rare que la tienne.\n\n" +
  "Que la grâce et la baraka d'Allah accompagnent tes études, tes projets et chacun de tes pas, qu'Il garde ton cœur serein et te remplisse de joie, de lumière et de belles réussites.";
const ROYAL_SIGNOFF_TEXT = 'S.(★‿★) ♡';

const POP_STICKERS = ['🌸', '💖', '✨', '🎀', '⭐', '💫', '🙈', '😄'];
const FLOWERS_AND_STICKERS = ['🌹', '🌷', '🌸', '🌺', '🌻', '💖', '✨', '🎀', '🦋', '💫'];
const WISH_WORDS = ['Joie', 'Sérénité', 'Réussite', 'Paix', 'Doux sourires', 'Lumière', 'Tendresse', 'Éclat', 'Harmonie', 'Élan', 'Gratitude', 'Douceur'];
const BALLOON_EMOJIS = ['🎈', '🩷', '💜', '💛', '🌸'];

function scheduleTimeout(fn, delay) {
  const id = setTimeout(() => {
    activeTimeouts.delete(id);
    fn();
  }, delay);
  activeTimeouts.add(id);
  return id;
}

function getPointerCoords(event, fallbackEl) {
  if (event && (event.clientX || event.clientY)) {
    return { x: event.clientX, y: event.clientY };
  }
  const rect = fallbackEl?.getBoundingClientRect();
  if (rect && (rect.width || rect.height)) {
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

function bindKeyboardActivate(el, handler) {
  el?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handler(event);
    }
  });
}

function clearLetterTimers() {
  if (letterTypingTimer) {
    clearInterval(letterTypingTimer);
    letterTypingTimer = null;
  }
  while (letterTimeouts.length > 0) {
    clearTimeout(letterTimeouts.pop());
  }
}

function showFullRoyalLetterText() {
  clearLetterTimers();
  royalScrollAssembly.hidden = true;
  royalNobleLetterSheet.hidden = false;
  royalNobleLetterSheet.classList.remove('is-closing');
  royalSalutation.textContent = ROYAL_SALUTATION_TEXT;
  royalBodyText.textContent = ROYAL_BODY_TEXT;
  royalSignoff.textContent = ROYAL_SIGNOFF_TEXT;
}

function startFastLetterWriting() {
  clearLetterTimers();
  royalSalutation.textContent = '';
  royalBodyText.textContent = '';
  royalSignoff.textContent = '';

  const fullStream = `${ROYAL_SALUTATION_TEXT}\n\n${ROYAL_BODY_TEXT}\n\n${ROYAL_SIGNOFF_TEXT}`;
  const salLen = ROYAL_SALUTATION_TEXT.length;
  const bodyStart = salLen + 2;
  const bodyEnd = bodyStart + ROYAL_BODY_TEXT.length;
  const signStart = bodyEnd + 2;

  let index = 0;
  letterTypingTimer = setInterval(() => {
    index += 3;
    if (index <= salLen) {
      royalSalutation.textContent = fullStream.slice(0, index);
    } else if (index <= bodyEnd) {
      royalSalutation.textContent = ROYAL_SALUTATION_TEXT;
      royalBodyText.textContent = fullStream.slice(bodyStart, index);
    } else {
      royalSalutation.textContent = ROYAL_SALUTATION_TEXT;
      royalBodyText.textContent = ROYAL_BODY_TEXT;
      royalSignoff.textContent = fullStream.slice(signStart, index);
    }
    if (index >= fullStream.length) showFullRoyalLetterText();
  }, 16);
}

function resetRoyalEnvelopeState() {
  clearLetterTimers();
  royalWhitePinkFlash.classList.remove('flash-active', 'close-flash-active');
  royalEnvelopeCover.classList.remove('flap-lifted', 'cover-opened', 'reseal-pulse');
  royalScrollAssembly.hidden = true;
  royalScrollAssembly.classList.remove('knot-untying', 'unrolling-out');
  royalNobleLetterSheet.hidden = true;
  royalNobleLetterSheet.classList.remove('is-closing');
  royalSalutation.textContent = '';
  royalBodyText.textContent = '';
  royalSignoff.textContent = '';
}

function recloseRoyalEnvelopeWithEffect(event) {
  if (royalNobleLetterSheet.hidden && royalScrollAssembly.hidden) {
    resetRoyalEnvelopeState();
    return;
  }
  clearLetterTimers();
  const { x, y } = getPointerCoords(event, royalNobleLetterSheet);

  royalNobleLetterSheet.classList.add('is-closing');
  popStickersAt(x, y, 12, ['✨', '🌸', '💜', '👑', '💫']);

  royalWhitePinkFlash.classList.remove('flash-active', 'close-flash-active');
  void royalWhitePinkFlash.offsetWidth;
  royalWhitePinkFlash.classList.add('close-flash-active');

  letterTimeouts.push(setTimeout(() => {
    royalNobleLetterSheet.hidden = true;
    royalNobleLetterSheet.classList.remove('is-closing');
    royalScrollAssembly.hidden = true;
    royalScrollAssembly.classList.remove('knot-untying', 'unrolling-out');
    royalSalutation.textContent = '';
    royalBodyText.textContent = '';
    royalSignoff.textContent = '';

    royalEnvelopeCover.classList.remove('cover-opened', 'flap-lifted', 'reseal-pulse');
    void royalEnvelopeCover.offsetWidth;
    royalEnvelopeCover.classList.add('reseal-pulse');
  }, 560));

  letterTimeouts.push(setTimeout(() => {
    royalEnvelopeCover.classList.remove('reseal-pulse');
  }, 1500));
}

function clearBalloonGame() {
  if (balloonDelayTimer) clearTimeout(balloonDelayTimer);
  if (balloonSpawnInterval) clearInterval(balloonSpawnInterval);
  balloonDelayTimer = null;
  balloonSpawnInterval = null;
  balloonSkyLayer.innerHTML = '';
}

function renderWishesSummary() {
  wishesTagsWrap.innerHTML = '';
  if (poppedWishes.length === 0) {
    const emptyNote = document.createElement('span');
    emptyNote.className = 'wish-pill-badge';
    emptyNote.textContent = '✦ Éclate les ballons';
    wishesTagsWrap.appendChild(emptyNote);
    return;
  }
  poppedWishes.forEach((word) => {
    const badge = document.createElement('span');
    badge.className = 'wish-pill-badge';
    badge.textContent = `✦ ${word}`;
    wishesTagsWrap.appendChild(badge);
  });
}

function resetExperienceState() {
  yesClicks = 0;
  blowProgress = 0;
  candlesExtinguished = false;
  heartScore = 0;
  poppedWishes.length = 0;

  setCatMood(0);
  yesBtn.style.setProperty('--yes-scale', '1');
  noBtn.style.position = '';
  noBtn.style.left = '';
  noBtn.style.top = '';

  blowMeterFill.style.width = '0%';
  blowHoldLabel.textContent = 'Maintiens pour souffler 🌬️';
  blessingLine.textContent = '';
  openCakeStage.classList.remove('is-blowing', 'is-finished');
  grandCakeBox.classList.remove('blowing', 'candles-out');
  grandBirthdayTitle.classList.remove('lit-celebration');

  heartMeterPercent.textContent = '0%';
  heartMeterProgress.style.width = '0%';
  winkStickerBurstWrap.classList.remove('active');

  balloonCountBadge.textContent = 'Vœux éclatés : 0';
  renderWishesSummary();
  resetRoyalEnvelopeState();
  answerLevelPills.forEach((b) => b.classList.remove('selected'));
  futureReplyLine.textContent = '';
}

function spawnSingleBalloon() {
  if (!scene4.classList.contains('scene-active')) return;
  const balloon = document.createElement('button');
  balloon.type = 'button';
  balloon.className = 'falling-wish-balloon';

  const word = WISH_WORDS[Math.floor(Math.random() * WISH_WORDS.length)];
  const emoji = BALLOON_EMOJIS[Math.floor(Math.random() * BALLOON_EMOJIS.length)];
  const leftPercent = 8 + Math.random() * 82;
  const duration = 6.8 + Math.random() * 2.8;
  const drift = `${Math.round((Math.random() - 0.5) * 90)}px`;

  balloon.style.left = `${leftPercent}vw`;
  balloon.style.setProperty('--fall-dur', `${duration}s`);
  balloon.style.setProperty('--drift', drift);
  balloon.innerHTML = `<span class="balloon-bubble-art">${emoji}</span>`;

  balloon.addEventListener('click', (event) => {
    const { x, y } = getPointerCoords(event, balloon);
    poppedWishes.push(word);
    balloonCountBadge.textContent = `Vœux éclatés : ${poppedWishes.length}`;
    renderWishesSummary();

    const chip = document.createElement('div');
    chip.className = 'popped-wish-chip';
    chip.style.left = `${x}px`;
    chip.style.top = `${y}px`;
    chip.textContent = word;
    document.body.appendChild(chip);
    scheduleTimeout(() => chip.remove(), 1200);

    popStickersAt(x, y, 5, ['✨', '🎉', '🌸', '⭐']);
    balloon.remove();
  }, { once: true });

  balloonSkyLayer.appendChild(balloon);
  scheduleTimeout(() => balloon.remove(), (duration + 0.4) * 1000);
}

function startBalloonGameAfterDelay() {
  clearBalloonGame();
  balloonDelayTimer = setTimeout(() => {
    if (!scene4.classList.contains('scene-active')) return;
    spawnSingleBalloon();
    balloonSpawnInterval = setInterval(spawnSingleBalloon, 1750);
  }, 2000);
}

function showScene(target, modeClass) {
  stopBlowing();
  clearBalloonGame();
  clearLetterTimers();
  transitionCurtain.innerHTML = '';

  Object.values(scenes).forEach((sc) => {
    const active = sc === target;
    sc.classList.toggle('scene-active', active);
    sc.inert = !active;
  });
  pageBody.className = modeClass;
  window.scrollTo(0, 0);

  if (target === scene4) startBalloonGameAfterDelay();
  if (target === scene5) resetRoyalEnvelopeState();
}

function setCatMood(stage) {
  if (catEyes0) catEyes0.style.display = stage === 0 ? 'block' : 'none';
  if (catEyes1) catEyes1.style.display = stage === 1 ? 'block' : 'none';
  if (catEyes2) catEyes2.style.display = stage === 2 ? 'block' : 'none';

  charmerCatBox?.classList.remove('stage-1', 'stage-2');
  if (stage === 1) charmerCatBox?.classList.add('stage-1');
  if (stage === 2) charmerCatBox?.classList.add('stage-2');
}

function popStickersAt(centerX, centerY, count = 6, customIcons = POP_STICKERS) {
  for (let i = 0; i < count; i += 1) {
    const mini = document.createElement('span');
    mini.className = 'pop-mini-sticker';
    mini.textContent = customIcons[Math.floor(Math.random() * customIcons.length)];

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const distance = 55 + Math.random() * 75;
    mini.style.left = `${centerX - 14}px`;
    mini.style.top = `${centerY - 14}px`;
    mini.style.setProperty('--dx', `${Math.round(Math.cos(angle) * distance)}px`);
    mini.style.setProperty('--dy', `${Math.round(Math.sin(angle) * distance - 22)}px`);
    mini.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 90)}deg`);

    document.body.appendChild(mini);
    scheduleTimeout(() => mini.remove(), 750);
  }
}

charmerCatBox?.addEventListener('click', (event) => {
  const { x, y } = getPointerCoords(event, charmerCatBox);
  charmerCatBox.classList.remove('cat-tap-bounce');
  void charmerCatBox.offsetWidth;
  charmerCatBox.classList.add('cat-tap-bounce');
  scheduleTimeout(() => charmerCatBox.classList.remove('cat-tap-bounce'), 220);
  popStickersAt(x, y, 7, POP_STICKERS);
});

interactiveStickers.forEach((sticker) => {
  sticker.addEventListener('click', (event) => {
    const { x, y } = getPointerCoords(event, sticker);
    sticker.classList.add('popped');
    scheduleTimeout(() => sticker.classList.remove('popped'), 200);
    popStickersAt(x, y, 5);
  });
});

function evadeAwayFromYes() {
  const arenaRect = choiceArena.getBoundingClientRect();
  const noRect = noBtn.getBoundingClientRect();
  const yesRect = yesBtn.getBoundingClientRect();

  const noW = noRect.width || 155;
  const noH = noRect.height || 62;
  const maxX = Math.max(10, arenaRect.width - noW - 10);
  const maxY = Math.max(10, arenaRect.height - noH - 10);

  const yesCenterX = (yesRect.left + yesRect.right) / 2 - arenaRect.left;
  const yesCenterY = (yesRect.top + yesRect.bottom) / 2 - arenaRect.top;
  const safeRadius = Math.max(160, yesRect.width * 0.72 + noW * 0.72);

  let bestX = 10;
  let bestY = 10;
  let bestDistance = -1;

  for (let i = 0; i < 20; i += 1) {
    const candX = 10 + Math.random() * Math.max(1, maxX - 10);
    const candY = 10 + Math.random() * Math.max(1, maxY - 10);
    const dist = Math.hypot(candX + noW / 2 - yesCenterX, candY + noH / 2 - yesCenterY);
    if (dist > bestDistance) {
      bestDistance = dist;
      bestX = candX;
      bestY = candY;
    }
    if (dist >= safeRadius && Math.random() > 0.3) {
      bestX = candX;
      bestY = candY;
      break;
    }
  }

  noBtn.style.position = 'absolute';
  noBtn.style.left = `${Math.round(bestX)}px`;
  noBtn.style.top = `${Math.round(bestY)}px`;
}

function triggerLightBurst(count = 28, icons = ['🌸', '💖', '🌷', '✨', '🎀', '💜', '🌹', '⭐']) {
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement('div');
    el.className = 'mega-burst-item';
    el.textContent = icons[i % icons.length];
    el.style.fontSize = `${22 + Math.random() * 22}px`;
    el.style.left = `${Math.random() * 96}vw`;
    el.style.setProperty('--sway', `${(Math.random() - 0.5) * 130}px`);
    el.style.setProperty('--sway-end', `${(Math.random() - 0.5) * 190}px`);
    el.style.setProperty('--dur', `${1.05 + Math.random() * 0.45}s`);
    transitionCurtain.appendChild(el);
    scheduleTimeout(() => el.remove(), 1500);
  }
}

yesBtn.addEventListener('click', () => {
  yesClicks += 1;
  if (yesClicks === 1) {
    setCatMood(1);
    yesBtn.style.setProperty('--yes-scale', '1.12');
    evadeAwayFromYes();
    return;
  }
  if (yesClicks === 2) {
    setCatMood(2);
    yesBtn.style.setProperty('--yes-scale', '1.24');
    evadeAwayFromYes();
    return;
  }
  showScene(scene2, 'mode-scene-2');
  triggerLightBurst();
});

noBtn.addEventListener('pointerenter', evadeAwayFromYes);
noBtn.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  evadeAwayFromYes();
});

function completeBlow() {
  if (candlesExtinguished) return;
  candlesExtinguished = true;
  blowProgress = 100;
  blowMeterFill.style.width = '100%';

  openCakeStage.classList.remove('is-blowing');
  openCakeStage.classList.add('is-finished');
  grandCakeBox.classList.remove('blowing');
  grandCakeBox.classList.add('candles-out');
  grandBirthdayTitle.classList.add('lit-celebration');

  blessingLine.textContent = "Que cette nouvelle année t'apporte paix, lumière et bonheur ♡";
  blowHoldLabel.textContent = 'Joyeux 19 ans Malicka ♡';
  triggerLightBurst();
}

function startBlowing() {
  if (candlesExtinguished || blowTimerId) return;
  openCakeStage.classList.add('is-blowing');
  grandCakeBox.classList.add('blowing');
  blowHoldLabel.textContent = 'Continue de souffler... 🌬️';

  blowTimerId = setInterval(() => {
    blowProgress = Math.min(100, blowProgress + 5);
    blowMeterFill.style.width = `${blowProgress}%`;
    if (blowProgress >= 100) {
      stopBlowing();
      completeBlow();
    }
  }, 40);
}

function stopBlowing() {
  if (blowTimerId) {
    clearInterval(blowTimerId);
    blowTimerId = null;
  }
  openCakeStage.classList.remove('is-blowing');
  grandCakeBox.classList.remove('blowing');
  if (!candlesExtinguished && blowProgress < 100) blowHoldLabel.textContent = 'Maintiens pour souffler 🌬️';
}

blowHoldBtn.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  startBlowing();
});
window.addEventListener('pointerup', stopBlowing);
window.addEventListener('pointercancel', stopBlowing);

function addHeartScore(points, clientX, clientY) {
  const prevScore = heartScore;
  heartScore = Math.min(100, heartScore + points);
  heartMeterPercent.textContent = `${heartScore}%`;
  heartMeterProgress.style.width = `${heartScore}%`;

  if (clientX && clientY) popStickersAt(clientX, clientY, 5);
  if (heartScore >= 100 && prevScore < 100) {
    winkStickerBurstWrap.classList.add('active');
    const rect = winkStickerBurstWrap.getBoundingClientRect();
    popStickersAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 18, FLOWERS_AND_STICKERS);
  }
}

pulseHeartBtn.addEventListener('click', (event) => {
  const { x, y } = getPointerCoords(event, pulseHeartBtn);
  addHeartScore(25, x, y);
});
sparklingJuiceBtn.addEventListener('click', (event) => {
  const { x, y } = getPointerCoords(event, sparklingJuiceBtn);
  popStickersAt(x, y, 9, ['✨', '💛', '🌟', '🌸']);
});

royalWaxSealBtn.addEventListener('click', (event) => {
  clearLetterTimers();
  const { x, y } = getPointerCoords(event, royalWaxSealBtn);

  royalEnvelopeCover.classList.add('flap-lifted');
  popStickersAt(x, y, 10, ['✨', '🌸', '💖', '🌹']);

  royalWhitePinkFlash.classList.remove('flash-active', 'close-flash-active');
  void royalWhitePinkFlash.offsetWidth;
  royalWhitePinkFlash.classList.add('flash-active');

  letterTimeouts.push(setTimeout(() => {
    royalEnvelopeCover.classList.add('cover-opened');
    royalScrollAssembly.hidden = false;
    royalScrollAssembly.classList.remove('knot-untying', 'unrolling-out');
    void scrollCylinder.offsetWidth;
  }, 460));

  letterTimeouts.push(setTimeout(() => royalScrollAssembly.classList.add('knot-untying'), 1520));
  letterTimeouts.push(setTimeout(() => royalScrollAssembly.classList.add('unrolling-out'), 1980));
  letterTimeouts.push(setTimeout(() => {
    royalScrollAssembly.hidden = true;
    royalNobleLetterSheet.hidden = false;
    royalNobleLetterSheet.classList.remove('is-closing');
    startFastLetterWriting();
  }, 2380));
});

finishTypingNowBtn.addEventListener('click', showFullRoyalLetterText);
recloseEnvelopeBtn.addEventListener('click', recloseRoyalEnvelopeWithEffect);

answerLevelPills.forEach((btn) => {
  btn.addEventListener('click', (event) => {
    answerLevelPills.forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
    futureReplyLine.textContent = ANONYMOUS_REPLY_TEXT;
    const { x, y } = getPointerCoords(event, btn);
    popStickersAt(x, y, 6, ['✨', '🌸', '💫']);
  });
});

function spawnContinuityShockwave(clientX, clientY) {
  const rect = scene6.getBoundingClientRect();
  const rawX = clientX || rect.left + rect.width / 2;
  const rawY = clientY || rect.top + rect.height / 2;

  const wave = document.createElement('span');
  wave.className = 'shockwave-ring';
  wave.style.left = `${rawX - rect.left}px`;
  wave.style.top = `${rawY - rect.top}px`;
  continuityShockwaveLayer.appendChild(wave);
  scheduleTimeout(() => wave.remove(), 1450);

  popStickersAt(rawX, rawY, 10, ['✨', '🌸', '💜', '⭐']);
}

scene6.addEventListener('pointermove', (event) => {
  const rect = scene6.getBoundingClientRect();
  const nx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 24;
  const ny = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 24;
  continuityParallaxStage.style.setProperty('--px', `${nx.toFixed(1)}px`);
  continuityParallaxStage.style.setProperty('--py', `${ny.toFixed(1)}px`);
});

continuityParallaxStage.addEventListener('click', (event) => {
  spawnContinuityShockwave(event.clientX, event.clientY);
});

replayFromScene6Btn.addEventListener('click', (event) => {
  spawnContinuityShockwave(event.clientX, event.clientY);
  resetExperienceState();
  scheduleTimeout(() => showScene(scene1, 'mode-scene-1'), 240);
});

bindKeyboardActivate(charmerCatBox, () => charmerCatBox.click());
bindKeyboardActivate(continuityParallaxStage, (event) => {
  const { x, y } = getPointerCoords(event, continuityParallaxStage);
  spawnContinuityShockwave(x, y);
});

backFromCakeBtn.addEventListener('click', () => showScene(scene1, 'mode-scene-1'));
continueToScene3Btn.addEventListener('click', () => {
  showScene(scene3, 'mode-scene-3');
  triggerLightBurst();
});
backToScene2Btn.addEventListener('click', () => showScene(scene2, 'mode-scene-2'));
toScene4GiftsBtn.addEventListener('click', () => {
  showScene(scene4, 'mode-scene-4');
  triggerLightBurst();
});
backToScene3Btn.addEventListener('click', () => showScene(scene3, 'mode-scene-3'));
toScene5Btn.addEventListener('click', () => {
  showScene(scene5, 'mode-scene-5');
  triggerLightBurst(36, ['🌹', '✨', '🌸', '💖', '💫']);
});
backToScene4Btn.addEventListener('click', () => showScene(scene4, 'mode-scene-4'));
toScene6SignatureBtn.addEventListener('click', () => {
  showScene(scene6, 'mode-scene-6');
  triggerLightBurst(24, ['✨', '🌸', '💜', '💫']);
  scheduleTimeout(() => spawnContinuityShockwave(), 240);
});

renderWishesSummary();