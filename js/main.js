// Small helpers for the home page widgets. Every function checks that its element exists first,
// so the same file can be loaded on all six pages without errors.

// 1. Clock: shows Philippine time (Asia/Manila) and turns the three SVG hands.
let clockInterval = null;
function initClock() {
  if (clockInterval) { clearInterval(clockInterval); clockInterval = null; }
  const timeText = document.getElementById("clock-time");
  function turn(id, degrees) {
    const el = document.getElementById(id);
    if (el) { el.setAttribute("transform", "rotate(" + degrees + " 100 100)"); }
  }
  function updateClock() {
    const el = document.getElementById("clock-time");
    if (!el) { return; }
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Manila" }));
    const h = now.getHours() % 12, m = now.getMinutes(), s = now.getSeconds();
    turn("hand-hour", (h + m / 60) * 30);   // 360 degrees / 12 hours = 30 per hour
    turn("hand-min", m * 6);                // 360 degrees / 60 minutes = 6 per minute
    turn("hand-sec", s * 6);
    el.textContent = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }
  if (timeText) { updateClock(); clockInterval = setInterval(updateClock, 1000); }
}

// 2. "Gimme a New Gif" button: swaps the left GIF each click.
// EDIT THIS LIST: put your own GIF files in assets/images/ and add their paths here.
const gifs = ["assets/images/engineer-tf2.gif","assets/images/left-gif.gif", "assets/images/tf22.gif", "assets/images/demoman-tf2.gif", 
  "assets/images/heavy-time-to-dance-conga-tf2.gif", "assets/images/sandvich-sandwich.gif", "assets/images/scout-tf2-scout.gif", "assets/images/team-fortress-2-dance.gif",
"assets/images/tf2-bread.gif", "assets/images/tf2-sniper-tf2.gif", "assets/images/tf2-soldier.gif","assets/images/tf2-spy.gif" ];
let gifIndex = 0;
function initGifButton() {
  const gifButton = document.getElementById("gif-btn");
  const gifImage = document.getElementById("left-gif");
  if (gifButton && gifImage && !gifButton.dataset.bound) {
    gifButton.dataset.bound = "1";
    gifButton.addEventListener("click", function () {
      gifIndex = (gifIndex + 1) % gifs.length; // next GIF, back to the first after the last
      gifImage.src = gifs[gifIndex];
    });
  }
}

// 3. "Good joke button": shows the next joke in the footer each click.
// EDIT THIS LIST: replace with your own jokes.
const jokes = [
  "Why do programmers prefer dark mode? Because light attracts bugs.",
  "There are 10 kinds of people: those who understand binary and those who don't.",
  "A SQL query walks into a bar, sees two tables and asks: can I join you?"
];
let jokeIndex = 0;
function initJokeButton() {
  const jokeButton = document.getElementById("joke-btn");
  const jokeText = document.getElementById("joke");
  if (jokeButton && jokeText && !jokeButton.dataset.bound) {
    jokeButton.dataset.bound = "1";
    jokeButton.addEventListener("click", function () {
      jokeText.textContent = jokes[jokeIndex];
      jokeIndex = (jokeIndex + 1) % jokes.length;
    });
  }
}

// 4. Dark mode. The site ALWAYS opens in light mode. Pressing "Dark mode" fades to dark for 0.5 seconds.
// Dark mode is carried to the other pages by adding ?theme=dark to the page links, so it works
// on GitHub Pages and also when you open the files straight from your computer.
// The colours for both modes are the variables at the top of css/style.css.
const root = document.documentElement;
function saveSetting(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* storage blocked: ignore */ } }
const themeButton = document.getElementById("theme-btn");
function isDark() { return root.getAttribute("data-theme") === "dark"; }
function syncThemeLinks() {                       // add or remove ?theme=dark on links to our own pages
  document.querySelectorAll("a[href]").forEach(function (link) {
    const href = link.getAttribute("href");
    if (!/^[\w-]+\.html(\?[^#]*)?(#.*)?$/.test(href)) { return; }
    const parts = href.split("#");
    const page = parts[0].split("?")[0];
    link.setAttribute("href", page + (isDark() ? "?theme=dark" : "") + (parts[1] ? "#" + parts[1] : ""));
  });
  try {                                           // keep the address bar in step so a refresh stays in the same mode
    history.replaceState(null, "", location.pathname + (isDark() ? "?theme=dark" : "") + location.hash);
  } catch (e) { /* some browsers block this for local files: ignore */ }
}
syncThemeLinks();
if (themeButton) {
  themeButton.setAttribute("aria-pressed", String(isDark()));
  themeButton.addEventListener("click", function () {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {                               // people who asked for less motion get an instant switch
      root.classList.add("theme-fading");
      setTimeout(function () { root.classList.remove("theme-fading"); }, 600);
    }
    if (isDark()) { root.removeAttribute("data-theme"); } else { root.setAttribute("data-theme", "dark"); }
    themeButton.setAttribute("aria-pressed", String(isDark()));
    syncThemeLinks();
  });
}

// 5. "GABY" on the home page: click to fade the photo background in or out.
// It is NOT remembered: every time the site opens or reloads, the background is off.
// The photo is assets/images/gaby-background.jpg (rule is at the bottom of css/style.css).
function initGabyButton() {
  const gabyButton = document.getElementById("gaby-btn");
  if (gabyButton && !gabyButton.dataset.bound) {
    gabyButton.dataset.bound = "1";
    gabyButton.setAttribute("aria-pressed", String(root.classList.contains("gaby-bg")));
    gabyButton.addEventListener("click", function () {
      const on = root.classList.toggle("gaby-bg");
      gabyButton.setAttribute("aria-pressed", String(on));
    });
  }
}

// 6. Background audio. Put your mp3 at the path below and it works. Until the file exists, the Sound button stays hidden.
// Browsers do not allow sound before the visitor interacts, so if autoplay is blocked it starts on the first click, tap or key press.
// The button is the stop/start control. The choice and the playing position are remembered between pages,
// and section changes load smoothly in-place so the music never stops or stutters.
const AUDIO_FILE = "assets/audio/polyphia-neardeath.mp3";
const soundButton = document.getElementById("sound-btn");

if (soundButton) {
  const audio = new Audio(AUDIO_FILE);
  audio.loop = true;
  audio.volume = 0.5;
  audio.preload = "auto";

  let wanted = true;

  try {
    wanted = localStorage.getItem("sound") !== "off";
  } catch (e) {}

  function update() {
    const playing = !audio.paused;
    soundButton.textContent = "Sound: " + (playing ? "on" : "off");
    soundButton.setAttribute("aria-pressed", String(playing));
  }

  function saveSetting(value) {
    try {
      localStorage.setItem("sound", value);
    } catch (e) {}
  }

  function playMusic() {
    if (!wanted || !audio.paused) return;

    audio.play()
      .then(update)
      .catch(update);
  }

  // ANY interaction with the website starts music
  function handleInteraction() {
    playMusic();
  }

  [
    "click",
    "pointerdown",
    "keydown",
    "touchstart",
    "scroll"
  ].forEach(function (event) {
    document.addEventListener(event, handleInteraction, {
      passive: true
    });
  });

  // Sound toggle button
  soundButton.addEventListener("click", function (event) {
    event.stopPropagation();

    if (audio.paused) {
      wanted = true;
      saveSetting("on");
      playMusic();
    } else {
      wanted = false;
      saveSetting("off");
      audio.pause();
      update();
    }
  });

  audio.addEventListener("play", update);
  audio.addEventListener("pause", update);

  audio.addEventListener("canplay", function () {
    soundButton.hidden = false;
    playMusic();
    update();
  }, { once: true });

  soundButton.hidden = false;
  update();
}

// 7. Full-screen image viewer. Every artifact image and flowchart gets a "Full screen" button, and clicking the image does the same.
// Esc, the Close button, or a click outside the image closes it. "Actual size" shows the image at 100% so you can scroll and read small text.
let lbBox, lbBigImage, lbCaption, lbOpener;
function buildLightbox() {
  if (lbBox) { return; }
  lbBox = document.createElement("dialog");
  lbBox.className = "lightbox";
  lbBox.setAttribute("aria-label", "Full-size image");
  lbBox.innerHTML = '<div class="lb-bar"><button type="button" class="btn lb-close">Close (Esc)</button></div>' +
    '<div class="lb-scroll"><img class="lb-img" alt=""></div><p class="lb-cap"></p>';
  document.body.appendChild(lbBox);
  lbBigImage = lbBox.querySelector(".lb-img");
  lbCaption = lbBox.querySelector(".lb-cap");
  lbBox.querySelector(".lb-close").addEventListener("click", function () { lbBox.close(); });
  lbBox.addEventListener("click", function (event) {          // click on the dark area closes it
    if (event.target === lbBox || event.target.classList.contains("lb-scroll")) { lbBox.close(); }
  });
  lbBox.addEventListener("close", function () { if (lbOpener) { lbOpener.focus(); } });
}
function openViewer(image, trigger) {
  buildLightbox();
  lbOpener = trigger;
  lbBigImage.src = image.currentSrc || image.src;
  lbBigImage.alt = image.alt;
  const figure = image.closest("figure");
  const note = figure ? figure.querySelector("figcaption") : null;
  lbCaption.textContent = note ? note.textContent.replace(/Open the full-size image\.?/, "").trim() : "";
  lbBox.classList.remove("actual");
  lbBox.showModal();
}
function initZoomables() {
  const zoomables = document.querySelectorAll(".card figure img, .hero-card img");
  if (!zoomables.length || typeof HTMLDialogElement !== "function") { return; }
  zoomables.forEach(function (image) {
    if (image.dataset.zoomBound) { return; }
    image.dataset.zoomBound = "1";
    image.classList.add("zoomable");
    if (!image.closest(".hero-card")) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn zoom-btn";
      button.textContent = "Full screen";
      button.setAttribute("aria-label", "View full screen: " + (image.getAttribute("alt") || "image").slice(0, 70));
      (image.closest(".flow-box") || image).insertAdjacentElement("afterend", button);
      button.addEventListener("click", function () { openViewer(image, button); });
    }
    image.addEventListener("click", function () { openViewer(image, image); });
  });
}

function initPageWidgets() {
  initClock();
  initGifButton();
  initJokeButton();
  initGabyButton();
  initZoomables();
  syncThemeLinks();
}
initPageWidgets();

// 8. Seamless section/page navigation so background audio plays continuously without stopping or restarting.
(function initSeamlessNav() {
  if (location.protocol === "file:" || !window.fetch || !window.DOMParser) { return; }

  function updateActiveNav(targetPath) {
    const file = targetPath.split("/").pop() || "index.html";
    document.querySelectorAll("nav a[href]").forEach(function (a) {
      const aFile = a.getAttribute("href").split("?")[0].split("#")[0].split("/").pop() || "index.html";
      if (aFile === file) {
        a.classList.add("active");
        a.setAttribute("aria-current", "page");
      } else {
        a.classList.remove("active");
        a.removeAttribute("aria-current");
      }
    });
  }

  async function navigateTo(url, push) {
    const parsed = new URL(url, location.href);
    const currentFile = location.pathname.split("/").pop() || "index.html";
    const targetFile = parsed.pathname.split("/").pop() || "index.html";

    // Same page hash jump
    if (currentFile === targetFile && parsed.hash) {
      if (push) { history.pushState(null, "", parsed.pathname + (isDark() ? "?theme=dark" : "") + parsed.hash); }
      const targetEl = document.getElementById(parsed.hash.slice(1));
      if (targetEl) { targetEl.scrollIntoView(); }
      return;
    }

    try {
      const res = await fetch(parsed.pathname);
      if (!res.ok) { location.href = url; return; }
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");

      // Update title and body class
      document.title = doc.title;
      document.body.className = doc.body.className;

      // Update header ticker if different
      const curTicker = document.querySelector("header .ticker");
      const newTicker = doc.querySelector("header .ticker");
      if (curTicker && newTicker) { curTicker.innerHTML = newTicker.innerHTML; }

      // Remove page-specific elements between header and .layout (like .intro or .mail-ticker)
      const header = document.querySelector("header");
      const curLayout = document.querySelector(".layout");
      const newLayout = doc.querySelector(".layout");
      if (!header || !curLayout || !newLayout) { location.href = url; return; }

      let node = header.nextSibling;
      while (node && node !== curLayout) {
        const next = node.nextSibling;
        node.parentNode.removeChild(node);
        node = next;
      }

      const newHeader = doc.querySelector("header");
      if (newHeader) {
        let newNode = newHeader.nextSibling;
        while (newNode && newNode !== newLayout) {
          header.parentNode.insertBefore(document.importNode(newNode, true), curLayout);
          newNode = newNode.nextSibling;
        }
      }

      // Replace .layout cleanly
      curLayout.parentNode.replaceChild(document.importNode(newLayout, true), curLayout);

      updateActiveNav(parsed.pathname);

      if (push) {
        history.pushState(null, "", parsed.pathname + (isDark() ? "?theme=dark" : "") + parsed.hash);
      }

      initPageWidgets();

      if (parsed.hash) {
        const targetEl = document.getElementById(parsed.hash.slice(1));
        if (targetEl) { targetEl.scrollIntoView(); }
        else { window.scrollTo(0, 0); }
      } else {
        window.scrollTo(0, 0);
      }
    } catch (e) {
      location.href = url;
    }
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) { return; }
    const link = event.target.closest("a[href]");
    if (!link || link.target === "_blank" || link.hasAttribute("download")) { return; }
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) { return; }
    const parsed = new URL(link.href, location.href);
    if (parsed.origin !== location.origin) { return; }
    if (!/\.html$/.test(parsed.pathname) && parsed.pathname !== "/") { return; }

    event.preventDefault();
    navigateTo(parsed.href, true);
  });

  window.addEventListener("popstate", function () {
    navigateTo(location.href, false);
  });
})();
