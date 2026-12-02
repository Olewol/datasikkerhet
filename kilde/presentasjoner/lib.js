// Felles byggeklosser for datasikkerhet-presentasjonene
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const { applyTheme } = require("/root/.claude/skills/synced/d87f0703-38f9-40d7-aa6d-a7af43088600_801c3011-1f79-44b8-8e98-654ff4bb1f97/pptx/scripts/apply_theme.js");

const W = 10, H = 5.625;

async function iconPng(Icon, hex, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Icon, { color: "#" + hex, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

class Deck {
  constructor(THEME, meta) {
    this.T = THEME;
    const p = new pptxgen();
    p.layout = "LAYOUT_16x9";
    p.author = meta.author || "Ole";
    p.title = meta.title;
    p.subject = meta.subject || "Datasikkerhet – IT og medieproduksjon";
    p.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
    this.p = p;
    this.C = p.SchemeColor;
    this.n = 0;
    this.section = null;
    const C = this.C;

    p.defineSlideMaster({
      title: "Tittel",
      background: { color: C.text2 },
      objects: [
        { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.55, w: 8.4, h: 1.5, fontSize: 44, bold: true, color: C.background1, valign: "bottom", align: "left", margin: 0 }, text: "" } },
        { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.2, w: 8.0, h: 0.9, fontSize: 18, color: C.background2, valign: "top", align: "left", margin: 0 }, text: "" } },
      ],
    });
    p.defineSlideMaster({
      title: "Seksjon",
      background: { color: C.text2 },
      objects: [
        { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 2.2, w: 8.6, h: 1.1, fontSize: 38, bold: true, color: C.background1, valign: "top", align: "left", margin: 0 }, text: "" } },
        { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.35, w: 8.0, h: 0.8, fontSize: 16, color: C.background2, valign: "top", align: "left", margin: 0 }, text: "" } },
      ],
    });
    p.defineSlideMaster({
      title: "Innhold",
      background: { color: C.background1 },
      margin: [0.5, 0.5, 0.5, 0.5],
      slideNumber: { x: 9.2, y: 5.2, w: 0.5, h: 0.3, fontSize: 9, color: C.accent1, align: "right" },
      objects: [
        { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9.0, h: 0.75, fontSize: 28, bold: true, color: C.text2, valign: "middle", align: "left", margin: 0 }, text: "" } },
      ],
    });
  }

  addSection(title) { this.section = title; this.p.addSection({ title }); }

  slide(master) {
    this.n++;
    return this.p.addSlide({ masterName: master, sectionTitle: this.section });
  }

  // ---------- slide types ----------
  titleSlide(title, sub, icon, notes) {
    const s = this.slide("Tittel");
    s.addText(title, { placeholder: "title" });
    s.addText(sub, { placeholder: "body" });
    if (icon) s.addImage({ data: icon, x: 0.6, y: 0.6, w: 0.75, h: 0.75, objectName: "Tittelikon" });
    s.addText(this.T.kicker || "", { x: 1.5, y: 0.7, w: 6, h: 0.5, fontSize: 13, color: this.C.accent3, bold: true, isTextBox: true, margin: 0, charSpacing: 2, valign: "middle", objectName: "Kicker" });
    s.addNotes(notes);
    return s;
  }

  sectionSlide(num, title, sub, notes) {
    const s = this.slide("Seksjon");
    s.addText(String(num).padStart(2, "0"), { x: 0.6, y: 0.9, w: 3, h: 1.2, fontSize: 72, bold: true, color: this.C.accent3, isTextBox: true, margin: 0, fontFace: this.T.headFontFace, objectName: "Seksjonsnummer" });
    s.addText(title, { placeholder: "title" });
    if (sub) s.addText(sub, { placeholder: "body" });
    s.addNotes(notes);
    return s;
  }

  content(title, notes) {
    const s = this.slide("Innhold");
    s.addText(title, { placeholder: "title" });
    s.addNotes(notes);
    return s;
  }

  source(s, text, url) {
    const run = url ? [{ text, options: { hyperlink: { url, tooltip: url } } }] : text;
    s.addText(run, { x: 0.5, y: 5.2, w: 8.5, h: 0.3, fontSize: 9, color: this.C.accent1, isTextBox: true, margin: 0, valign: "middle", objectName: "Kilde" });
  }

  // card with optional icon (circle) + title + body
  card(s, x, y, w, h, o) {
    const C = this.C;
    s.addShape(this.p.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.08, fill: { color: o.fill || C.background2 }, line: { color: o.fill || C.background2, width: 0 }, objectName: "Kort " + (o.title || "") });
    let tx = x + 0.18, tw = w - 0.36, ty = y + 0.15;
    if (o.icon) {
      const d = o.iconSize || 0.5;
      s.addShape(this.p.ShapeType.ellipse, { x: x + 0.18, y: y + 0.18, w: d, h: d, fill: { color: o.iconBg || C.accent1 }, line: { color: o.iconBg || C.accent1, width: 0 }, objectName: "Ikonsirkel" });
      s.addImage({ data: o.icon, x: x + 0.18 + d * 0.2, y: y + 0.18 + d * 0.2, w: d * 0.6, h: d * 0.6, objectName: "Ikon" });
      if (o.iconLeft) { tx = x + 0.18 + d + 0.15; tw = w - (tx - x) - 0.18; }
      else ty = y + 0.18 + d + 0.1;
    }
    const tc = o.textColor || C.text1;
    const runs = [];
    if (o.title) runs.push({ text: o.title, options: { bold: true, fontSize: o.titleSize || 15, color: o.titleColor || tc, breakLine: !!o.body, paraSpaceAfter: 4 } });
    if (o.body) {
      if (Array.isArray(o.body)) o.body.forEach((b, i) => runs.push({ text: b, options: { bullet: { indent: 12 }, fontSize: o.bodySize || 12, color: tc, breakLine: i < o.body.length - 1, paraSpaceAfter: 3 } }));
      else runs.push({ text: o.body, options: { fontSize: o.bodySize || 12, color: tc } });
    }
    const only = !o.body && !o.icon;
    s.addText(runs, { x: tx, y: only ? y + 0.1 : ty, w: tw, h: only ? h - 0.2 : y + h - ty - 0.1, valign: only ? "middle" : "top", isTextBox: true, margin: 0, objectName: "Korttekst" });
  }

  grid(s, items, o = {}) {
    const cols = o.cols || items.length, rows = Math.ceil(items.length / cols);
    const x0 = o.x ?? 0.5, y0 = o.y ?? 1.25, gw = o.w ?? 9.0, gh = o.h ?? 3.85, gap = o.gap ?? 0.2;
    const cw = (gw - gap * (cols - 1)) / cols, ch = (gh - gap * (rows - 1)) / rows;
    items.forEach((it, i) => this.card(s, x0 + (i % cols) * (cw + gap), y0 + Math.floor(i / cols) * (ch + gap), cw, ch, { ...o.card, ...it }));
  }

  bullets(s, items, x, y, w, h, o = {}) {
    const runs = items.map((t, i) => {
      if (typeof t === "object" && t.h) return { text: t.h, options: { bold: true, color: o.hColor || this.C.accent1, fontSize: (o.size || 15) + 1, breakLine: i < items.length - 1, paraSpaceAfter: 4 } };
      return { text: t, options: { bullet: { indent: 15 }, fontSize: o.size || 15, color: o.color || this.C.text1, breakLine: i < items.length - 1, paraSpaceAfter: 7 } };
    });
    s.addText(runs, { x, y, w, h, valign: "top", isTextBox: true, margin: 0, objectName: o.name || "Punkter" });
  }

  // clickable resource card (video / link)
  linkCard(s, x, y, w, h, o) {
    const C = this.C;
    s.addShape(this.p.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, hyperlink: { url: o.url, tooltip: o.url }, objectName: "Lenkekort " + o.title });
    const d = 0.46;
    s.addShape(this.p.ShapeType.ellipse, { x: x + 0.15, y: y + (h - d) / 2, w: d, h: d, fill: { color: o.video ? C.accent3 : C.accent1 }, line: { color: o.video ? C.accent3 : C.accent1, width: 0 }, objectName: "Lenkeikon" });
    s.addImage({ data: o.video ? this.icons.play : this.icons.link, x: x + 0.15 + d * 0.22, y: y + (h - d) / 2 + d * 0.22, w: d * 0.56, h: d * 0.56, hyperlink: { url: o.url, tooltip: o.url }, objectName: "Ikon" });
    s.addText([
      { text: o.title, options: { bold: true, fontSize: o.size || 13, color: C.text1, hyperlink: { url: o.url, tooltip: o.url }, breakLine: true } },
      { text: o.sub || "", options: { fontSize: 11, color: C.accent1 } },
    ], { x: x + 0.75, y: y + 0.06, w: w - 0.85, h: h - 0.12, valign: "middle", isTextBox: true, margin: 0, objectName: "Lenketekst" });
  }

  linkGrid(s, items, o = {}) {
    const cols = o.cols || 2, rows = Math.ceil(items.length / cols);
    const x0 = o.x ?? 0.5, y0 = o.y ?? 1.25, gw = o.w ?? 9.0, gap = 0.18;
    const ch = o.ch || Math.min(0.85, ((o.h ?? 3.85) - gap * (rows - 1)) / rows);
    const cw = (gw - gap * (cols - 1)) / cols;
    items.forEach((it, i) => this.linkCard(s, x0 + (i % cols) * (cw + gap), y0 + Math.floor(i / cols) * (ch + gap), cw, ch, it));
  }

  // Kompetansemål + læringsutbytte
  goalsSlide(goals, outcomes, notes) {
    const C = this.C;
    const s = this.content("Kompetansemål og læringsutbytte", notes);
    s.addShape(this.p.ShapeType.roundRect, { x: 0.5, y: 1.2, w: 4.75, h: 3.9, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: "Kompetansemål-boks" });
    const runs = [{ text: "Kompetansemål – LK20, Vg1 IT og medieproduksjon", options: { bold: true, fontSize: 13, color: C.accent1, breakLine: true, paraSpaceAfter: 6 } }];
    goals.forEach(([area, txt], i) => {
      runs.push({ text: area, options: { bold: true, fontSize: 10, color: C.text1, breakLine: true } });
      runs.push({ text: "«" + txt + "»", options: { italic: true, fontSize: 12, color: C.text1, breakLine: i < goals.length - 1, paraSpaceAfter: 6 } });
    });
    s.addText(runs, { x: 0.7, y: 1.35, w: 4.35, h: 3.65, valign: "top", isTextBox: true, margin: 0, objectName: "Kompetansemål" });
    s.addText("Etter dette temaet skal du kunne", { x: 5.55, y: 1.2, w: 3.95, h: 0.4, fontSize: 15, bold: true, color: C.text2, isTextBox: true, margin: 0, objectName: "Læringsutbytte-overskrift" });
    this.bullets(s, outcomes, 5.55, 1.7, 3.95, 3.35, { size: 13, name: "Læringsutbytte" });
    this.source(s, "Kilde: Udir – Læreplan i Vg1 informasjonsteknologi og medieproduksjon (IKM01-01)", "https://www.udir.no/lk20/ikm01-01/kompetansemaal-og-vurdering/kv235");
    return s;
  }

  // Arbeidsbok for temaet
  workbookSlide(tema, url, notes) {
    const C = this.C, I = this.icons;
    const s = this.content("Arbeidsboka: før, underveis og etter", notes);
    this.grid(s, [
      { icon: I.wbBefore, title: "Før", body: "Hva vet du fra før? Vurder deg selv mot læringsmålene." },
      { icon: I.wbDuring, title: "Underveis", body: "Praktiske oppgaver og notater til aktivitetene i presentasjonen." },
      { icon: I.wbAfter, title: "Etter", body: "Refleksjon og ny egenvurdering. Last ned alt som Word-dokument eller PDF." },
    ], { cols: 3, h: 2.15, card: { bodySize: 14, titleSize: 18, iconSize: 0.55 } });
    this.linkCard(s, 0.5, 3.65, 5.2, 0.95, { title: "Åpne arbeidsbok " + tema, sub: "Lagres i nettleseren din – ingenting sendes", url, size: 16 });
    s.addText("Refleksjonsspørsmålene i «Etter» må besvares før dokumentet kan lastes ned.", { x: 6.0, y: 3.65, w: 3.5, h: 0.95, fontSize: 12, color: C.text1, valign: "middle", isTextBox: true, margin: 0, objectName: "Merknad" });
    return s;
  }

  async loadIcons(map) {
    const fa = require("react-icons/fa6");
    map = { wbBefore: [fa.FaLightbulb, "FFFFFF"], wbDuring: [fa.FaPenToSquare, "FFFFFF"], wbAfter: [fa.FaFileArrowDown, "FFFFFF"], ...map };
    this.icons = {};
    for (const [k, [Icon, hex]] of Object.entries(map)) this.icons[k] = await iconPng(Icon, hex);
  }

  async save(file) {
    await this.p.writeFile({ fileName: file });
    await applyTheme(file, this.T);
    console.log("Lagret", file, this.n, "lysbilder");
  }
}

module.exports = { Deck, iconPng, W, H };
