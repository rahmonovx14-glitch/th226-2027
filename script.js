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

/* ===== MAXSUS ISMLAR: quticha ichidan video chiqadi ===== */
const SPECIAL = {
  lola: {
    video: "lola.mp4",
    lines: [
      "<mark>Lola</mark>, ismingizda bahorning o'zi bor: qish o'rtasida ham uni eshitgan odamning ko'ngli isiydi.",
      "Lola qor ostida sabr bilan kutadi, vaqti kelganda esa butun dalani yoritadi. Sizning ham eng chiroyli faslingiz oldinda.",
      "2027-yil sizga nozik quvonchlar, katta g'alabalar va hech qachon so'lmaydigan tabassum olib kelsin."
    ],
    secret: "Har bir lolaning o'z bahori bor. Sizniki boshlanmoqda."
  }
};
SPECIAL["лола"] = SPECIAL.lola;

/* ===== TILAK RASMLARI ===== */
const ART = [
  [/telefon|phone|iphone|samsung|ayfon/, "M32 8h36a6 6 0 016 6v72a6 6 0 01-6 6H32a6 6 0 01-6-6V14a6 6 0 016-6z M42 15h16 M45 83h10"],
  [/noutbuk|laptop|macbook|kompyuter|computer/, "M20 22h60v44H20z M8 74h84l-6 8H14z M44 74h12"],
  [/mashina|\bcar\b|avto|bmw|mers|malibu|gentra|cobalt/, "M10 66V52l12-4 10-18h34l14 18 12 5v13H80 M62 66H40 M22 66H10 M50 31v17 M22 48h58 M31 58a8 8 0 100 16 8 8 0 000-16z M71 58a8 8 0 100 16 8 8 0 000-16z"],
  [/\buy(im|li)?\b|house|home|kvartira|hovli/, "M10 48L50 14l40 34 M20 42v44h60V42 M42 86V62h16v24 M28 54h10v10H28z M62 54h10v10H62z"],
  [/pul|money|boylik|maosh|dollar|biznes|business/, "M8 28h84v44H8z M50 38a12 12 0 100 24 12 12 0 000-24z M18 38v4 M82 58v4"],
  [/sog'l|sog'liq|salomat|health/, "M50 86S12 64 12 37c0-22 29-27 38-8 9-19 38-14 38 8 0 27-38 49-38 49z M22 50h16l6-12 10 24 6-12h18"],
  [/sevgi|muhabbat|love|baxt|happ|oila|family/, "M50 86S12 64 12 37c0-22 29-27 38-8 9-19 38-14 38 8 0 27-38 49-38 49z"],
  [/o'qish|grant|baho|stipend|exam|imtihon|study|diplom|universit|sessiya/, "M6 36l44-18 44 18-44 18z M26 45v22c14 12 34 12 48 0V45 M94 36v30 M90 66h8l-2 12h-4z"],
  [/sayohat|travel|safar|dubay|dubai|parij|paris|umra|haj|turk|korea|koreya|amerika|usa/, "M8 55l24 4 16-16-28-19 8-7 36 11 14-14c6-6 18-6 14 4L78 34l11 36-7 8-19-28-16 16 4 24-8 6-9-22-22-9z"],
  [/soat|watch/, "M50 27a23 23 0 100 46 23 23 0 000-46z M50 38v12l9 7 M36 31l4-23h20l4 23 M36 69l4 23h20l4-23"],
  [/quloqchin|naushnik|airpods|headphone|musiqa|music/, "M16 62V50a34 34 0 0168 0v12 M16 58h14v28H20a4 4 0 01-4-4z M84 58H70v28h10a4 4 0 004-4z"],
  [/mushuk|kuchuk|\bcat\b|\bdog\b|puppy|kitten/, "M24 40L20 12l22 14h16l22-14-4 28c10 24-6 46-26 46S14 64 24 40z M38 50v4 M62 50v4 M45 64l5 4 5-4 M14 62l18 3 M86 62l-18 3"]
];
const STAR = "M50 8l11 27 29 2-22 19 7 29-25-16-25 16 7-29-22-19 29-2z";
function drawWish(text) {
  const key = text.toLowerCase().replace(/[‘’`ʻʼ]/g, "'");
  const d = (ART.find(([re]) => re.test(key)) || [0, STAR])[1];
  $("#art").innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${d.split(" M").map((p, i) =>
    `<path pathLength="1" style="--i:${i}" d="${i ? "M" : ""}${p}"/>`).join("")}</svg>
    <p>${escapeHTML(text)}</p><small>Qorbobo tilagingizni qabul qildi 🎅</small>`;
}
const special = () => SPECIAL[$("#person").textContent.toLowerCase()];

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
    $("#error").textContent = "Please write your name first ✨ Avval ismingizni yozing.";
    const f = $("#form input");
    f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake"); f.focus();
    return;
  }
  $("#error").textContent = "";
  $("#who").blur();
  const key = name.toLowerCase();
  $("#person").textContent = name;
  const vip = SPECIAL[key];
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
    $("#wishError").textContent = "Avval tilagingizni yozing ✨";
    $("#wish").focus();
    return;
  }
  $("#wishError").textContent = "";
  $("#wish").blur();
  go("greet");
});

function stopClip() {
  $("#clip").pause();
  Sound.hold(false);
}
function reveal() {
  $("#box").hidden = true;
  $("#present").hidden = false;
  if (!special()) drawWish($("#wish").value.trim());
}

function resetGift() {
  opened = false;
  $("#box").classList.remove("opened");
  $("#box").hidden = false;
  $("#present").hidden = true;
  $("#art").innerHTML = "";
  stopClip();
  $("#clip").hidden = true;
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
  const vip = special(), clip = $("#clip");
  if (vip) {
    // video bosish paytida yuklanadi va o'ynaydi (iPhone shuni talab qiladi)
    Sound.hold(true);
    clip.onerror = () => { clip.hidden = true; Sound.hold(false); drawWish($("#wish").value.trim()); };
    clip.src = vip.video;
    clip.muted = !Sound.isOn();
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
  let held = false, on = true, started = false, yt = null, ready = false, ctx = null;

  function loadYouTube() {
    window.onYouTubeIframeAPIReady = () => {
      yt = new YT.Player("player", {
        width: 200, height: 200, videoId: SONG_ID,
        playerVars: { start: SONG_START, end: SONG_END || undefined, playsinline: 1, rel: 0 },
        events: {
          onReady: () => { ready = true; if (started && on && !held) play(); },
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
    const visible = on && started && !held;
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
      $("#clip").muted = !on;
      if (ready) on && !held ? play() : yt.pauseVideo();
    },
    hold(value) {
      if (held === value) return;
      held = value;
      showPlayer();
      if (ready && started && on) held ? yt.pauseVideo() : play();
    },
    isOn: () => on,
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
