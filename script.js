/* ===== SOZLAMALAR ===== */
const SONG_ID = "E8gmARGvPlI";   // Wham! – Last Christmas (rasmiy video)
const SONG_START = 17;           // naqarot boshlanadigan soniya
const SONG_END = 0;              // 0 = oxirigacha

const $ = s => document.querySelector(s);

/* ===== TABRIKLAR ===== */
const openings = [
  n => `Dear <mark>${n}</mark>, as 2026 takes its final bow, pause for a second and be proud of how far you have come.`,
  n => `<mark>${n}</mark>, you made it! 365 days, countless alarms, a few “I'll start on Monday” promises, and here you are.`,
  n => `Hey <mark>${n}</mark>, somewhere between the lectures and the deadlines, you quietly became stronger.`,
  n => `<mark>${n}</mark>, if 2026 were a movie, some of the best scenes would have you in them.`,
  n => `To <mark>${n}</mark>: this year tested your patience, your sleep schedule and your phone battery. You survived all three.`,
  n => `<mark>${n}</mark>, not every day of 2026 was easy, and that is exactly why you deserve this moment.`,
  n => `Good news, <mark>${n}</mark>: the sequel to your story starts in a few days, and the main character is in great form.`,
  n => `<mark>${n}</mark>, before the clock strikes twelve, TH-226 wants you to know that you are a part of what made this year warm.`
];
const middles = [
  "Every laugh, every challenge and every little victory became part of your story.",
  "The things that once felt impossible are now just stories you tell with a smile.",
  "Even the exams that looked like final bosses could not stop you.",
  "Some plans worked, some turned into memes, and all of them taught you something.",
  "Your kindness was noticed, even on the days when nobody said it out loud.",
  "You showed up, even on mornings when your bed made a very convincing argument.",
  "Keep the good memories close and leave the heavy ones in December."
];
const wishes = [
  "May 2027 bring you new adventures, genuine happiness and success bigger than your plans.",
  "May 2027 give you brave ideas, loyal friends and grades that surprise even you.",
  "In 2027, may your phone stay charged, your heart stay light and your goals come closer every week.",
  "May the new year open doors you have not even knocked on yet. Walk in with confidence.",
  "May 2027 be full of health for your family, peace in your mind and reasons to laugh until it hurts.",
  "Dream loudly in 2027, work quietly, and let your results make the noise.",
  "May your 2027 have less stress, more sleep and at least one story that sounds too good to be true."
];
const secrets = [
  "Your best chapter is still waiting to be written.",
  "May your dreams become plans and your plans become achievements.",
  "Keep shining. The world needs your energy.",
  "Something you are hoping for is closer than you think.",
  "The courage you are waiting for is already yours.",
  "In 2027, say yes to the thing that scares you a little.",
  "Someone is grateful you exist. Probably more than one someone.",
  "Small steps still count. Take the next one.",
  "Your future self is already proud of you.",
  "Luck is coming. Please keep your notifications on."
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

/* ===== SAHNALAR ===== */
let current = "intro", secretText = "", opened = false;
function go(id) {
  if (id === current) return;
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
    $("#error").textContent = "Please write your name first ✨ Avval ismingizni yozing.";
    const f = $("#form input");
    f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake"); f.focus();
    return;
  }
  $("#error").textContent = "";
  $("#who").blur();
  const key = name.toLowerCase();
  $("#person").textContent = name;
  const lines = [pick(openings, key + "a")(escapeHTML(name)), pick(middles, key + "b"), pick(wishes, key + "c")];
  $("#message").innerHTML = lines.map((l, i) => `<p class="r" style="--d:${1.9 + i}s">${l}</p>`).join("");
  secretText = pick(secrets, key + "d");
  resetGift();
  go("greet");
});

function resetGift() {
  opened = false;
  $("#box").classList.remove("opened");
  $("#secret").textContent = "";
  $("#secret").classList.remove("show");
  $("#giftTitle").textContent = "One last surprise...";
  $("#open").hidden = false;
  $("#toFinale").hidden = true;
}
$("#open").addEventListener("click", () => {
  if (opened) return;
  opened = true;
  $("#open").hidden = true;
  $("#box").classList.add("opened");
  $("#giftTitle").textContent = `For you, ${$("#person").textContent}`;
  const r = $("#box").getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 110, 5);
  Sound.chime();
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
    $("#music").hidden = !on;
    document.body.classList.toggle("music", on);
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
