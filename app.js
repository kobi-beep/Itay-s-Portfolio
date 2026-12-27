const $ = (s, r = document) => r.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const page = document.body.classList[0];
document.title = page === "home" ? `${SITE.name} | ${SITE.role}` : `${document.title} | ${SITE.name}`;

document.querySelectorAll("[data-t]").forEach(n => n.textContent = SITE[n.dataset.t]);

const header = $("header");
if (header) {
  const link = (href, text, on) => { const a = el("a", { href, textContent: text }); if (on) a.setAttribute("aria-current", "page"); return a; };
  header.append(el("a", { href: "index.html", className: "me", textContent: SITE.name }),
    el("nav", {}, link("video.html", "וידאו", page === "video"), link("stills.html", "סטילס", page === "stills"), link("design.html", "עיצוב גרפי", page === "design")));
}
const footer = $("footer");
footer.append(el("span", { textContent: `© ${new Date().getFullYear()} ${SITE.name}. כל הזכויות על התמונות, הסרטונים והעיצובים שמורות.` }));
const contact = (href, text, icon) => {
  const a = el("a", { href, dir: "ltr" });
  a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>`;
  a.append(el("span", { textContent: text }));
  return a;
};
const contacts = [
  SITE.phone && contact("tel:" + SITE.phone, SITE.phone, '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>'),
  SITE.email && contact("mailto:" + SITE.email, SITE.email, '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/>')
].filter(Boolean);
if (contacts.length) footer.append(el("div", { className: "contact", dir: "ltr" }, ...contacts));

/* viewer shared by both pages */
const viewer = $(".viewer");
let list = [], at = 0, draw;
function openViewer(items, i, drawFn) { list = items; at = i; draw = drawFn; show(); viewer.showModal(); document.documentElement.style.overflow = "hidden"; }
function step(d) { at = (at + d + list.length) % list.length; show(); }
function hush() { $("video", viewer)?.pause(); }
function show() {
  hush();
  const media = el("div", { className: "media" }, draw(list[at]));
  viewer.querySelector(".media") ? viewer.querySelector(".media").replaceWith(media) : viewer.append(
    el("div", { className: "bar" }, el("span"), el("button", { textContent: "סגירה", onclick: () => { hush(); viewer.close(); } })),
    media,
    el("div", { className: "bar" }, el("span", { className: "info" }),
      el("div", {}, el("button", { textContent: "הקודם", onclick: () => step(-1) }), el("button", { textContent: "הבא", onclick: () => step(1) }))));
  $(".bar span", viewer).textContent = `${at + 1} מתוך ${list.length}`;
  $(".info", viewer).replaceChildren(el("b", { textContent: list[at].title || "" }), el("i", { textContent: `© ${SITE.name}` }));
}
if (viewer) {
  viewer.addEventListener("cancel", hush);
  viewer.addEventListener("close", () => { $(".media", viewer)?.replaceChildren(); document.documentElement.style.overflow = ""; });
  viewer.addEventListener("keydown", e => { if (e.target.tagName === "VIDEO") return; if (e.key === "ArrowLeft") step(1); if (e.key === "ArrowRight") step(-1); });
  let x = null, y = 0;
  viewer.addEventListener("touchstart", e => { x = e.touches.length === 1 && e.target.tagName !== "VIDEO" ? e.touches[0].clientX : null; y = e.touches[0].clientY; }, { passive: true });
  viewer.addEventListener("touchend", e => { if (x === null) return; const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 50 && Math.abs(d) > Math.abs(e.changedTouches[0].clientY - y)) step(d > 0 ? 1 : -1); x = null; });
}

if (page === "home") {
  $("#heroImg").src = SITE.hero; $("#heroImg").style.objectPosition = SITE.heroPos || "";
  if (SITE.portrait) { $("#portrait").src = SITE.portrait; $("#portrait").alt = SITE.portraitAlt || SITE.name; } else $("#portrait").remove();
  $("#aboutText").append(...SITE.about.map(t => el("p", { textContent: t })),
    el("dl", { className: "facts" }, ...SITE.facts.map(([k, v]) => el("div", {}, el("dt", { textContent: k }), el("dd", { textContent: v })))));
}

if (page === "stills") {
  const wall = $(".wall"), cats = [...new Set(SITE.stills.map(s => s.cat).filter(Boolean))];
  const photo = s => el("img", { src: s.src, alt: s.alt || "" });
  const render = cat => {
    const items = SITE.stills.filter(s => !cat || s.cat === cat);
    wall.replaceChildren(...items.map((s, i) => {
      const img = el("img", { alt: s.alt || "", loading: i < 4 ? "eager" : "lazy" });
      const b = el("button", { onclick: () => openViewer(items, i, photo) }, img);
      b.setAttribute("aria-label", `הגדלת התמונה: ${s.title || i + 1}`);
      img.onload = () => b.style.setProperty("--r", img.naturalWidth / img.naturalHeight);
      img.src = s.src;
      return b;
    }));
    document.querySelectorAll(".cats button").forEach(b => b.setAttribute("aria-pressed", b.value === cat));
  };
  if (cats.length > 1) $(".cats").append(...["", ...cats].map(c => el("button", { value: c, textContent: c || "הכול", onclick: () => render(c) })));
  render("");
}

/* list of works with details, shared by video and design */
function reel(items, big, small) {
  $(".reel").append(...items.map((v, i) => el("button", { onclick: () => openViewer(items, i, big) },
    el("div", { className: "thumb" }, small(v, i)),
    el("div", { className: "cap" }, el("strong", { textContent: v.title }), ...[v.did, v.tool].filter(Boolean).map(t => el("span", { textContent: t })), ...(v.text ? [el("p", { textContent: v.text })] : [])))));
}

if (page === "video") {
  const thumb = v => v.thumb || (v.youtube ? `https://i.ytimg.com/vi/${v.youtube}/maxresdefault.jpg` : "");
  const soon = () => el("p", { className: "empty", textContent: "הסרטון יעלה בקרוב" });
  const player = v => v.file ? el("video", { src: v.file, controls: true, autoplay: true, playsInline: true, title: v.title }) : el("div", { className: "screen" }, ...(v.youtube
    ? [el("iframe", { src: `https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0`, title: v.title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowFullscreen: true, referrerPolicy: "strict-origin-when-cross-origin" })]
    : [soon()]));
  reel(SITE.videos, player, (v, i) => thumb(v) ? el("img", { src: thumb(v), alt: "", loading: i ? "lazy" : "eager" }) : soon());
}

if (page === "design") {
  const empty = () => el("p", { className: "empty", textContent: "כאן תופיע העבודה" });
  reel(SITE.designs, d => d.more ? el("div", { className: "sheet", tabIndex: 0 }, ...[d.src, ...d.more].map(src => el("img", { src, alt: d.title })))
    : d.src ? el("img", { src: d.src, alt: d.title }) : el("div", { className: "screen" }, empty()),
    d => d.src ? el("img", { src: d.thumb || d.src, alt: "", loading: "lazy" }) : empty());
}
