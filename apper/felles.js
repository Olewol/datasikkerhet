/* Felles hjelpefunksjoner for datasikkerhet-appene */
window.App = (function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let KEY = "ds-app", parts = {};
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };

  function init(key, partNames) {
    KEY = key; parts = partNames;
    const btns = document.querySelectorAll("nav.tabs button");
    const show = (id) => {
      document.querySelectorAll("main section").forEach(s => s.classList.toggle("on", s.id === id));
      btns.forEach(b => b.setAttribute("aria-selected", b.dataset.t === id ? "true" : "false"));
    };
    btns.forEach(b => b.onclick = () => { show(b.dataset.t); try { history.replaceState(null, "", "#" + b.dataset.t); } catch (e) {} });
    const route = () => { const h = location.hash.slice(1); show(document.getElementById(h) && document.getElementById(h).tagName === "SECTION" ? h : btns[0].dataset.t); };
    window.addEventListener("hashchange", route); route();
    updateScore();
  }
  function record(part, got, max) {
    const st = load(); const prev = st[part] || [0, max];
    st[part] = [Math.max(prev[0], got), max]; save(st); updateScore();
  }
  function updateScore() {
    const st = load(); let g = 0, m = 0;
    Object.keys(parts).forEach(k => { if (st[k]) { g += st[k][0]; m += st[k][1]; } });
    const el = document.getElementById("score");
    if (el) el.textContent = m ? `${g} / ${m} poeng` : "Ingen poeng ennå";
  }
  function reset() { save({}); updateScore(); }

  // Sorteringsspill: velg et kort, trykk på riktig kurv
  function sortGame(root, cfg, part) {
    let sel = null, right = 0, done = 0;
    root.innerHTML = `<div class="chips" role="list"></div><div class="bins"></div><div class="feedback" aria-live="polite">Velg et kort, og trykk deretter på kategorien det hører til.</div><div class="btns"><button class="btn ghost" data-reset>Start på nytt</button></div>`;
    const chips = root.querySelector(".chips"), bins = root.querySelector(".bins"), fb = root.querySelector(".feedback");
    const items = cfg.items.map((it, i) => ({ ...it, i })).sort(() => Math.random() - .5);
    chips.innerHTML = items.map(it => `<button class="chip" role="listitem" data-i="${it.i}">${esc(it.t)}</button>`).join("");
    bins.innerHTML = cfg.bins.map(b => `<button class="bin" data-b="${b.id}"><h3>${esc(b.label)}</h3>${b.desc ? `<div class="muted" style="font-size:13px;color:var(--muted)">${esc(b.desc)}</div>` : ""}<div class="items"></div></button>`).join("");
    chips.querySelectorAll(".chip").forEach(c => c.onclick = () => {
      if (c.classList.contains("done")) return;
      chips.querySelectorAll(".chip").forEach(x => x.classList.remove("sel"));
      c.classList.add("sel"); sel = +c.dataset.i;
      fb.textContent = `Valgt: «${cfg.items[sel].t}». Trykk på kategorien.`;
    });
    bins.querySelectorAll(".bin").forEach(b => b.onclick = () => {
      if (sel === null) { fb.textContent = "Velg et kort først."; return; }
      const it = cfg.items[sel], ok = it.b === b.dataset.b;
      const target = ok ? b : bins.querySelector(`[data-b="${it.b}"]`);
      target.querySelector(".items").insertAdjacentHTML("beforeend", `<span class="item ${ok ? "right" : "wrong"}">${esc(it.t)}</span>`);
      chips.querySelector(`[data-i="${sel}"]`).classList.add("done");
      chips.querySelector(`[data-i="${sel}"]`).classList.remove("sel");
      if (ok) right++; done++;
      fb.innerHTML = `${ok ? '<span class="ok">Riktig!</span>' : `<span class="bad">Ikke helt.</span> Riktig kategori er «${esc(cfg.bins.find(x => x.id === it.b).label)}».`} ${esc(it.why || "")}`;
      sel = null;
      if (done === cfg.items.length) { fb.innerHTML += `<br><b>Ferdig: ${right} av ${done} riktige.</b>`; if (part) record(part, right, done); }
    });
    root.querySelector("[data-reset]").onclick = () => sortGame(root, cfg, part);
  }

  // Flervalgsquiz: ett spørsmål om gangen
  function quiz(root, qs, part) {
    let i = 0, right = 0;
    const draw = () => {
      if (i >= qs.length) {
        root.innerHTML = `<div class="card"><h2 style="margin-top:0">Ferdig!</h2><p>Du fikk <b>${right} av ${qs.length}</b> riktige.</p><div class="btns"><button class="btn" data-again>Prøv igjen</button></div></div>`;
        root.querySelector("[data-again]").onclick = () => { i = 0; right = 0; draw(); };
        if (part) record(part, right, qs.length); return;
      }
      const q = qs[i];
      root.innerHTML = `<div class="progress" aria-hidden="true"><i style="width:${100 * i / qs.length}%"></i></div>
        <p class="pill" style="margin-top:12px">Spørsmål ${i + 1} av ${qs.length}</p>
        <div class="card"><div style="font-size:18px;font-weight:600">${q.q}</div>${q.ctx ? `<div style="margin-top:8px;color:var(--muted)">${q.ctx}</div>` : ""}
        <div class="opts">${q.opts.map((o, k) => `<button class="choice" data-k="${k}">${esc(o.t)}</button>`).join("")}</div>
        <div class="fbx" aria-live="polite"></div></div>`;
      root.querySelectorAll(".choice").forEach(b => b.onclick = () => {
        if (root.dataset.locked === "1") return; root.dataset.locked = "1";
        const o = q.opts[+b.dataset.k]; if (o.ok) right++;
        root.querySelectorAll(".choice").forEach((x, k) => { if (q.opts[k].ok) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
        root.querySelector(".fbx").innerHTML = `<div class="feedback">${o.ok ? '<span class="ok">Riktig.</span>' : '<span class="bad">Ikke riktig.</span>'} ${o.fb || q.why || ""}</div><div class="btns"><button class="btn" data-next>${i + 1 < qs.length ? "Neste" : "Se resultat"}</button></div>`;
        root.querySelector("[data-next]").onclick = () => { root.dataset.locked = "0"; i++; draw(); };
      });
    };
    root.dataset.locked = "0"; draw();
  }
  return { init, record, reset, sortGame, quiz, esc };
})();
