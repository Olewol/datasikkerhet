# Datasikkerhet – Vg1 IT og medieproduksjon

Ressurser om datasikkerhet for Vg1 IT og medieproduksjon: fem presentasjoner, fem arbeidsbøker, fire interaktive apper og lenker til NDLA, samlet på ett nettsted.

**Nettsted:** https://olewol.github.io/datasikkerhet/

## Innhold

| Mappe | Innhold |
|---|---|
| `index.html` | Forside med linjekart over alt innholdet, kompetansemål og ressurser |
| `presentasjoner/` | Fem nettpresentasjoner (reveal.js) med notatpanel, presentatørvisning og talenotater |
| `apper/arbeidsbok/` | Én arbeidsbok per tema (`?tema=1`–`5`): før, underveis og etter. Eksport til Word (.docx) og PDF, sikkerhetskopi som .json |
| `filer/` | De samme presentasjonene som PowerPoint-filer |
| `apper/kontosjekk/` | Phishing-detektiv, vet/har/er, «Er dette totrinn?», KIT-sortering (pres. 1) |
| `apper/angrepet/` | Hendelsesspill om løsepengevirus, skadevare-quiz, backup-planlegger (pres. 2) |
| `apper/risikolab/` | Risikomatrise, NSMs grunnprinsipper, sletting, behandlingsgrunnlag, «Hvem kontakter du?» (pres. 3) |
| `apper/kryptolab/` | Kryptering fra Cæsar til RSA og signaturer, ti oppdrag med automatisk retting (pres. 4–5) |
| `vendor/reveal/` | reveal.js 6.0.2 (MIT-lisens) |
| `kilde/` | Skript som lager presentasjonene, talenotatene (`kilde/presentasjoner/notes/`) og malen til Kryptolab. Skriptet som lager oppdragene i Kryptolab ligger ikke her, fordi det inneholder svarene. |

Alt er statisk HTML, CSS og JavaScript uten byggsteg. Appene og arbeidsbøkene sender ingen data noe sted; svar og fremgang lagres bare i nettleseren til den som bruker dem.

## Presentere med to skjermer

1. Koble til projektoren og velg **Utvid** (`Win` + `P`).
2. Åpne presentasjonen og trykk **Presentatørvisning** eller `S`. Et vindu med notater, neste lysbilde og tidtaker åpnes. Tillat popup-vinduer.
3. Trykk **Vis på skjerm 2** i presentasjonsvinduet (Chrome/Edge bruker Window Management API). Ellers: dra vinduet til skjerm 2 og trykk `F`.
4. Styr fra notatvinduet. Taster: `→` neste, `←` forrige, `B` svart skjerm, `O` oversikt.

Presentasjonen må åpnes via nettstedet (https), ikke som lokal fil, for at presentatørvisningen skal fungere. Lokalt: `python -m http.server 8000` i mappen og åpne http://localhost:8000.

## Oppdatere presentasjonene

PowerPoint-filene lages av skriptene i `kilde/presentasjoner/` (Node + pptxgenjs). Nettversjonene lages av `toweb.py`, som gjør hvert lysbilde om til et bilde, legger klikkbare lenker oppå og tar med talenotatene. Talenotatene er skrevet for den som leser presentasjonen på egen hånd.
Hvis du redigerer PowerPoint-filene direkte, kan du kjøre `toweb.py` på nytt (krever LibreOffice, Poppler og python-pptx) – eller bare laste opp den nye `.pptx`-filen i `filer/`.

## Kilder og faktasjekk

Kompetansemålene er sitert fra Udir (IKM01-01). Fakta er sjekket mot kildene som står på lysbildene. Statistikk (Verizon DBIR) og trusselvurderinger (NSM, PST, E-tjenesten) kommer årlig og bør byttes ut når nye utgaver kommer.
