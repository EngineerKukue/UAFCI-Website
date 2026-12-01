/* UAFCI website behaviour. Content lives in data.js. */
(function () {
  "use strict";

  const ICONS = {
    person: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.4 0-8 2.2-8 5v3h16v-3c0-2.8-3.6-5-8-5z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.4l4 2.3-1 1.7-5-2.9V7h2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
    cross: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M40 0h20v35h35v20H60v45H40V55H5V35h35z"/></svg>'
  };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  /* ---------- mobile menu ---------- */
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open);
    });
  }

  /* ---------- assembly cards + modal ---------- */
  const grid = document.getElementById("assembly-grid");
  const modal = document.getElementById("modal");
  let lastFocus = null;

  function cardHTML(a) {
    return `
      <button class="card" type="button" data-slug="${slug(a.name)}" aria-haspopup="dialog">
        <span class="mark">${ICONS.cross}</span>
        <p class="area">${esc(a.area)}</p>
        <h3>${esc(a.name)}</h3>
        <ul>
          <li>${ICONS.person}<span>${esc(a.pastor)}</span></li>
          <li>${ICONS.clock}<span>${esc(a.sunday)}</span></li>
          <li>${ICONS.pin}<span>${esc(a.address)}</span></li>
        </ul>
        <span class="more">View details and map</span>
      </button>`;
  }

  function renderCards(list) {
    if (!grid) return;
    grid.innerHTML = list.length
      ? list.map(cardHTML).join("")
      : '<p class="empty">No assembly matches that search. Try the town or the pastor’s name, or clear the search box.</p>';
  }

  function openModal(a, trigger) {
    if (!modal) return;
    lastFocus = trigger || document.activeElement;
    const q = encodeURIComponent(a.map);
    modal.querySelector(".sheet").innerHTML = `
      <button class="close" type="button" aria-label="Close details">&times;</button>
      <div class="info">
        <p class="area">${esc(a.area)}</p>
        <h2 id="modal-title">${esc(a.name)} assembly</h2>
        <dl>
          <div><dt>Pastor</dt><dd>${esc(a.pastor)}</dd></div>
          <div><dt>Address</dt><dd>${esc(a.address)}</dd></div>
          <div><dt>Sunday service</dt><dd>${esc(a.sunday)}</dd></div>
          <div><dt>Midweek service</dt><dd>${esc(a.midweek)}</dd></div>
          <div><dt>Contact</dt><dd>${esc(a.phone)}</dd></div>
        </dl>
        <div class="go">
          <a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${q}">Get directions</a>
          <a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">Open in Google Maps</a>
        </div>
      </div>
      <div class="map">
        <iframe title="Map showing ${esc(a.name)} assembly" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=${q}&output=embed"></iframe>
      </div>`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    modal.querySelector(".close").focus();
    history.replaceState(null, "", "#" + slug(a.name));
  }

  function closeModal() {
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    modal.querySelector(".sheet").innerHTML = "";
    document.body.classList.remove("locked");
    history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (grid) {
    const limit = parseInt(grid.dataset.limit || "0", 10);
    const base = limit ? ASSEMBLIES.slice(0, limit) : ASSEMBLIES;
    renderCards(base);

    grid.addEventListener("click", e => {
      const card = e.target.closest(".card");
      if (!card) return;
      const a = ASSEMBLIES.find(x => slug(x.name) === card.dataset.slug);
      if (a) openModal(a, card);
    });

    const search = document.getElementById("assembly-search");
    const count = document.getElementById("assembly-count");
    if (search) {
      const update = () => {
        const t = search.value.trim().toLowerCase();
        const list = ASSEMBLIES.filter(a => (a.name + " " + a.area + " " + a.pastor + " " + a.address).toLowerCase().includes(t));
        renderCards(list);
        if (count) count.textContent = list.length + " of " + ASSEMBLIES.length + " assemblies shown";
      };
      search.addEventListener("input", update);
      update();
    }

    /* open straight from a link such as assemblies.html#norton */
    const hash = location.hash.replace("#", "");
    if (hash) {
      const a = ASSEMBLIES.find(x => slug(x.name) === hash);
      if (a) openModal(a);
    }
  }

  if (modal) {
    modal.addEventListener("click", e => {
      if (e.target === modal || e.target.closest(".close")) closeModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeModal();
      if (e.key === "Tab" && modal.classList.contains("open")) {
        const f = modal.querySelectorAll("a[href],button,iframe");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- leadership (about page) ---------- */
  const person = (p, extra) => `
    <div class="person"><span class="av">${ICONS.person}</span>
      <span><b>${esc(p.name)}</b><small>${esc(extra || p.note || "")}</small></span></div>`;
  const single = (p) => person({ name: p.name, note: p.title + (p.note ? ", " + p.note.toLowerCase() : "") });

  const top = document.getElementById("lead-top");
  if (top) {
    const L = LEADERSHIP;
    top.innerHTML = `
      <div class="tier top"><h3>Overseer</h3><div class="people">${person({ name: L.overseer.name, note: L.overseer.note })}</div></div>
      <div class="stem"></div>
      <div class="tier second"><h3>National leadership</h3><div class="people">
        ${person({ name: L.generalSecretary.name, note: L.generalSecretary.title + ". " + L.generalSecretary.note })}
        ${person({ name: L.nationalTreasurer.name, note: L.nationalTreasurer.title + ". " + L.nationalTreasurer.note })}
      </div></div>
      <div class="stem"></div>
      <div class="tier"><h3>Pastors</h3><div class="people">${L.pastors.map(p => person(p)).join("")}</div></div>
      <div class="tier"><h3>Evangelists</h3><div class="people">${L.evangelists.map(p => person(p)).join("")}</div></div>
      <div class="tier"><h3>Elders</h3><div class="people">${L.elders.map(p => person(p)).join("")}</div></div>
      <div class="tier"><h3>Deacons</h3><div class="people">${L.deacons.map(p => person(p)).join("")}</div></div>`;
  }

  /* ---------- contact form ---------- */
  const select = document.getElementById("f-assembly");
  if (select) {
    select.innerHTML = '<option value="">No particular assembly</option>' +
      ASSEMBLIES.map(a => `<option>${esc(a.name)}</option>`).join("");
  }
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(form);
      const body = `Name: ${d.get("name")}\nPhone or email: ${d.get("reach")}\nAssembly: ${d.get("assembly") || "Not specified"}\n\n${d.get("message")}`;
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(form.dataset.subject || "Message from the UAFCI website")}&body=${encodeURIComponent(body)}`;
      const note = document.getElementById("form-note");
      if (note) note.textContent = "Your email app should now open with your message ready to send. If it did not, write to " + SITE.email + " directly.";
    });
  }

  /* ---------- home page sliding background ---------- */
  const track = document.querySelector(".slide-track");
  if (track) {
    const n = track.children.length;
    const dots = document.querySelector(".dots");
    let i = 0, timer;
    for (let k = 0; k < n; k++) {
      const b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-label", "Show slide " + (k + 1));
      b.addEventListener("click", () => { go(k); restart(); });
      dots.appendChild(b);
    }
    function go(k) {
      i = (k + n) % n;
      track.style.transform = "translateX(-" + (i * 100) + "%)";
      [...dots.children].forEach((d, x) => d.setAttribute("aria-current", x === i));
    }
    function restart() { clearInterval(timer); timer = setInterval(() => go(i + 1), 5000); }
    go(0); restart();
  }

  /* ---------- dark / light mode ---------- */
  const themeBtn = document.querySelector(".theme-btn");
  if (themeBtn) {
    const root = document.documentElement;
    const sync = () => {
      const dark = root.dataset.theme === "dark";
      themeBtn.setAttribute("aria-pressed", dark);
      themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      themeBtn.title = dark ? "Light mode" : "Dark mode";
    };
    sync();
    themeBtn.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("uafci-theme", root.dataset.theme); } catch (e) {}
      sync();
    });
  }

  /* ---------- dropdown menus ---------- */
  const mobile = () => window.matchMedia("(max-width:1100px)").matches;
  document.querySelectorAll(".nav .has-sub > a").forEach(a => {
    a.addEventListener("click", e => {
      if (!mobile()) return;
      const li = a.parentElement;
      if (!li.classList.contains("open")) { e.preventDefault(); li.classList.add("open"); }
    });
  });

  /* ---------- provinces (menu + about page) ---------- */
  const provMenu = document.getElementById("prov-menu");
  if (provMenu) {
    provMenu.innerHTML = PROVINCES.map(p => `<li><a href="provinces.html?p=${slug(p.name)}">${esc(p.name)}</a></li>`).join("");
  }
  const provList = document.getElementById("province-list");
  if (provList) {
    const want = new URLSearchParams(location.search).get("p");
    const shown = want ? PROVINCES.filter(p => slug(p.name) === want) : PROVINCES;
    const list = shown.length ? shown : PROVINCES;
    provList.innerHTML = list.map(p => `
      <article class="tile"><h3>${esc(p.name)}</h3>
        <ul class="plain">${p.assemblies.map(n => `<li><a href="assemblies.html#${slug(n)}">${esc(n)}</a></li>`).join("")}</ul>
      </article>`).join("");
    const all = document.getElementById("prov-all");
    if (all && want && shown.length) all.hidden = false;
  }

  /* ---------- latest sermon (home page) ---------- */
  const sbox = document.getElementById("sermon-box");
  if (sbox) {
    const media = SERMON.youtubeId
      ? `<div class="video"><iframe title="${esc(SERMON.title)}" loading="lazy" allowfullscreen
           src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(SERMON.youtubeId)}"></iframe></div>`
      : `<a class="video poster" href="${esc(SITE.social.youtube)}" target="_blank" rel="noopener" aria-label="Watch the latest sermon on YouTube">
           <span class="play" aria-hidden="true"></span></a>`;
    sbox.innerHTML = media + `
      <div class="sermon-text">
        <h3>${esc(SERMON.title)}</h3>
        <dl>
          <div><dt>Preacher</dt><dd>${esc(SERMON.preacher)}</dd></div>
          <div><dt>Scripture</dt><dd>${esc(SERMON.scripture)}</dd></div>
          <div><dt>Date</dt><dd>${esc(SERMON.date)}</dd></div>
        </dl>
        <p>${esc(SERMON.summary)}</p>
        <a class="btn" href="${esc(SERMON.youtubeId ? "https://www.youtube.com/watch?v=" + SERMON.youtubeId : SITE.social.youtube)}" target="_blank" rel="noopener">Watch the sermon</a>
      </div>`;
  }

  /* ---------- fill site-wide details ---------- */
  document.querySelectorAll("[data-site]").forEach(el => {
    const v = SITE[el.dataset.site];
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-mailto]").forEach(el => { el.href = "mailto:" + SITE.email; el.textContent = SITE.email; });
  document.querySelectorAll("[data-tel]").forEach(el => { el.href = "tel:" + SITE.phone.replace(/\s+/g, ""); el.textContent = SITE.phone; });
  document.querySelectorAll("[data-wa]").forEach(el => { el.href = "https://wa.me/" + SITE.whatsapp; });
  document.querySelectorAll("[data-social]").forEach(el => { el.href = SITE.social[el.dataset.social] || "#"; });
  document.querySelectorAll("[data-sunday]").forEach(el => { el.textContent = DEFAULT_TIMES.sunday; });
  document.querySelectorAll("[data-midweek]").forEach(el => { el.textContent = DEFAULT_TIMES.midweek; });
  document.querySelectorAll("[data-count]").forEach(el => { el.textContent = ASSEMBLIES.length; });
})();
