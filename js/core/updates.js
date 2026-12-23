/* The "A new version of the app is ready" bar. */
"use strict";

/* ---------- updates ----------
   APP_VERSION is in index.html. Change it (any new text) whenever index.html, style.css or anything in js/ is uploaded,
   so phones can tell a new copy is out.
   On launch the app quietly reads the site's index.html, and if its version differs it shows an Update bar.
   Notes, book and settings files are already read fresh each time, so they don't need this. */
/* after an update the address has ?v=time in it. Taken out here, so opening this tab again later is an ordinary, quick open */
if (/[?&]v=/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash);
async function latestVersion() {
  try {
    const r = await fetch("./index.html?check=" + Date.now(), { cache: "no-store" });
    if (!r.ok) return null;
    const m = (await r.text()).match(/const APP_VERSION\s*=\s*"([^"]+)"/);
    return m ? m[1] : null;
  } catch (e) {
    return null;
  }
}
async function applyUpdate() {
  try {
    await fetch("./", { cache: "reload" });
    await fetch("./index.html", { cache: "reload" });
  } catch (e) {}
  location.replace(location.pathname.replace(/[^/]*$/, "") + "?v=" + Date.now() + location.hash);
}
function updateBar(v) {
  if (document.getElementById("updbar")) return;
  const b = document.createElement("div");
  b.id = "updbar";
  b.className = "updbar";
  b.setAttribute("role", "status");
  b.innerHTML = `<span>A new version of the app is ready.</span><button type="button" class="btn">Update</button><button type="button" class="x" aria-label="Not now">×</button>`;
  document.body.appendChild(b);
  b.querySelector(".btn").onclick = () => {
    b.querySelector("span").textContent = "Updating…";
    applyUpdate();
  };
  b.querySelector(".x").onclick = () => b.remove();
}
setTimeout(
  () =>
    latestVersion().then((v) => {
      if (v && v !== APP_VERSION) updateBar(v);
    }),
  2500,
);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible")
    latestVersion().then((v) => {
      if (v && v !== APP_VERSION) updateBar(v);
    });
});
