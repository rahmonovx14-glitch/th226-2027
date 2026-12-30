/* ===== SOZLAMALAR ===== */
const SONG_ID = "E8gmARGvPlI";   // Wham! – Last Christmas (rasmiy video)
const SONG_START = 171;          // 2:51
const SONG_END = 0;              // 0 = oxirigacha

const $ = s => document.querySelector(s);

/* ===== TABRIKLAR ===== */
const openings = [
  n => `<mark>${n}</mark>, as the last lights of 2026 glow, may you see how beautifully you have grown.`,
  n => `Dear <mark>${n}</mark>, this year was brighter because you were in it.`,
  n => `<mark>${n}</mark>, somewhere tonight a star is shining just for you.`,
  n => `Dear <mark>${n}</mark>, pause for one quiet moment. You made it, and you made it beautifully.`,
  n => `<mark>${n}</mark>, every great story has a heart, and yours has so much light in it.`,
  n => `To <mark>${n}</mark>, with the warmest wishes of a winter night.`,
  n => `<mark>${n}</mark>, the world is a little kinder with your smile in it.`,
  n => `Dear <mark>${n}</mark>, may tonight wrap you in warmth and wonder.`
];
const middles = [
  "You carried your hopes through every season, and they are still shining.",
  "The hard days taught you strength. The good days showed you why it was worth it.",
  "Keep the laughter, keep the friends, and leave the heavy things behind with the old year.",
  "Your quiet courage did more than you will ever know.",
  "Every small step you took has brought you closer to something wonderful.",
  "You are not the same person who began this year. You are braver.",
  "The best of you is not behind you. It is only just beginning."
];
const wishes = [
  "May 2027 greet you with open doors, joyful mornings and dreams that come true.",
  "May your new year be soft where you need rest and golden where you dare to shine.",
  "In 2027, may happiness find you often and stay a little longer each time.",
  "May your family be healthy, your heart be light and your plans take flight.",
  "May every month of 2027 bring you one more reason to smile.",
  "May success walk beside you, and may love always know your address.",
  "May 2027 be the year you look back on and whisper: that was magical."
];
const secrets = [
  "Your best chapter begins at midnight.",
  "What you are hoping for is already on its way.",
  "Shine gently. The world can see you.",
  "Something beautiful is waiting for you in 2027.",
  "You are someone's favourite reason to smile.",
  "The courage you need is already yours.",
  "Dream bigger. The year is wide enough.",
  "Good things are learning your name."
];

/* Bir xil ism doim bir xil tabrik oladi */
function hash(text) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return h >>> 0;
}
const pick = (list, key) => list[hash(key) % list.length];
const escapeHTML = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
function cleanName(raw) {
  const s = raw.replace(/\s+/g, " ").trim().replace(/[‘’`ʻʼ]/g, "'");
  return s.replace(/(^|[ -])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());
}

/* ===== MAXSUS ISMLAR: quticha ichidan video chiqadi ===== */
const SPECIAL = {
  lola: {
    video: "video_2026-12-30_11-10-59.mp4",
    lines: [
      "<mark>Lola</mark>, your name means tulip, and like a tulip you bring spring even to the heart of winter.",
      "You bloom in your own time, with a grace that no one can hurry and no frost can take away.",
      "May 2027 bring you gentle joys, bright victories and a smile that never fades."
    ],
    secret: "Every tulip has its spring. Yours is beginning."
  }
};
SPECIAL.lolaxon = SPECIAL["лола"] = SPECIAL.lola;

/* ===== SOVG'A RASMLARI (AI, gifts/ papkasi) ===== */
const GIFTS = [
  [/headphone|airpods|quloqchin|naushnik/, "headphones", "May every song find you happy."],
  [/tablet|ipad|planshet/, "tablet", "For every bright idea you have."],
  [/phone|telefon|samsung|ayfon|redmi/, "phone", "May it always ring with good news."],
  [/laptop|macbook|noutbuk|computer|kompyuter/, "laptop", "For the great things you are about to build."],
  [/moto/, "moto", "Ride safely toward everything you love."],
  [/\bcars?\b|mashina|avto|bmw|mercedes|mers|malibu|gentra|cobalt/, "car", "May every road lead you somewhere beautiful."],
  [/house|home|apartment|flat\b|\buy(im|li)?\b|kvartira|hovli/, "house", "May it always be full of light and laughter."],
  [/money|rich|pul|boylik|dollar|salary|maosh|business|biznes/, "money", "May abundance follow your honest work."],
  [/health|sog'l|salomat/, "health", "The most precious gift of all. Stay well, always."],
  [/love|family|happ|sevgi|muhabbat|oila|baxt|flower|gul/, "love", "May your heart always feel at home."],
  [/study|exam|grant|univers|diplom|grade|o'qish|imtihon|baho|sessiya|ielts/, "study", "Your hard work is about to bloom."],
  [/travel|trip|journey|sayohat|safar|dubai|dubay|paris|parij|umrah|umra|hajj|haj\b|turkey|turkiya|korea|koreya|america|amerika|usa/, "travel", "The world is waiting for you. Pack your dreams."],
  [/watch|soat/, "watch", "May all your moments be golden."],
  [/\bcats?\b|kitten|mushuk/, "cat", "A tiny friend with a very big heart."],
  [/\bdogs?\b|puppy|kuchuk/, "dog", "Loyal love, wrapped with a bow."],
  [/bike|bicycle|velosiped/, "bike", "May the wind always be on your side."],
  [/\bring\b|wedding|uzuk|to'y|nikoh/, "ring", "For a love that lasts forever."],
  [/football|soccer|futbol/, "football", "The winning goal is yours."],
  [/camera|kamera|foto/, "camera", "Capture every moment worth keeping."],
  [/playstation|ps5|ps4|xbox|console|game|o'yin|pristavka/, "console", "Level up in every way this year."],
  [/shoes|sneaker|krossovka|tufli|poyabzal/, "shoes", "Step into the new year in style."],
  [/\bbag\b|sumka/, "bag", "Carry only good things into 2027."],
  [/dress|ko'ylak|libos/, "dress", "Made for your brightest evening."],
  [/perfume|atir/, "perfume", "May you leave a lovely memory everywhere."],
  [/\bjob\b|work|career|\bish(im)?\b/, "job", "The right door is about to open."],
  [/cake|sweet|chocolate|tort|shirinlik/, "sweets", "May your year be every bit as sweet."]
];
function findGift(text) {
  const key = text.toLowerCase().replace(/[‘’`ʻʼ]/g, "'");
  return GIFTS.find(([re]) => re.test(key)) || [0, "gift", "Santa has written it down. Believe, and watch it come true."];
}
function showGift(text) {
  const [, file, line] = findGift(text);
  $("#art").innerHTML = `<div class="photo"><div class="rays"></div><figure><img alt="" src="gifts/${file}.jpg"></figure></div>
    <p>Your wish: ${escapeHTML(text)}</p><small>${line}</small>`;
}
const firstWord = name => (name.toLowerCase().match(/\p{L}+/u) || [""])[0];
const special = () => SPECIAL[firstWord($("#person").textContent)];

/* ===== SAHNALAR ===== */
let current = "intro", secretText = "", opened = false;
function go(id) {
  if (id === current) return;
  if (current === "gift") stopClip();
  current = id;
  document.body.dataset.scene = id;
  document.querySelectorAll(".scene").forEach(s => s.classList.toggle("active", s.id === id));
  $("#" + id).scrollTop = 0;
  rockets = [];
  Sound.scene(id);
}
document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => {
  if (b.id === "enter") Sound.start();
  go(b.dataset.go);
}));

$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const name = cleanName($("#who").value);
  if (!/\p{L}/u.test(name)) {
    $("#error").textContent = "Please write your name first ✨";
    const f = $("#form input");
    f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake"); f.focus();
    return;
  }
  $("#error").textContent = "";
  $("#who").blur();
  const key = name.toLowerCase();
  $("#person").textContent = name;
  const vip = SPECIAL[firstWord(name)];
  if (vip) { $("#clip").src = vip.video; $("#clip").load(); }   // oldindan yuklab qo'yamiz
  const lines = vip ? vip.lines : [pick(openings, key + "a")(escapeHTML(name)), pick(middles, key + "b"), pick(wishes, key + "c")];
  $("#message").innerHTML = lines.map((l, i) => `<p class="r" style="--d:${1.9 + i}s">${l}</p>`).join("");
  secretText = vip ? vip.secret : pick(secrets, key + "d");
  $("#wish").value = "";
  resetGift();
  go("santa");
});

$("#wishForm").addEventListener("submit", e => {
  e.preventDefault();
  if (!$("#wish").value.trim()) {
    $("#wishError").textContent = "Santa is waiting… write your wish ✨";
    $("#wish").focus();
    return;
  }
  $("#wishError").textContent = "";
  $("#wish").blur();
  new Image().src = `gifts/${findGift($("#wish").value)[1]}.jpg`;
  go("greet");
});

function stopClip() {
  $("#clip").pause();
}
function reveal() {
  $("#box").hidden = true;
  $("#present").hidden = false;
  if (!special()) showGift($("#wish").value.trim());
  if (special()) $("#clip").play().catch(() => { $("#clip").controls = true; });
  const r = $("#present").getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 3, 90, 4.5);
}

function resetGift() {
  opened = false;
  $("#box").classList.remove("opened");
  $("#box").hidden = false;
  $("#present").hidden = true;
  $("#art").innerHTML = "";
  stopClip();
  $("#clip").hidden = true;
  $("#clip").controls = false;
  $("#secret").textContent = "";
  $("#secret").classList.remove("show");
  $("#giftTitle").textContent = "One last surprise...";
  $("#open").hidden = false;
  $("#toFinale").hidden = true;
}
$("#clip").addEventListener("click", () => $("#clip").play().catch(() => {}));
$("#open").addEventListener("click", () => {
  if (opened) return;
  opened = true;
  $("#open").hidden = true;
  $("#box").classList.add("opened");
  $("#giftTitle").textContent = `For you, ${$("#person").textContent}`;
  const r = $("#box").getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 110, 5);
  Sound.chime();
  const vip = special(), clip = $("#clip");
  if (vip) {
    // video bosish paytida yuklanadi va o'ynaydi (iPhone shuni talab qiladi)
    clip.onerror = () => { clip.hidden = true; showGift($("#wish").value.trim()); };
    if (!clip.getAttribute("src")) clip.src = vip.video;
    clip.controls = false;
    clip.currentTime = 0;
    clip.muted = true;
    clip.hidden = false;
    clip.play().catch(() => {});
  }
  setTimeout(() => { if (opened) reveal(); }, 1100);
  setTimeout(() => {
    if (!opened) return;
    $("#secret").textContent = `“${secretText}”`;
    $("#secret").classList.add("show");
  }, 900);
  setTimeout(() => { if (opened) $("#toFinale").hidden = false; }, 2600);
});
$("#again").addEventListener("click", () => {
  $("#who").value = "";
  resetGift();
  Sound.restart();
  go("intro");
});

/* ===== MUSIQA =====
   Qo'shiq YouTube'ning rasmiy pleyeridan o'ynaydi (fayl saytga joylanmaydi). */
const Sound = (() => {
  let on = true, started = false, yt = null, ready = false, ctx = null;

  function loadYouTube() {
    window.onYouTubeIframeAPIReady = () => {
      yt = new YT.Player("player", {
        width: 200, height: 200, videoId: SONG_ID,
        playerVars: { start: SONG_START, end: SONG_END || undefined, playsinline: 1, rel: 0 },
        events: {
          onReady: () => { ready = true; if (started && on) play(); },
          onStateChange: e => {
            if (e.data === YT.PlayerState.PLAYING) $("#hint").textContent = "";
            if (e.data === YT.PlayerState.ENDED && on) { yt.seekTo(SONG_START, true); yt.playVideo(); }
          },
          onError: () => { $("#hint").textContent = "Music unavailable here. Open the site online."; }
        }
      });
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => { $("#hint").textContent = "No internet: music unavailable."; };
    document.head.append(s);
  }
  function play() {
    yt.unMute(); yt.setVolume(volume()); yt.playVideo();
    // iPhone ba'zan pleyerning o'ziga bosishni talab qiladi
    setTimeout(() => {
      if (on && started && yt.getPlayerState() !== 1 && yt.getPlayerState() !== 3)
        $("#hint").textContent = "Tap ▶ to start the music";
    }, 1800);
  }
  const volume = () => ({ intro: 45, name: 50, greet: 75, gift: 85, finale: 100 })[current];

  function note(freq, when, dur, gain) {
    if (!ctx || !on) return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + when;
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + .03);
    g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + dur);
  }

  function showPlayer() {
    const visible = on && started;
    $("#music").hidden = !visible;
    document.body.classList.toggle("music", visible);
  }

  loadYouTube();
  return {
    start() {
      started = true;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !ctx) ctx = new AC();
      showPlayer();
      if (ready && on) play();
    },
    scene() { if (ready && on && started) yt.setVolume(volume()); },
    restart() { if (ready && started) { yt.seekTo(SONG_START, true); if (on) play(); else yt.pauseVideo(); } },
    toggle() {
      on = !on;
      $("#sound").textContent = `♪ Sound: ${on ? "ON" : "OFF"}`;
      $("#sound").setAttribute("aria-pressed", on);
      if (!started) return;
      showPlayer();
      if (ready) on ? play() : yt.pauseVideo();
    },
    chime() { [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * .12, 1.4, .12)); },
    boom() { note(90, 0, .7, .2); }
  };
})();
$("#sound").addEventListener("click", () => Sound.toggle());

/* ===== QOR, YULDUZLAR, ZARRALAR, SALYUT ===== */
const canvas = $("#fx"), g = canvas.getContext("2d");
let W, H, stars = [], snow = [], motes = [], sparks = [], rockets = [], last = 0, nextRocket = 0;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a, b) => a + Math.random() * (b - a);

function resize() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  canvas.width = W * d; canvas.height = H * d;
  g.setTransform(d, 0, 0, d, 0, 0);
  const k = Math.min(1, W / 1100) * (calm ? .4 : 1);
  const make = (n, f) => Array.from({ length: Math.round(n) }, f);
  stars = make(70 + 80 * k, () => ({ x: rand(0, W), y: rand(0, H * .7), r: rand(.4, 1.4), p: rand(0, 7) }));
  snow = make(50 + 110 * k, () => ({ x: rand(0, W), y: rand(0, H), r: rand(.8, 3.2), p: rand(0, 7) }));
  motes = make(14 + 26 * k, () => ({ x: rand(0, W), y: rand(0, H), r: rand(1, 2.6), p: rand(0, 7) }));
}
function burst(x, y, n, power) {
  const hue = rand(36, 50);
  for (let i = 0; i < n; i++) {
    const a = rand(0, Math.PI * 2), v = Math.sqrt(Math.random()) * power;
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, hue: hue + rand(-6, 10) });
  }
}
function dot(x, y, r, color) {
  g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
}
function frame(t) {
  const dt = Math.min((t - last) / 16.7, 3) || 1;
  last = t;
  g.clearRect(0, 0, W, H);
  stars.forEach(s => dot(s.x, s.y, s.r, `rgba(255,248,225,${.45 + .45 * Math.sin(t / 700 + s.p)})`));
  motes.forEach(m => {
    m.y -= .25 * m.r * dt; m.x += Math.sin(t / 1200 + m.p) * .3 * dt;
    if (m.y < -10) { m.y = H + 10; m.x = rand(0, W); }
    dot(m.x, m.y, m.r * 3, "rgba(245,200,100,.08)");
    dot(m.x, m.y, m.r * .8, "rgba(255,215,130,.75)");
  });
  snow.forEach(s => {
    s.y += (.25 + s.r * .3) * dt; s.x += Math.sin(t / 1500 + s.p) * .35 * dt;
    if (s.y > H + 5) { s.y = -5; s.x = rand(0, W); }
    dot(s.x, s.y, s.r, `rgba(235,242,255,${.25 + s.r / 5})`);
  });
  if (current === "finale" && t > nextRocket && !calm) {
    nextRocket = t + rand(450, 950);
    rockets.push({ x: rand(W * .1, W * .9), y: H, top: rand(H * .1, H * .45) });
  }
  rockets = rockets.filter(r => {
    r.y -= 9 * dt;
    dot(r.x, r.y, 2, "#ffe7ad");
    if (r.y > r.top) return true;
    burst(r.x, r.y, W < 600 ? 55 : 90, W < 600 ? 3.6 : 5);
    Sound.boom();
    return false;
  });
  g.globalCompositeOperation = "lighter";
  sparks = sparks.filter(p => {
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.vy += .035 * dt; p.vx *= .985; p.vy *= .985; p.life -= .011 * dt;
    if (p.life <= 0) return false;
    dot(p.x, p.y, 2.2 * p.life + .4, `hsla(${p.hue},95%,68%,${p.life})`);
    return true;
  });
  g.globalCompositeOperation = "source-over";
  requestAnimationFrame(frame);
}
addEventListener("resize", resize);
addEventListener("pointermove", e => {
  const s = document.documentElement.style;
  s.setProperty("--px", e.clientX / W - .5);
  s.setProperty("--py", e.clientY / H - .5);
});
resize();
requestAnimationFrame(frame);
