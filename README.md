# Datasikkerhet – Vg1 IT og medieproduksjon

Undervisningsopplegg om datasikkerhet for Vg1 IKM: fem presentasjoner, fire interaktive apper og lenker til NDLA, samlet på ett nettsted.

**Nettsted:** https://olewol.github.io/datasikkerhet/

## Innhold

| Mappe | Innhold |
|---|---|
| `index.html` | Forside med linjekart over alt innholdet, kompetansemål og ressurser |
| `presentasjoner/` | Fem nettpresentasjoner (reveal.js) med presentatørvisning og talenotater |
| `filer/` | De samme presentasjonene som PowerPoint-filer |
| `apper/kontosjekk/` | Phishing-detektiv, vet/har/er, «Er dette totrinn?», KIT-sortering (pres. 1) |
| `apper/angrepet/` | Hendelsesspill om løsepengevirus, skadevare-quiz, backup-planlegger (pres. 2) |
| `apper/risikolab/` | Risikomatrise, NSMs grunnprinsipper, sletting, behandlingsgrunnlag, «Hvem kontakter du?» (pres. 3) |
| `apper/kryptolab/` | Kryptering fra Cæsar til RSA og signaturer, ti oppdrag med automatisk retting (pres. 4–5) |
| `vendor/reveal/` | reveal.js 6.0.2 (MIT-lisens) |
| `kilde/` | Skript som lager presentasjonene og Kryptolab-dataene |

Alt er statisk HTML, CSS og JavaScript uten byggsteg. Appene sender ingen data noe sted; fremgang lagres bare i elevens nettleser.

## Presentere med to skjermer

1. Koble til projektoren og velg **Utvid** (`Win` + `P`).
2. Åpne presentasjonen og trykk **Presentatørvisning** eller `S`. Et vindu med notater, neste lysbilde og tidtaker åpnes. Tillat popup-vinduer.
3. Trykk **Vis på skjerm 2** i presentasjonsvinduet (Chrome/Edge bruker Window Management API). Ellers: dra vinduet til skjerm 2 og trykk `F`.
4. Styr fra notatvinduet. Taster: `→` neste, `←` forrige, `B` svart skjerm, `O` oversikt.

Presentasjonen må åpnes via nettstedet (https), ikke som lokal fil, for at presentatørvisningen skal fungere. Lokalt: `python -m http.server 8000` i mappen og åpne http://localhost:8000.

## Oppdatere presentasjonene

PowerPoint-filene lages av skriptene i `kilde/presentasjoner/` (Node + pptxgenjs). Nettversjonene lages av `toweb.py`, som gjør hvert lysbilde om til et bilde, legger klikkbare lenker oppå og tar med talenotatene.
Hvis du redigerer PowerPoint-filene direkte, kan du kjøre `toweb.py` på nytt (krever LibreOffice, Poppler og python-pptx) – eller bare laste opp den nye `.pptx`-filen i `filer/`.

## Kilder og faktasjekk

Kompetansemålene er sitert fra Udir (IKM01-01). Fakta er sjekket mot kildene som står på lysbildene. Statistikk (Verizon DBIR) og trusselvurderinger (NSM, PST, E-tjenesten) kommer årlig og bør byttes ut når nye utgaver kommer.
