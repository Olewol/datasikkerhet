const { Deck, iconPng } = require("./lib");
const fa = require("react-icons/fa6");
const G = require("./goals");

const THEME = {
  name: "Chiffer", headFontFace: "Calibri", bodyFontFace: "Calibri", kicker: "> DATASIKKERHET · VG1 IKM",
  colors: { dk1: "0F1F1A", lt1: "FFFFFF", dk2: "0B1F1A", lt2: "E8F3EF", accent1: "0F766E", accent2: "10B981", accent3: "34D399", accent4: "D97706", accent5: "4F46E5", accent6: "E11D48", hlink: "0F766E", folHlink: "4F46E5" },
};
const MONO = "Courier New";
const DATA = require("/home/claude/lab/data.json").data;

(async () => {
  const d = new Deck(THEME, { title: "Kryptering – praktiske øvinger" });
  const W = "FFFFFF";
  await d.loadIcons({ play: [fa.FaPlay, W], link: [fa.FaLink, W] });
  const I = {};
  for (const [k, ic] of Object.entries({ flask: fa.FaFlask, laptop: fa.FaLaptopCode, users: fa.FaUsers, star: fa.FaStar, q: fa.FaCircleQuestion, clock: fa.FaClock, scroll: fa.FaScroll, hash: fa.FaHashtag, lock: fa.FaLock, key: fa.FaKey, sign: fa.FaFileSignature, pw: fa.FaShieldHalved, paper: fa.FaNoteSticky, check: fa.FaClipboardCheck, chart: fa.FaChartColumn, handshake: fa.FaHandshake, bolt: fa.FaBolt }))
    I[k] = await iconPng(ic, W);
  const C = d.C;

  // Øving-mal
  function exercise(num, title, mod, steps, questions, notes) {
    const s = d.content(`Øving ${num}: ${title}`, notes);
    steps.forEach((t, i) => {
      const y = 1.25 + i * 0.7;
      s.addShape(d.p.ShapeType.ellipse, { x: 0.5, y, w: 0.48, h: 0.48, fill: { color: C.accent1 }, line: { color: C.accent1, width: 0 }, objectName: "Stegsirkel" });
      s.addText(String(i + 1), { x: 0.5, y, w: 0.48, h: 0.48, fontSize: 15, bold: true, color: C.background1, align: "center", valign: "middle", isTextBox: true, margin: 0, fontFace: MONO });
      s.addText(t, { x: 1.15, y: y - 0.08, w: 4.4, h: 0.64, fontSize: 14, color: C.text1, valign: "middle", isTextBox: true, margin: 0, objectName: "Stegtekst" });
    });
    d.card(s, 5.85, 1.25, 3.65, 2.55, { icon: I.q, title: "Svar på", body: questions, bodySize: 13, titleSize: 15, iconLeft: true, iconSize: 0.45 });
    d.linkCard(s, 5.85, 4.0, 3.65, 0.85, { title: "Åpne modulen i Kryptolab", sub: mod[1], url: G.KLAB + "#" + mod[0] });
    return s;
  }

  d.addSection("Innledning");
  d.titleSlide("Kryptering – praktiske øvinger", "Knekk koder, send krypterte meldinger og avslør falske signaturer i Kryptolab", I.flask,
`Denne presentasjonen er arbeidsdelen til presentasjonen «Kryptering». Den bruker Kryptolab, en nettapp laget til opplegget, og NDLA-oppgaven «Krypteringslek».

Kryptolab ligger på https://olewol.github.io/datasikkerhet/apper/kryptolab/, sammen med presentasjonene og de andre appene. Appen må åpnes via https for at hashing, AES, RSA og signatur skal virke – ikke direkte fra en lokal fil.

Alt i Kryptolab kjører i nettleseren. Ingenting elevene skriver sendes noe sted, og fremgangen lagres bare lokalt i nettleseren.`);

  d.goalsSlide([G.T9, G.T10, G.T12], [
    "kryptere og dekryptere med Cæsar- og Vigenère-chiffer",
    "knekke enkle chiffer med rå kraft og frekvensanalyse – og forklare hvorfor det virker",
    "bruke hashing til å kontrollere at en fil ikke er endret, og forklare et ordbokangrep",
    "sende en kryptert melding med AES (felles passord) og RSA (nøkkelpar)",
    "kontrollere en digital signatur og forklare hva den beviser",
    "begrunne valg av passord ut fra hvor lang tid rå kraft tar",
  ], G.GOALNOTE + `

Kobling til læreplanen: Øvingene viser i praksis hvordan kommunikasjon og lagring på internett beskyttes (T9), hvorfor svake chiffer og passord er en sårbarhet (T10), og hvordan kryptering, hashing og signaturer er tiltak mot uønsket spredning og endring av data (T12).

Dokumentasjon: Be elevene ta skjermbilder underveis og føre en kort logg (hva gjorde jeg, hva skjedde, hva lærte jeg). Det gir grunnlag for vurdering av forståelse, ikke bare antall løste oppdrag.`);

  // Slik bruker du Kryptolab
  let s = d.content("Slik bruker du Kryptolab",
`Gå gjennom dette i plenum før elevene starter (5 min). Vis appen på storskjerm.

• Menyen til venstre har ni moduler, i rekkefølge fra klassisk til moderne kryptering.
• Hver modul har en kort forklaring, et verktøy og en «prøv dette»-boks.
• «★ Oppdrag» har ti oppdrag med automatisk retting. Svaret sjekkes ved å sammenligne en SHA-256-hash av svaret med fasiten – fasiten ligger derfor ikke i klartekst i appen (en fin detalj å vise elevene etterpå!).
• Fremgangen lagres i nettleseren. Bytter eleven PC eller nettleser, starter de på nytt.
• Modulene RSA og signatur gjøres i par: elevene sender nøkler og meldinger til hverandre via Teams eller chat.`);
  d.grid(s, [
    { icon: I.laptop, title: "Ni moduler", body: "Fra Cæsar-chiffer til AES, RSA og digitale signaturer" },
    { icon: I.star, title: "Ti oppdrag", body: "Automatisk retting og poeng – fremgangen lagres i nettleseren" },
    { icon: I.users, title: "Noe gjøres i par", body: "Send nøkler og meldinger via Teams eller chat" },
    { icon: I.lock, title: "Alt er lokalt", body: "Kryptografien skjer i nettleseren – ingenting sendes" },
  ], { cols: 2, x: 0.5, w: 5.4, h: 3.75, card: { iconLeft: true, iconSize: 0.5, bodySize: 13, titleSize: 15 } });
  d.linkCard(s, 6.2, 1.25, 3.3, 1.1, { title: "Åpne Kryptolab", sub: "Start på forsiden", url: G.KLAB, size: 16 });
  s.addText([{ text: "Tips: ", options: { bold: true, color: C.accent1 } }, { text: "Ta skjermbilder underveis og før en kort logg: Hva gjorde jeg? Hva skjedde? Hva lærte jeg?", options: { color: C.text1 } }],
    { x: 6.2, y: 2.6, w: 3.3, h: 1.6, fontSize: 14, valign: "top", isTextBox: true, margin: 0 });

  // Opplegg
  s = d.content("Forslag til opplegg (ca. 90 minutter)",
`Forslag til tidsbruk. Kan deles over to økter: klassisk + hashing i den første, moderne kryptering i den andre.

Differensiering:
• Elever som blir raskt ferdige: bonusoppdragene i par, eller CyberChef/CrypTool Online.
• Elever som trenger mer støtte: gjør øving 1–3 sammen i plenum først, og bruk hintene i «prøv dette»-boksene.

Klasseledelse: Be elevene si fra (rekke opp hånda) når de har løst oppdrag 3 (frekvensanalyse) – det er det vanskeligste, og det er motiverende å se at noen klarer det.`);
  const plan = [["15 min", "Klassisk", "Øving 1–3 · oppdrag 1–4"], ["15 min", "Hashing", "Øving 4 · oppdrag 5–6"], ["20 min", "AES og nøkkelutveksling", "Øving 5–6 · oppdrag 7 og 9"], ["25 min", "RSA og signatur i par", "Øving 7–8 · oppdrag 8 + bonus"], ["15 min", "Passord og avslutning", "Øving 9 · oppdrag 10 · refleksjon"]];
  plan.forEach(([t, h, b], i) => {
    const y = 1.25 + i * 0.75;
    s.addShape(d.p.ShapeType.roundRect, { x: 0.5, y, w: 9.0, h: 0.62, rectRadius: 0.06, fill: { color: i % 2 ? C.background1 : C.background2 }, line: { color: C.background2, width: 1 }, objectName: "Planrad" });
    s.addText(t, { x: 0.7, y, w: 1.3, h: 0.62, fontSize: 15, bold: true, fontFace: MONO, color: C.accent1, valign: "middle", isTextBox: true, margin: 0 });
    s.addText(h, { x: 2.1, y, w: 3.6, h: 0.62, fontSize: 15, bold: true, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
    s.addText(b, { x: 5.7, y, w: 3.7, h: 0.62, fontSize: 13, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
  });

  d.addSection("Klassisk kryptering");
  exercise(1, "Cæsar og rå kraft", ["caesar", "Modul 01 · Cæsar-chiffer"],
    ["Krypter navnet ditt med nøkkel 3", "Bytt nøkkel med glidebryteren – hva skjer med alfabetet?", "Dekrypter oppdrag 1 (nøkkel 3)", "Bruk «Prøv alle 28 nøkler» på oppdrag 2"],
    ["Hvor mange nøkler finnes?", "Hvor lang tid tok rå kraft?", "Hvorfor er Cæsar ubrukelig i dag?"],
`Mål: forstå begrepene nøkkel og rå kraft (brute force).

Fasit:
• Oppdrag 1: ${DATA.c1} → DATASIKKERHET (nøkkel 3).
• Oppdrag 2: ${DATA.c2} → HEMMELIGHETER HOLDES BEST AV TO (nøkkel 11, norsk alfabet).

Svar på spørsmålene:
• Med det norske alfabetet (29 bokstaver) finnes 28 nyttige nøkler.
• Rå kraft tar under ett sekund for en datamaskin.
• Cæsar er ubrukelig fordi nøkkelrommet er så lite. Sammenlign med AES-256: 2^256 mulige nøkler.

Merk: Kryptolab bruker det norske alfabetet (A–Å). Andre verktøy, som CyberChef, bruker ofte det engelske, og gir da andre svar for tekster med Æ, Ø og Å.`);

  exercise(2, "Frekvensanalyse", ["freq", "Modul 02 · Frekvensanalyse"],
    ["Last inn teksten fra oppdrag 3", "Trykk «Sorter etter hyppighet» og sammenlign med norsk", "Gjett at den vanligste bokstaven er E – fyll inn", "Finn korte ord som ER, OG, EN og DET", "Les svaret i siste setning"],
    ["Hvorfor virker frekvensanalyse?", "Hvorfor blir det lettere med lengre tekst?", "Hvordan kunne chifferet gjøres sterkere?"],
`Mål: forstå at et stort nøkkelrom ikke er nok hvis mønstre i språket lekker gjennom.

Fasit oppdrag 3: FYRTÅRN.
Hint i rekkefølge (gi ett om gangen):
1. Den vanligste chifferbokstaven er D → E.
2. P → N, K → T, G → R.
3. Ordet «CH» er «OG», og «DG» er «ER».

Full nøkkel (klartekst → chiffer): A→R B→M C→Ø D→T E→D F→V G→H H→J I→B J→S K→L L→Å M→U N→P O→C P→E Q→A R→G S→I T→K U→Y V→W W→Q X→Æ Y→N Z→F Æ→O Ø→Z Å→X

Referansen for «vanlig norsk tekst» i appen er beregnet fra omtrent 184 000 bokstaver i bokmålsartikler fra NDLA (E ≈ 16 %, R ≈ 9 %, N ≈ 8 %, T ≈ 8 %).

Svar: Frekvensanalyse virker fordi hver bokstav alltid blir til samme chifferbokstav, så mønsteret i språket blir med. Lengre tekst gir mer statistikk. Sterkere: bruke flere alfabeter (Vigenère, neste øving) eller moderne kryptering.

Krypteringslek (NDLA): Bruk «Lag tilfeldig nøkkel» og «Kopier nøkkel og chiffertekst» i samme modul til leken.`);

  exercise(3, "Vigenère", ["vig", "Modul 03 · Vigenère"],
    ["Krypter «EEEEEEEEE» med Cæsar og med Vigenère", "Se hvordan kodeordet gjentas under teksten", "Dekrypter oppdrag 4 med kodeordet IKM", "Krypter en melding til sidemannen med eget kodeord"],
    ["Hvorfor stopper Vigenère enkel frekvensanalyse?", "Hva er svakheten hvis kodeordet er kort?"],
`Mål: forstå at flere «Cæsar-alfabeter» skjuler bokstavfrekvensene.

Fasit oppdrag 4: Siste ord er CHIFFERET. Hele klarteksten: VIGENERE BLE I MANGE HUNDRE ÅR KALT DET UKNEKKELIGE CHIFFERET.

Svar:
• Samme bokstav blir til ulike chifferbokstaver avhengig av posisjonen, så frekvensene jevnes ut.
• Med et kort kodeord gjentas mønsteret. Finner man lengden på kodeordet, kan teksten deles opp i flere Cæsar-chiffer som hver knekkes med frekvensanalyse. Det var slik Vigenère ble knekt på 1800-tallet (Babbage og Kasiski).`);

  d.addSection("Moderne kryptering");
  exercise(4, "Hashing og ordbokangrep", ["hash", "Modul 04 · Hashing"],
    ["Skriv «Hei» og «hei» – hvor mange biter er ulike?", "Løs oppdrag 5: finn filen med riktig SHA-256", "Last inn oppdrag 6 og kjør ordbokangrepet", "Legg til ditt eget «typiske» passord i lista"],
    ["Hvorfor kan man ikke regne seg tilbake fra en hash?", "Hvorfor er vanlige passord farlige selv om de er hashet?", "Hva er salt?"],
`Mål: forstå integritet (I-en i KIT) og hvorfor passord lagres som hash – og hvorfor det ikke redder vanlige passord.

Fasit:
• Oppdrag 5: B. (A ender med punktum i stedet for utropstegn, C bruker tankestrek.) Poeng: Én liten endring gir en helt annen hash.
• Oppdrag 6: sommerferie.

Svar:
• Hashfunksjoner er enveis: mye informasjon «kastes» i beregningen, og det finnes ingen nøkkel.
• Ordbokangrep: Angriperen hasher kjente/vanlige passord og sammenligner. Det tok under ett millisekund på tolv ord – ekte lister har milliarder av ord.
• Salt er en tilfeldig verdi som legges til før hashing, slik at to like passord får ulik hash og ferdigberegnede tabeller blir verdiløse. Seriøse tjenester bruker i tillegg trege hashfunksjoner som bcrypt eller Argon2.

Praktisk ekstra: I PowerShell kan elevene hashe en fil med Get-FileHash filnavn -Algorithm SHA256 og sammenligne med summen på en nedlastingsside.`);

  exercise(5, "Symmetrisk kryptering (AES)", ["aes", "Modul 05 · Symmetrisk (AES)"],
    ["Avtal et felles passord med sidemannen – muntlig", "Krypter en melding og send pakken via chat", "Dekrypter meldingen du fikk", "Endre ett tegn i pakken og prøv igjen", "Løs oppdrag 7 (passordet er Cæsar-kryptert)"],
    ["Hva er problemet med å avtale passord over chat?", "Hva skjedde da pakken ble endret?"],
`Mål: forstå at symmetrisk kryptering krever en felles hemmelighet – og at moderne kryptering også oppdager endringer.

Fasit oppdrag 7: Passordet HQLJPD er Cæsar-kryptert med nøkkel 3 → ENIGMA. Meldingen er «Godt jobbet! Kodeordet er SKILPADDE.» Svar: SKILPADDE.

Teknisk: Kryptolab bruker AES-256-GCM. Passordet gjøres om til en nøkkel med PBKDF2 (SHA-256, 150 000 runder) og tilfeldig salt. Pakken har formatet KL1.salt.iv.chiffertekst (Base64).

Svar:
• Avtaler dere passordet over chat, kan alle som leser chatten dekryptere. Dette er nøkkeldistribusjonsproblemet – neste øving viser løsningen.
• Når ett tegn endres, feiler dekrypteringen. GCM-modusen har en innebygd kontroll (autentiseringstagg) som oppdager endringer – integritet i praksis.`);

  exercise(6, "Nøkkelutveksling (rollespill)", ["dh", "Modul 06 · Nøkkelutveksling"],
    ["Tre elever: Alice, Bob og Eva", "Alice og Bob velger hvert sitt hemmelige tall", "De sier bare p, g, A og B høyt – Eva noterer", "Alice og Bob regner ut hemmeligheten hver for seg", "Klarer Eva å finne den?"],
    ["Hvorfor blir Alice og Bob enige?", "Hvorfor klarer ikke Eva det med store tall?", "Hvor brukes dette i praksis?"],
`Mål: forstå at to parter kan bli enige om en hemmelig nøkkel uten å sende den – grunnlaget for HTTPS.

Fasit oppdrag 9: Med p = 23, g = 5, Bobs hemmelige tall b = 15 og A = 8 blir den felles hemmeligheten 8^15 mod 23 = 2. (Alice har a = 6. Bob sender B = 19.)

Svar:
• Begge regner ut g^(a·b) mod p, bare i ulik rekkefølge.
• Eva må finne a eller b ut fra A eller B (diskret logaritme). Med små tall kan hun prøve seg fram, men med tall på flere hundre sifre er det praktisk umulig.
• Brukes i HTTPS/TLS, VPN og meldingsapper. Moderne varianter bruker elliptiske kurver, og nyere nettlesere kombinerer det med post-kvantealgoritmen ML-KEM.

Videotips: «Diffie-Hellman Key Exchange» (Art of the Problem) forklarer med fargeblanding.`);

  exercise(7, "Asymmetrisk kryptering (RSA) i par", ["rsa", "Modul 07 · Asymmetrisk (RSA)"],
    ["Begge lager et RSA-nøkkelpar", "Send den offentlige nøkkelen til partneren", "Krypter et hemmelig ord med partnerens nøkkel", "Send chifferteksten – partneren dekrypterer", "Prøv å dekryptere med feil nøkkel"],
    ["Hvorfor er det trygt å dele den offentlige nøkkelen?", "Hvorfor kan meldingen være maks ca. 190 byte?"],
`Mål: løse nøkkeldistribusjonsproblemet fra øving 5.

Gjennomføring: Elevene bruker Teams eller chat til å sende offentlige nøkler og chiffertekster. Vis gjerne at det er helt trygt å poste offentlige nøkler i klassechatten.

Svar:
• Den offentlige nøkkelen kan bare kryptere. Bare den private nøkkelen, som aldri forlater nettleseren, kan dekryptere.
• RSA alene kan bare kryptere små datamengder (med 2048-bits nøkkel og OAEP rundt 190 byte). Derfor brukes RSA eller Diffie-Hellman i praksis til å sende en AES-nøkkel, og AES krypterer selve dataene – hybridkryptering, som i HTTPS.

Bonus (sjekkes av læreren): Elevene viser læreren at de klarte å dekryptere partnerens ord.

Merk: Den private nøkkelen ligger bare i minnet. Laster eleven siden på nytt, må nye nøkler lages og sendes.`);

  exercise(8, "Digital signatur", ["sig", "Modul 08 · Digital signatur"],
    ["Løs oppdrag 8: kontroller melding A og B", "Signer en egen melding", "Send melding, signatur og offentlig nøkkel til partneren", "Partneren endrer ett tegn og kontrollerer igjen"],
    ["Hva beviser en gyldig signatur?", "Hvorfor feilet melding A?", "Hvor bruker du signaturer i hverdagen?"],
`Mål: forstå autentisitet og integritet – hvem skrev meldingen, og er den endret?

Fasit oppdrag 8: B er ekte. Signaturen til A er laget for en kortere tekst («Prøven er avlyst.»), så den passer ikke til den lengre meldingen – akkurat som om noen hadde endret meldingen etter signering.

Svar:
• En gyldig signatur beviser at meldingen er signert med den private nøkkelen som hører til den offentlige nøkkelen, og at meldingen ikke er endret etterpå.
• Hverdag: BankID, passnøkler, programvareoppdateringer (Windows og mobilen sjekker signaturen før oppdateringen installeres), HTTPS-sertifikater.

Viktig refleksjon: Signaturen beviser bare hvem som eier nøkkelen. Hvordan vet vi at den offentlige nøkkelen faktisk tilhører læreren? Det er det sertifikatutstedere (CA) og BankID løser.

Teknisk: Kryptolab bruker ECDSA med kurven P-256 og SHA-256.`);

  exercise(9, "Passordstyrke", ["pw", "Modul 09 · Passordstyrke"],
    ["Test fire passord du finner på selv – aldri ditt ekte", "Sammenlign et kort, komplisert passord med en passordfrase", "Løs oppdrag 10", "Lag en passordfrase på fire–fem ord du kan huske"],
    ["Hva betyr mest – lengde eller spesialtegn?", "Hvorfor sier ikke kalkulatoren hele sannheten?"],
`Mål: kunne begrunne gode passordvalg.

VIKTIG: Minn elevene på aldri å skrive inn ekte passord på nettsider – heller ikke i Kryptolab, selv om ingenting sendes.

Fasit oppdrag 10: C (hoppe-blå-kaffe-turnsko).

Svar:
• Lengde betyr mest: hvert ekstra tegn ganger antall kombinasjoner med størrelsen på tegnsettet.
• Kalkulatoren regner bare på rå kraft. Angripere prøver først vanlige passord, ord og mønstre (som Sommer2025!) og lekkede passord. Et vanlig passord knekkes på sekunder uansett lengde. Derfor: lange, unike passord, passordbehandler og totrinnsbekreftelse.

Kalkulatoren antar 10 milliarder forsøk i sekundet mot en rask hash. Mot trege hashfunksjoner (bcrypt, Argon2) går det mange størrelsesordener saktere.`);

  // Oppdragsoversikt
  d.addSection("Oppdrag og avslutning");
  s = d.content("Oversikt: ti oppdrag i Kryptolab",
`FASIT (ikke vis lysbildet med notater for elevene):
1. DATASIKKERHET
2. HEMMELIGHETER HOLDES BEST AV TO
3. FYRTÅRN
4. CHIFFERET
5. B
6. sommerferie
7. SKILPADDE (passord: ENIGMA)
8. B
9. 2
10. C

Store/små bokstaver, mellomrom og tegnsetting spiller ingen rolle når appen sjekker svaret.

Fremgangen lagres i nettleseren. Be elevene ta et skjermbilde av poengsummen (øverst til høyre) som dokumentasjon. Knappen «Nullstill fremgang» starter på nytt.`);
  const ms = [["1", "Cæsar med kjent nøkkel"], ["2", "Cæsar med ukjent nøkkel"], ["3", "Frekvensanalyse"], ["4", "Vigenère"], ["5", "Er filen endret?"], ["6", "Ordbokangrep"], ["7", "AES-pakken"], ["8", "Ekte eller falsk signatur?"], ["9", "Diffie-Hellman"], ["10", "Sterkest passord"]];
  ms.forEach(([n, t], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.5 + col * 4.6, y = 1.25 + row * 0.72;
    s.addShape(d.p.ShapeType.roundRect, { x, y, w: 4.4, h: 0.6, rectRadius: 0.06, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: "Oppdrag " + n });
    s.addText(n.padStart(2, "0"), { x: x + 0.15, y, w: 0.6, h: 0.6, fontSize: 18, bold: true, fontFace: MONO, color: C.accent1, valign: "middle", isTextBox: true, margin: 0 });
    s.addText(t, { x: x + 0.85, y, w: 3.4, h: 0.6, fontSize: 15, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
  });

  // Uten datamaskin
  s = d.content("Uten datamaskin: krypteringslek og chifferhjul",
`«Unplugged»-alternativ når maskinene ikke virker, eller som oppvarming.

Krypteringslek (NDLA): Klassen deles i for eksempel fem grupper. Hver gruppe krypterer en selvvalgt tekst med en selvlaget nøkkel. Hver gruppe har en vennegruppe som får chifferteksten og nøkkelen, og en fiendegruppe som bare får chifferteksten og skal prøve å knekke den. NDLA foreslår poeng for å løse vennegruppas og fiendegruppas kode, og for at egen kode ikke ble knekket. Utskriftsark ligger i NDLA-artikkelen.

Chifferhjul: Elevene lager to sirkler av papp med alfabetet (29 bokstaver) og fester dem med en splittbinders. Vri den indre sirkelen for å stille inn nøkkelen.

Diskusjon etterpå: Hvilke grupper fikk knekket koden sin, og hvorfor? (Lange tekster og vanlige ord gjør det lettere.)`);
  d.grid(s, [
    { icon: I.users, title: "Krypteringslek (NDLA)", body: "Vennegruppe får nøkkelen, fiendegruppe prøver å knekke koden. Poeng for begge deler." },
    { icon: I.paper, title: "Chifferhjul", body: "To pappsirkler med alfabetet. Vri for å velge nøkkel – Cæsar uten skjerm." },
  ], { cols: 2, h: 2.4, card: { iconSize: 0.55, bodySize: 14, titleSize: 16 } });
  d.linkCard(s, 0.5, 3.9, 4.4, 0.85, { title: "NDLA: Krypteringslek", sub: "Oppgave med utskriftsark", url: G.NDLA + "krypteringslek/7ab7341df5" });
  d.linkCard(s, 5.1, 3.9, 4.4, 0.85, { title: "Kryptolab: lag substitusjonsnøkkel", sub: "Hjelp til leken", url: G.KLAB + "#freq" });

  // Refleksjon og vurdering
  s = d.content("Refleksjon og vurdering",
`Exit-spørsmål (skriftlig, 5–10 min). Kan leveres i Teams eller på papir.

Vurderingskriterier (knyttet til læringsutbyttet):
• Lav måloppnåelse: Eleven kan bruke verktøyene og løse de enkleste oppdragene, og gjengi begrepene nøkkel, chiffer og hash.
• Middels: Eleven forklarer forskjellen på symmetrisk og asymmetrisk kryptering og hashing med egne ord, og forklarer hvorfor frekvensanalyse og ordbokangrep virker.
• Høy: Eleven forklarer hvordan typene kombineres i HTTPS, vurderer svakheter (nøkkeldistribusjon, korte kodeord, vanlige passord, hvem eier nøkkelen) og anbefaler tiltak med begrunnelse.

Dokumentasjon: skjermbilde av poengsum + logg + svar på exit-spørsmålene.`);
  d.grid(s, [
    { title: "Hvorfor holder ikke et stort nøkkelrom alene? Bruk frekvensanalyse som eksempel." },
    { title: "Forklar forskjellen på AES, RSA og SHA-256 for en som ikke har vært med." },
    { title: "Hva beviser en digital signatur – og hva beviser den ikke?" },
    { title: "Gi ett råd om passord, og begrunn det med det du så i laben." },
  ], { cols: 2, h: 3.75, card: { titleSize: 16 } });

  // Ressurser
  s = d.content("Flere verktøy og ressurser",
`Gratis verktøy for videre utforsking (engelsk):
• CyberChef (GCHQ): «sveitsisk lommekniv» for koding, kryptering og hashing. Prøv «ROT13», «SHA2» og «AES Encrypt».
• CrypTool Online: mange chiffer og en Enigma-simulator.
• Cryptii: visuell koding og dekoding.

NDLA: fagstoffet «Kryptering» og «Bruk av kryptering» passer som repetisjon etter øvingene.`);
  d.linkGrid(s, [
    { title: "Kryptolab", sub: "Laget til dette opplegget", url: G.KLAB },
    { title: "NDLA: Kryptering", sub: "Fagstoff", url: G.NDLA + "kryptering/c26fa37af3" },
    { title: "NDLA: Bruk av kryptering", sub: "Fagstoff", url: G.NDLA + "bruk-av-kryptering/eddbbff199" },
    { title: "CyberChef", sub: "GCHQ · koding, kryptering, hashing", url: "https://gchq.github.io/CyberChef/" },
    { title: "CrypTool Online", sub: "Chiffer og Enigma-simulator", url: "https://www.cryptool.org/en/cto/" },
    { title: "Cryptii", sub: "Visuell koding og dekoding", url: "https://cryptii.com/" },
  ], { cols: 2, h: 3.75 });

  await d.save("/home/claude/out2/Datasikkerhet 5 - Kryptering, praktiske øvinger.pptx");
})();
