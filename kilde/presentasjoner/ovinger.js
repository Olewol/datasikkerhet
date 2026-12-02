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
`Dette er den praktiske delen av presentasjonen «Kryptering». Du jobber i Kryptolab, en nettapp med ni moduler og ti oppdrag, og kan i tillegg bruke NDLA-oppgaven «Krypteringslek».

Kryptolab ligger på https://olewol.github.io/datasikkerhet/apper/kryptolab/, sammen med presentasjonene, de andre appene og arbeidsbøkene. Appen må åpnes via https for at hashing, AES, RSA og signatur skal virke – ikke direkte fra en lokal fil.

Alt i Kryptolab kjører i nettleseren din. Ingenting du skriver sendes noe sted, og fremgangen lagres bare lokalt.`);

  d.goalsSlide([G.T9, G.T10, G.T12], [
    "kryptere og dekryptere med Cæsar- og Vigenère-chiffer",
    "knekke enkle chiffer med rå kraft og frekvensanalyse – og forklare hvorfor det virker",
    "bruke hashing til å kontrollere at en fil ikke er endret, og forklare et ordbokangrep",
    "sende en kryptert melding med AES (felles passord) og RSA (nøkkelpar)",
    "kontrollere en digital signatur og forklare hva den beviser",
    "begrunne valg av passord ut fra hvor lang tid rå kraft tar",
  ], G.GOALNOTE + `

Kobling til læreplanen: Øvingene viser i praksis hvordan kommunikasjon og lagring på internett beskyttes (T9), hvorfor svake chiffer og passord er en sårbarhet (T10), og hvordan kryptering, hashing og signaturer er tiltak mot uønsket spredning og endring av data (T12).

Dokumentasjon: Ta skjermbilder underveis og før en kort logg for hver øving – hva gjorde jeg, hva skjedde, hva lærte jeg? Arbeidsbok 5 har et ferdig loggskjema som kan lastes ned som dokument.`);
  d.workbookSlide(5, G.BOOK(5), `Arbeidsboka hører til denne presentasjonen og kan brukes før, under og etter.

• Før: Skriv kort hva du kan fra før, og vurder deg selv mot læringsmålene på forrige lysbilde.
• Underveis: Skjemaer og sjekklister til aktivitetene, slik at du har notatene samlet ett sted.
• Etter: Refleksjonsspørsmål og en ny egenvurdering. Sammenlign med det du svarte før.

Svarene lagres automatisk i nettleseren din, og ingenting sendes noe sted. Når refleksjonsspørsmålene er besvart, kan du laste ned alt som Word-dokument eller skrive ut / lagre som PDF.

Arbeidsboka ligger på https://olewol.github.io/datasikkerhet/apper/arbeidsbok/?tema=5`);


  // Slik bruker du Kryptolab
  let s = d.content("Slik bruker du Kryptolab",
`Slik er Kryptolab bygget opp:

• Menyen til venstre har ni moduler, i rekkefølge fra klassisk til moderne kryptering.
• Hver modul har en kort forklaring, et verktøy og en «prøv dette»-boks.
• «★ Oppdrag» har ti oppdrag med automatisk retting. Svaret ditt sjekkes ved å sammenligne en SHA-256-hash av svaret med en lagret hash. Fasiten ligger derfor ikke i klartekst i appen – et eksempel på hashing i praksis.
• Fremgangen lagres i nettleseren. Bytter du PC eller nettleser, starter du på nytt.
• Modulene RSA og signatur gjøres i par: Dere sender nøkler og meldinger til hverandre via Teams, chat eller e-post.`);
  d.grid(s, [
    { icon: I.laptop, title: "Ni moduler", body: "Fra Cæsar-chiffer til AES, RSA og digitale signaturer" },
    { icon: I.star, title: "Ti oppdrag", body: "Automatisk retting og poeng – fremgangen lagres i nettleseren" },
    { icon: I.users, title: "Noe gjøres i par", body: "Send nøkler og meldinger via Teams eller chat" },
    { icon: I.lock, title: "Alt er lokalt", body: "Kryptografien skjer i nettleseren – ingenting sendes" },
  ], { cols: 2, x: 0.5, w: 5.4, h: 3.75, card: { iconLeft: true, iconSize: 0.5, bodySize: 13, titleSize: 15 } });
  d.linkCard(s, 6.2, 1.25, 3.3, 1.1, { title: "Åpne Kryptolab", sub: "Start på forsiden", url: G.KLAB, size: 16 });
  s.addText([{ text: "Tips: ", options: { bold: true, color: C.accent1 } }, { text: "Før en kort logg for hver øving i arbeidsbok 5: Hva gjorde jeg? Hva skjedde? Hva lærte jeg?", options: { color: C.text1 } }],
    { x: 6.2, y: 2.6, w: 3.3, h: 1.6, fontSize: 14, valign: "top", isTextBox: true, margin: 0 });

  // Opplegg
  s = d.content("Veien gjennom laben",
`Øvingene bygger på hverandre, fra klassiske chiffer til moderne kryptografi. Det er lurt å ta dem i rekkefølge:

1. Klassisk kryptering: Cæsar, frekvensanalyse og Vigenère (øving 1–3, oppdrag 1–4).
2. Hashing og ordbokangrep (øving 4, oppdrag 5–6).
3. AES og nøkkelutveksling (øving 5–6, oppdrag 7 og 9).
4. RSA og digital signatur i par (øving 7–8, oppdrag 8 og bonus).
5. Passordstyrke og refleksjon (øving 9, oppdrag 10).

Frekvensanalysen (oppdrag 3) er det mest krevende oppdraget. Hintene i «prøv dette»-boksen og i notatene til øving 2 hjelper deg videre.

Vil du utforske mer etterpå: bonusoppdragene i par, CyberChef eller CrypTool Online.`);
  const plan = [["Del 1", "Klassisk", "Øving 1–3 · oppdrag 1–4"], ["Del 2", "Hashing", "Øving 4 · oppdrag 5–6"], ["Del 3", "AES og nøkkelutveksling", "Øving 5–6 · oppdrag 7 og 9"], ["Del 4", "RSA og signatur i par", "Øving 7–8 · oppdrag 8 + bonus"], ["Del 5", "Passord og refleksjon", "Øving 9 · oppdrag 10 · arbeidsboka"]];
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

Hint:
• Oppdrag 1 bruker nøkkel 3. Flytt hver bokstav tre plasser tilbake.
• Oppdrag 2 har ukjent nøkkel. Knappen «Prøv alle 28 nøkler» viser alle mulighetene – se etter den ene linjen som gir mening.

Å tenke over:
• Hvor mange nøkler finnes med det norske alfabetet (29 bokstaver)?
• Hvor lang tid brukte datamaskinen på å prøve alle?
• Sammenlign med AES-256, som har 2^256 mulige nøkler.

Merk: Kryptolab bruker det norske alfabetet (A–Å). Andre verktøy, som CyberChef, bruker ofte det engelske og gir da andre svar for tekster med Æ, Ø og Å.`);

  exercise(2, "Frekvensanalyse", ["freq", "Modul 02 · Frekvensanalyse"],
    ["Last inn teksten fra oppdrag 3", "Trykk «Sorter etter hyppighet» og sammenlign med norsk", "Gjett at den vanligste bokstaven er E – fyll inn", "Finn korte ord som ER, OG, EN og DET", "Les svaret i siste setning"],
    ["Hvorfor virker frekvensanalyse?", "Hvorfor blir det lettere med lengre tekst?", "Hvordan kunne chifferet gjøres sterkere?"],
`Mål: forstå at et stort nøkkelrom ikke er nok hvis mønstre i språket lekker gjennom.

Hint – ta ett om gangen, og prøv selv før du leser neste:
1. Den vanligste bokstaven i norsk er E. Hvilken chifferbokstav er vanligst i teksten?
2. Se etter korte ord. Norske ord på to bokstaver er ofte «og», «er», «en», «på» og «av».
3. Fyll inn bokstavene du er sikker på, og se hvilke ord som begynner å dukke opp.

Referansen for «vanlig norsk tekst» i appen er beregnet fra omtrent 184 000 bokstaver i bokmålsartikler fra NDLA (E ≈ 16 %, R ≈ 9 %, N ≈ 8 %, T ≈ 8 %).

Å tenke over: Hvorfor virker frekvensanalyse på et substitusjonschiffer? Hvorfor blir det lettere med lengre tekst? Hva kunne gjort chifferet sterkere?

Krypteringslek (NDLA): Bruk «Lag tilfeldig nøkkel» og «Kopier nøkkel og chiffertekst» i samme modul.`);

  exercise(3, "Vigenère", ["vig", "Modul 03 · Vigenère"],
    ["Krypter «EEEEEEEEE» med Cæsar og med Vigenère", "Se hvordan kodeordet gjentas under teksten", "Dekrypter oppdrag 4 med kodeordet IKM", "Krypter en melding til sidemannen med eget kodeord"],
    ["Hvorfor stopper Vigenère enkel frekvensanalyse?", "Hva er svakheten hvis kodeordet er kort?"],
`Mål: forstå at flere «Cæsar-alfabeter» skjuler bokstavfrekvensene.

Hint: Kodeordet bestemmer hvor mange plasser hver bokstav flyttes. Prøv å kryptere den samme bokstaven flere ganger etter hverandre (for eksempel AAAA) – hva skjer?

Å tenke over:
• Hvorfor blir samme bokstav til ulike chifferbokstaver?
• Hva skjer når kodeordet er kort og teksten lang? Mønsteret gjentar seg. Finner man lengden på kodeordet, kan teksten deles opp i flere Cæsar-chiffer. Slik ble Vigenère knekt på 1800-tallet (Babbage og Kasiski).`);

  d.addSection("Moderne kryptering");
  exercise(4, "Hashing og ordbokangrep", ["hash", "Modul 04 · Hashing"],
    ["Skriv «Hei» og «hei» – hvor mange biter er ulike?", "Løs oppdrag 5: finn filen med riktig SHA-256", "Last inn oppdrag 6 og kjør ordbokangrepet", "Legg til ditt eget «typiske» passord i lista"],
    ["Hvorfor kan man ikke regne seg tilbake fra en hash?", "Hvorfor er vanlige passord farlige selv om de er hashet?", "Hva er salt?"],
`Mål: forstå integritet (I-en i KIT) og hvorfor passord lagres som hash – og hvorfor det ikke redder vanlige passord.

Hint:
• Oppdrag 5: Lim inn hver av tekstene i hashverktøyet og sammenlign med den oppgitte hashen. Se nøye etter små forskjeller i tegnsettingen.
• Oppdrag 6: Ordbokangrepet prøver vanlige ord. Hvilket ord gir samme hash som den lekkede?

Å tenke over:
• Hvorfor kan man ikke regne seg tilbake fra en hash?
• Hvorfor tar et ordbokangrep så kort tid på vanlige passord?
• Hva er salt, og hvorfor bruker seriøse tjenester trege hashfunksjoner som bcrypt eller Argon2?

Prøv også: I PowerShell kan du hashe en fil med Get-FileHash filnavn -Algorithm SHA256 og sammenligne med summen på en nedlastingsside.`);

  exercise(5, "Symmetrisk kryptering (AES)", ["aes", "Modul 05 · Symmetrisk (AES)"],
    ["Avtal et felles passord med sidemannen – muntlig", "Krypter en melding og send pakken via chat", "Dekrypter meldingen du fikk", "Endre ett tegn i pakken og prøv igjen", "Løs oppdrag 7 (passordet er Cæsar-kryptert)"],
    ["Hva er problemet med å avtale passord over chat?", "Hva skjedde da pakken ble endret?"],
`Mål: forstå at symmetrisk kryptering krever en felles hemmelighet – og at moderne kryptering også oppdager endringer.

Hint til oppdrag 7: Passordet til AES-pakken er selv kryptert med et chiffer du kjenner fra øving 1. Når du har passordet, kan du dekryptere pakken i modulen.

Teknisk: Kryptolab bruker AES-256-GCM. Passordet gjøres om til en nøkkel med PBKDF2 (SHA-256, 150 000 runder) og tilfeldig salt. Pakken har formatet KL1.salt.iv.chiffertekst (Base64).

Å tenke over:
• Hva skjer hvis dere avtaler passordet i en chat som andre kan lese? Det er nøkkeldistribusjonsproblemet – neste øving viser løsningen.
• Endre ett tegn i chifferteksten og prøv å dekryptere. Hva skjer, og hvorfor er det nyttig?`);

  exercise(6, "Nøkkelutveksling (rollespill)", ["dh", "Modul 06 · Nøkkelutveksling"],
    ["Tre personer: Alice, Bob og Eva", "Alice og Bob velger hvert sitt hemmelige tall", "De sier bare p, g, A og B høyt – Eva noterer", "Alice og Bob regner ut hemmeligheten hver for seg", "Klarer Eva å finne den?"],
    ["Hvorfor blir Alice og Bob enige?", "Hvorfor klarer ikke Eva det med store tall?", "Hvor brukes dette i praksis?"],
`Mål: forstå at to parter kan bli enige om en hemmelig nøkkel uten å sende den – grunnlaget for HTTPS.

Rollespillet trenger tre personer: Alice og Bob regner, Eva lytter. Bare p, g, A og B sies høyt.

Hint til oppdrag 9: Bruk modulen til å regne ut den felles hemmeligheten med tallene i oppdraget. Bob regner A^b mod p.

Å tenke over:
• Hvorfor ender Alice og Bob på samme tall, selv om de regner i ulik rekkefølge?
• Hva må Eva finne ut for å regne ut hemmeligheten? Hvorfor er det lett med små tall, men praktisk umulig med tall på flere hundre sifre?
• Hvor brukes dette i dag? (HTTPS/TLS, VPN og meldingsapper. Moderne varianter bruker elliptiske kurver, og nyere nettlesere kombinerer det med post-kvantealgoritmen ML-KEM.)

Video: «Diffie-Hellman Key Exchange» (Art of the Problem) forklarer med fargeblanding.`);

  exercise(7, "Asymmetrisk kryptering (RSA) i par", ["rsa", "Modul 07 · Asymmetrisk (RSA)"],
    ["Begge lager et RSA-nøkkelpar", "Send den offentlige nøkkelen til partneren", "Krypter et hemmelig ord med partnerens nøkkel", "Send chifferteksten – partneren dekrypterer", "Prøv å dekryptere med feil nøkkel"],
    ["Hvorfor er det trygt å dele den offentlige nøkkelen?", "Hvorfor kan meldingen være maks ca. 190 byte?"],
`Mål: løse nøkkeldistribusjonsproblemet fra øving 5.

Gjennomføring: Send den offentlige nøkkelen og chifferteksten til partneren din via Teams, chat eller e-post. Det er helt trygt å dele den offentlige nøkkelen – også i en gruppechat.

Å tenke over:
• Hvorfor kan den offentlige nøkkelen deles med alle?
• Hvorfor brukes RSA i praksis bare til å sende en AES-nøkkel, mens AES krypterer selve dataene? (Prøv å kryptere en lang tekst og se hva som skjer.)

Bonusoppdrag: Send hverandre et hemmelig ord, og dekrypter partnerens ord.

Merk: Den private nøkkelen ligger bare i minnet. Laster du siden på nytt, må dere lage og sende nye nøkler.`);

  exercise(8, "Digital signatur", ["sig", "Modul 08 · Digital signatur"],
    ["Løs oppdrag 8: kontroller melding A og B", "Signer en egen melding", "Send melding, signatur og offentlig nøkkel til partneren", "Partneren endrer ett tegn og kontrollerer igjen"],
    ["Hva beviser en gyldig signatur?", "Hvorfor feilet melding A?", "Hvor bruker du signaturer i hverdagen?"],
`Mål: forstå autentisitet og integritet – hvem skrev meldingen, og er den endret?

Hint til oppdrag 8: Kontroller begge meldingene med samme offentlige nøkkel. Signaturen er laget for en bestemt tekst – passer den til teksten slik den står?

Å tenke over:
• Hva beviser en gyldig signatur?
• Hvor møter du digitale signaturer i hverdagen? (BankID, passnøkler, programvareoppdateringer, HTTPS-sertifikater.)
• Signaturen beviser bare hvem som eier nøkkelen. Hvordan vet du at den offentlige nøkkelen faktisk tilhører den personen den sier? Det er det sertifikatutstedere (CA) og BankID løser.

Teknisk: Kryptolab bruker ECDSA med kurven P-256 og SHA-256.`);

  exercise(9, "Passordstyrke", ["pw", "Modul 09 · Passordstyrke"],
    ["Test fire passord du finner på selv – aldri ditt ekte", "Sammenlign et kort, komplisert passord med en passordfrase", "Løs oppdrag 10", "Lag en passordfrase på fire–fem ord du kan huske"],
    ["Hva betyr mest – lengde eller spesialtegn?", "Hvorfor sier ikke kalkulatoren hele sannheten?"],
`Mål: kunne begrunne gode passordvalg.

Skriv aldri inn ekte passord på nettsider – heller ikke i Kryptolab, selv om ingenting sendes.

Hint til oppdrag 10: Prøv alle fire alternativene i kalkulatoren. Hva betyr mest – lengde eller spesialtegn?

Å tenke over:
• Hvorfor øker antall kombinasjoner så raskt med hvert ekstra tegn?
• Kalkulatoren regner bare på rå kraft. Angripere prøver først vanlige passord, ord og mønstre (som Sommer2025!) og lekkede passord. Hva betyr det for et passord som ser komplisert ut, men er vanlig?

Kalkulatoren antar 10 milliarder forsøk i sekundet mot en rask hash. Mot trege hashfunksjoner (bcrypt, Argon2) går det mange størrelsesordener saktere.`);

  // Oppdragsoversikt
  d.addSection("Oppdrag og avslutning");
  s = d.content("Oversikt: ti oppdrag i Kryptolab",
`Oversikt over de ti oppdragene i Kryptolab. Hvert oppdrag hører til en av øvingene, og hintene står i notatene til den øvingen.

Store og små bokstaver, mellomrom og tegnsetting spiller ingen rolle når appen sjekker svaret.

Fremgangen lagres i nettleseren. Poengsummen står øverst til høyre – ta gjerne et skjermbilde av den til loggen din. Knappen «Nullstill fremgang» starter på nytt.`);
  const ms = [["1", "Cæsar med kjent nøkkel"], ["2", "Cæsar med ukjent nøkkel"], ["3", "Frekvensanalyse"], ["4", "Vigenère"], ["5", "Er filen endret?"], ["6", "Ordbokangrep"], ["7", "AES-pakken"], ["8", "Ekte eller falsk signatur?"], ["9", "Diffie-Hellman"], ["10", "Sterkest passord"]];
  ms.forEach(([n, t], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.5 + col * 4.6, y = 1.25 + row * 0.72;
    s.addShape(d.p.ShapeType.roundRect, { x, y, w: 4.4, h: 0.6, rectRadius: 0.06, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: "Oppdrag " + n });
    s.addText(n.padStart(2, "0"), { x: x + 0.15, y, w: 0.6, h: 0.6, fontSize: 18, bold: true, fontFace: MONO, color: C.accent1, valign: "middle", isTextBox: true, margin: 0 });
    s.addText(t, { x: x + 0.85, y, w: 3.4, h: 0.6, fontSize: 15, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
  });

  // Uten datamaskin
  s = d.content("Uten datamaskin: krypteringslek og chifferhjul",
`Et alternativ uten skjerm.

Krypteringslek (NDLA): Klassen deles i grupper. Hver gruppe krypterer en selvvalgt tekst med en selvlaget nøkkel. Hver gruppe har en vennegruppe som får chifferteksten og nøkkelen, og en fiendegruppe som bare får chifferteksten og skal prøve å knekke den. NDLA foreslår poeng for å løse vennegruppas og fiendegruppas kode, og for at egen kode ikke ble knekket. Utskriftsark ligger i NDLA-artikkelen.

Chifferhjul: To sirkler av papp med alfabetet (29 bokstaver), festet med en splittbinders. Vri den indre sirkelen for å stille inn nøkkelen.

Å tenke over etterpå: Hvilke koder ble knekket, og hvorfor? Hva gjorde det lettere eller vanskeligere?`);
  d.grid(s, [
    { icon: I.users, title: "Krypteringslek (NDLA)", body: "Vennegruppe får nøkkelen, fiendegruppe prøver å knekke koden. Poeng for begge deler." },
    { icon: I.paper, title: "Chifferhjul", body: "To pappsirkler med alfabetet. Vri for å velge nøkkel – Cæsar uten skjerm." },
  ], { cols: 2, h: 2.4, card: { iconSize: 0.55, bodySize: 14, titleSize: 16 } });
  d.linkCard(s, 0.5, 3.9, 4.4, 0.85, { title: "NDLA: Krypteringslek", sub: "Oppgave med utskriftsark", url: G.NDLA + "krypteringslek/7ab7341df5" });
  d.linkCard(s, 5.1, 3.9, 4.4, 0.85, { title: "Kryptolab: lag substitusjonsnøkkel", sub: "Hjelp til leken", url: G.KLAB + "#freq" });

  // Refleksjon og vurdering
  s = d.content("Refleksjon",
`Refleksjonsspørsmålene oppsummerer hele temaet. Svar med egne ord og bruk eksempler fra det du gjorde i Kryptolab.

I arbeidsbok 5 står de samme spørsmålene, sammen med loggen for hver øving og en egenvurdering mot læringsmålene. Når refleksjonen er fylt ut, kan du laste ned alt som Word-dokument eller PDF.

Et godt svar forklarer ikke bare HVA, men også HVORFOR – for eksempel hvorfor frekvensanalyse virker, eller hva en signatur ikke beviser.`);
  d.grid(s, [
    { title: "Hvorfor holder ikke et stort nøkkelrom alene? Bruk frekvensanalyse som eksempel." },
    { title: "Forklar forskjellen på AES, RSA og SHA-256 for en som ikke har vært med." },
    { title: "Hva beviser en digital signatur – og hva beviser den ikke?" },
    { title: "Gi ett råd om passord, og begrunn det med det du så i laben." },
  ], { cols: 2, h: 3.75, card: { titleSize: 16 } });

  // Ressurser
  s = d.content("Flere verktøy og ressurser",
`Gratis verktøy for videre utforsking (engelsk):
• CyberChef (GCHQ): en «sveitsisk lommekniv» for koding, kryptering og hashing. Prøv «ROT13», «SHA2» og «AES Encrypt».
• CrypTool Online: mange chiffer og en Enigma-simulator.
• Cryptii: visuell koding og dekoding.

NDLA: Fagstoffet «Kryptering» og «Bruk av kryptering» oppsummerer teorien bak øvingene.`);
  d.linkGrid(s, [
    { title: "Kryptolab", sub: "Ni moduler og ti oppdrag", url: G.KLAB },
    { title: "NDLA: Kryptering", sub: "Fagstoff", url: G.NDLA + "kryptering/c26fa37af3" },
    { title: "NDLA: Bruk av kryptering", sub: "Fagstoff", url: G.NDLA + "bruk-av-kryptering/eddbbff199" },
    { title: "CyberChef", sub: "GCHQ · koding, kryptering, hashing", url: "https://gchq.github.io/CyberChef/" },
    { title: "CrypTool Online", sub: "Chiffer og Enigma-simulator", url: "https://www.cryptool.org/en/cto/" },
    { title: "Cryptii", sub: "Visuell koding og dekoding", url: "https://cryptii.com/" },
  ], { cols: 2, h: 3.75 });

  await d.save("/home/claude/out2/Datasikkerhet 5 - Kryptering, praktiske øvinger.pptx");
})();
