"""Konverterer pptx-presentasjonene til reveal.js-presentasjoner:
lysbildet som bilde, klikkbare lenker lagt oppå, skjult tekst for skjermlesere og søk, og talenotater."""
import html, json, os, re, shutil, subprocess, sys
from pptx import Presentation
from pptx.util import Emu
from PIL import Image

SKILL = "/root/.claude/skills/synced/d87f0703-38f9-40d7-aa6d-a7af43088600_801c3011-1f79-44b8-8e98-654ff4bb1f97/pptx"
SITE = "/home/claude/site"
BASE = "https://olewol.github.io/datasikkerhet/"
W, H = 1600, 900

DECKS = [
    ("1-kontoer-passord-sporing", "Datasikkerhet 1 - Kontoer, passord og sporing.pptx", "Kontoer, passord og sporing", "#1E1B4B"),
    ("2-skadelig-programvare", "Datasikkerhet 2 - Skadelig programvare.pptx", "Skadelig programvare", "#121316"),
    ("3-grunnprinsipper-risiko-sletting", "Datasikkerhet 3 - Grunnprinsipper, risiko, sletting og organisasjoner.pptx", "Grunnprinsipper, risiko, sletting og organisasjoner", "#0F2A3D"),
    ("4-kryptering", "Datasikkerhet 4 - Kryptering.pptx", "Kryptering", "#0B1F1A"),
    ("5-kryptering-ovinger", "Datasikkerhet 5 - Kryptering, praktiske øvinger.pptx", "Kryptering – praktiske øvinger", "#0B1F1A"),
]

def rel(url):
    return url.replace(BASE, "../../") if url.startswith(BASE) else url

def notes_html(t):
    out = []
    for para in re.split(r"\n\s*\n", t.strip()):
        lines = [html.escape(l) for l in para.split("\n")]
        out.append("<p>" + "<br>".join(lines) + "</p>")
    return "\n".join(out)

def links_of(shape):
    urls = set()
    try:
        a = shape.click_action
        if a and a.hyperlink and a.hyperlink.address: urls.add(a.hyperlink.address)
    except Exception: pass
    if shape.has_text_frame:
        for p in shape.text_frame.paragraphs:
            for r in p.runs:
                if r.hyperlink and r.hyperlink.address: urls.add(r.hyperlink.address)
    return urls

def convert(slug, src, title, bg):
    out = os.path.join(SITE, "presentasjoner", slug)
    imgdir = os.path.join(out, "lysbilder")
    shutil.rmtree(out, ignore_errors=True); os.makedirs(imgdir)
    work = "/tmp/web_" + slug; shutil.rmtree(work, ignore_errors=True); os.makedirs(work)
    shutil.copy(src, os.path.join(work, "deck.pptx"))
    subprocess.run([sys.executable, f"{SKILL}/scripts/office/soffice.py", "--headless", "--convert-to", "pdf", "--outdir", work, os.path.join(work, "deck.pptx")], check=True, capture_output=True)
    subprocess.run(["pdftoppm", "-png", "-scale-to-x", str(W), "-scale-to-y", str(H), os.path.join(work, "deck.pdf"), os.path.join(work, "s")], check=True)
    pngs = sorted(f for f in os.listdir(work) if f.startswith("s-") and f.endswith(".png"))
    prs = Presentation(src); sw, sh = prs.slide_width, prs.slide_height
    assert len(pngs) == len(prs.slides), (len(pngs), len(prs.slides))
    sections = []
    for i, (slide, png) in enumerate(zip(prs.slides, pngs), 1):
        name = f"{i:02d}.jpg"
        Image.open(os.path.join(work, png)).convert("RGB").save(os.path.join(imgdir, name), quality=84, optimize=True, progressive=True)
        stitle = slide.shapes.title.text.strip() if slide.shapes.title is not None and slide.shapes.title.has_text_frame else ""
        texts, anchors, seen = [], [], set()
        for shp in slide.shapes:
            if shp.has_text_frame and shp.text_frame.text.strip(): texts.append(shp.text_frame.text.strip())
            for u in links_of(shp):
                key = (u, shp.left // 20000, shp.top // 20000)
                if key in seen or shp.width is None: continue
                seen.add(key)
                x, y = shp.left / sw * W, shp.top / sh * H
                w, h = shp.width / sw * W, shp.height / sh * H
                label = shp.text_frame.text.strip().split("\n")[0] if shp.has_text_frame and shp.text_frame.text.strip() else u
                anchors.append((x, y, w, h, rel(u), label))
        if not stitle and texts: stitle = texts[0].split("\n")[0]
        # one anchor per URL (largest box) to avoid stacked duplicates
        best = {}
        for a in anchors:
            if a[4] not in best or a[2] * a[3] > best[a[4]][2] * best[a[4]][3]: best[a[4]] = a
        a_html = "".join(
            f'<a class="hot" href="{html.escape(u)}" target="_blank" rel="noopener" style="left:{x:.0f}px;top:{y:.0f}px;width:{w:.0f}px;height:{h:.0f}px" aria-label="{html.escape(l)} (åpnes i ny fane)" title="{html.escape(u)}"></a>'
            for (x, y, w, h, u, l) in best.values())
        notes = slide.notes_slide.notes_text_frame.text if slide.has_notes_slide else ""
        sr = html.escape(" · ".join(t.replace("\n", " ") for t in texts))
        sections.append(f'''<section data-title="{html.escape(stitle)}">
  <img class="slide" src="lysbilder/{name}" alt="{html.escape(stitle)}" width="{W}" height="{H}" {'' if i < 3 else 'loading="lazy"'}>
  {a_html}
  <div class="sr">{sr}</div>
  <aside class="notes">{notes_html(notes)}</aside>
</section>''')
    pptx_name = os.path.basename(src)
    shutil.copy(src, os.path.join(SITE, "filer", pptx_name))
    page = TEMPLATE.replace("__TITLE__", html.escape(title)).replace("__BG__", bg).replace("__SECTIONS__", "\n".join(sections)) \
        .replace("__PPTX__", "../../filer/" + pptx_name.replace(" ", "%20")).replace("__COUNT__", str(len(sections)))
    open(os.path.join(out, "index.html"), "w").write(page)
    return {"slug": slug, "title": title, "slides": len(sections), "pptx": "filer/" + pptx_name}

TEMPLATE = open(os.path.join(os.path.dirname(__file__), "reveal_template.html")).read()

if __name__ == "__main__":
    os.makedirs(os.path.join(SITE, "filer"), exist_ok=True)
    meta = [convert(*d[:1], os.path.join("/home/claude/out2", d[1]), d[2], d[3]) for d in DECKS]
    json.dump(meta, open(os.path.join(SITE, "presentasjoner", "oversikt.json"), "w"), ensure_ascii=False, indent=1)
    print(json.dumps(meta, ensure_ascii=False, indent=1))
