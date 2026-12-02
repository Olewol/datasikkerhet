const { Deck, iconPng } = require("./lib");
const fa = require("react-icons/fa6");

const THEME = {
  name: "Chiffer", headFontFace: "Calibri", bodyFontFace: "Calibri", kicker: "> DATASIKKERHET · VG1 IKM",
  colors: { dk1: "0F1F1A", lt1: "FFFFFF", dk2: "0B1F1A", lt2: "E8F3EF", accent1: "0F766E", accent2: "10B981", accent3: "34D399", accent4: "D97706", accent5: "4F46E5", accent6: "E11D48", hlink: "0F766E", folHlink: "4F46E5" },
};
const MONO = "Courier New";

(async () => {
  const d = new Deck(THEME, { title: "Kryptering" });
  const W = "FFFFFF";
  await d.loadIcons({ play: [fa.FaPlay, W], link: [fa.FaLink, W] });
  const I = {};
  for (const [k, ic] of Object.entries({ lock: fa.FaLock, unlock: fa.FaLockOpen, key: fa.FaKey, keys: fa.FaKeycdn, file: fa.FaFileLines, wifi: fa.FaWifi, hdd: fa.FaHardDrive, chat: fa.FaComments, globe: fa.FaGlobe, sign: fa.FaFileSignature, id: fa.FaIdCard, finger: fa.FaFingerprint, mail: fa.FaEnvelope, mailbox: fa.FaBoxArchive, hash: fa.FaHashtag, atom: fa.FaAtom, warn: fa.FaTriangleExclamation, eye: fa.FaEye, bug: fa.FaBug, scroll: fa.FaScroll, cog: fa.FaGear, bolt: fa.FaBolt, scale: fa.FaScaleBalanced, cert: fa.FaCertificate, user: fa.FaUser, server: fa.FaServer, clock: fa.FaHourglassHalf }))
    I[k] = await iconPng(ic, W);
  const C = d.C;

  d.addSection("Innledning");
  const t = d.titleSlide("Kryptering", "Hvordan vi holder data hemmelige – fra Cæsar til kvantedatamaskiner", I.lock,
`Denne presentasjonen handler om kryptering: historien, symmetrisk og asymmetrisk kryptering, hybridkryptering (slik HTTPS fungerer), hashing, kryptering i hverdagen, hva kryptering ikke beskytter mot, og post-kvantekryptografi. Du kan prøve alt i praksis i presentasjonen «Kryptering – praktiske øvinger» og i Kryptolab.

Et spørsmål å tenke på: Hvor mange ganger har du brukt kryptering i dag? Sannsynligvis hundrevis – hver gang du har åpnet en nettside med https, sendt en melding eller låst opp mobilen.`);
  t.addText("Khl Rod → Hei Ola", { x: 0.6, y: 4.45, w: 6, h: 0.45, fontSize: 16, fontFace: MONO, color: C.accent3, isTextBox: true, margin: 0, objectName: "Chifferpynt" });

  // Kompetansemål
  const G = require("./goals");
  d.goalsSlide([G.T9, G.T10, G.T12, G.P11], [
    "forklare klartekst, nøkkel, algoritme og chiffertekst",
    "skille mellom symmetrisk og asymmetrisk kryptering og hashing, med eksempler",
    "forklare hvordan HTTPS bruker begge typene kryptering",
    "vurdere hva kryptering beskytter mot – og hva den ikke beskytter mot",
    "drøfte for og mot bakdører i krypterte tjenester",
  ], G.GOALNOTE + `

Kobling til læreplanen: HTTPS, ende-til-ende-kryptering og diskkryptering handler om hvordan internett brukes til kommunikasjon og lagring (T9). Kryptering er et sentralt tiltak mot uønsket spredning av data (T12), og løsepengevirus viser at kryptering også kan være en trussel (T10). Diskusjonen om bakdører knytter teknologi og sikkerhet til åpne og demokratiske prosesser (P11).`);
  d.workbookSlide(4, G.BOOK(4), `Arbeidsboka hører til denne presentasjonen og kan brukes før, under og etter.

• Før: Skriv kort hva du kan fra før, og vurder deg selv mot læringsmålene på forrige lysbilde.
• Underveis: Skjemaer og sjekklister til aktivitetene, slik at du har notatene samlet ett sted.
• Etter: Refleksjonsspørsmål og en ny egenvurdering. Sammenlign med det du svarte før.

Svarene lagres automatisk i nettleseren din, og ingenting sendes noe sted. Når refleksjonsspørsmålene er besvart, kan du laste ned alt som Word-dokument eller skrive ut / lagre som PDF.

Arbeidsboka ligger på https://olewol.github.io/datasikkerhet/apper/arbeidsbok/?tema=4`);


  // Hva er kryptering
  let s = d.content("Hva er kryptering?",
`Kryptering gjør lesbar informasjon (klartekst) om til uleselig informasjon (chiffertekst) ved hjelp av en algoritme og en nøkkel. Bare den som har riktig nøkkel, kan gjøre chifferteksten om til klartekst igjen (dekryptering).

Tre sentrale begreper:
• Skjule informasjon – formålet er konfidensialitet (K-en i KIT).
• Krypteringsnøkkel – hemmeligheten som styrer hvordan algoritmen stokker om dataene. Algoritmen kan godt være kjent for alle; sikkerheten ligger i nøkkelen (Kerckhoffs' prinsipp).
• Mer enn hemmelighold – kryptografi brukes også til å sikre integritet (at ingen har endret noe) og autentisitet (at avsenderen er den den sier den er), f.eks. med digitale signaturer.

Eksempelet på lysbildet er et Cæsar-chiffer med nøkkel 3: Hver bokstav flyttes tre plasser fram i alfabetet. «Hei Ola» blir «Khl Rod».

Techquickie-videoen «Encryption as Fast As Possible» (2015) er en kort introduksjon på engelsk.`);
  const flow = [["Klartekst", "Hei Ola", C.background2, C.text1], ["Algoritme + nøkkel", "flytt 3 →", C.accent1, C.background1], ["Chiffertekst", "Khl Rod", C.text2, C.accent3]];
  flow.forEach(([h, code, fill, fc], i) => {
    const x = 0.5 + i * 3.15;
    s.addShape(d.p.ShapeType.roundRect, { x, y: 1.35, w: 2.7, h: 1.6, rectRadius: 0.08, fill: { color: fill }, line: { color: fill, width: 0 }, objectName: "Flyt " + h });
    s.addText([{ text: h, options: { fontSize: 14, bold: true, color: fc, breakLine: true } }, { text: code, options: { fontSize: 26, fontFace: MONO, bold: true, color: fc } }],
      { x: x + 0.2, y: 1.45, w: 2.3, h: 1.4, align: "center", valign: "middle", isTextBox: true, margin: 0 });
    if (i < 2) s.addText("→", { x: x + 2.7, y: 1.75, w: 0.45, h: 0.8, fontSize: 28, color: C.accent1, align: "center", valign: "middle", isTextBox: true, margin: 0 });
  });
  d.bullets(s, ["Formål: skjule informasjon for alle uten nøkkel (konfidensialitet)", "Algoritmen kan være kjent – hemmeligheten ligger i nøkkelen", "Brukes også til å bevise at noe ikke er endret, og hvem som sendte det"], 0.5, 3.25, 5.4, 1.8, { size: 14 });
  d.linkCard(s, 6.1, 3.3, 3.4, 0.85, { video: true, title: "Encryption as Fast As Possible", sub: "Techquickie · YouTube (2015)", url: "https://www.youtube.com/watch?v=dut9EnbFym0" });

  // Historie
  s = d.content("Kort historie: fra Cæsar til AES",
`Kort tidslinje:
• Cæsar-chifferet (ca. 50 f.Kr.): Julius Cæsar flyttet bokstavene i militære beskjeder. Kan knekkes på sekunder – med det engelske alfabetet finnes bare 25 mulige nøkler (28 med det norske).
• Enigma (1930–40-tallet): Tysklands krypteringsmaskin under andre verdenskrig. Ble knekt av polske matematikere og senere Alan Turing og teamet i Bletchley Park. Numberphile-videoen viser den lille svakheten som avslørte den: En bokstav ble aldri kryptert til seg selv.
• RSA (1977): et av de første offentlige asymmetriske systemene – grunnlaget for sikker handel på nett.
• AES (2001): dagens standard for symmetrisk kryptering. Brukes i Wi-Fi, diskkryptering, HTTPS og meldingsapper.
• 2024: NIST publiserer de første standardene for post-kvantekryptografi (mer om det senere).

Kryptering har alltid vært et kappløp mellom de som lager koder, og de som knekker dem.`);
  const tl = [["ca. 50 f.Kr.", "Cæsar-chifferet", "Flytt bokstavene"], ["1940-tallet", "Enigma", "Knekt i Bletchley Park"], ["1977", "RSA", "Offentlig nøkkel"], ["2001", "AES", "Dagens standard"], ["2024", "Post-kvante", "Nye NIST-standarder"]];
  s.addShape(d.p.ShapeType.line, { x: 0.8, y: 2.55, w: 8.4, h: 0, line: { color: C.accent1, width: 2 }, objectName: "Tidslinje" });
  tl.forEach(([yr, h, b], i) => {
    const x = 0.5 + i * 1.85;
    s.addShape(d.p.ShapeType.ellipse, { x: x + 0.62, y: 2.4, w: 0.3, h: 0.3, fill: { color: i === 4 ? C.accent2 : C.accent1 }, line: { color: C.background1, width: 2 } });
    s.addText(yr, { x, y: 1.75, w: 1.55, h: 0.5, fontSize: 14, bold: true, fontFace: MONO, color: C.accent1, align: "center", isTextBox: true, margin: 0 });
    s.addText([{ text: h, options: { bold: true, fontSize: 15, color: C.text1, breakLine: true } }, { text: b, options: { fontSize: 12, color: C.text1 } }],
      { x, y: 2.9, w: 1.55, h: 0.9, align: "center", valign: "top", isTextBox: true, margin: 0 });
  });
  s.addText("Kryptering har alltid vært et kappløp mellom de som lager koder og de som knekker dem.", { x: 5.1, y: 3.95, w: 4.4, h: 0.95, fontSize: 16, italic: true, color: C.accent1, valign: "middle", isTextBox: true, margin: 0, objectName: "Poeng" });
  d.linkCard(s, 0.5, 4.0, 4.4, 0.85, { video: true, title: "Flaw in the Enigma Code", sub: "Numberphile · YouTube", url: "https://www.youtube.com/watch?v=V4V2bpZlqx8" });

  // Prøv selv
  s = d.content("Prøv selv: knekk koden",
`Prøv selv:
1. Dekrypter meldingen. Den er kryptert med Cæsar-chiffer, nøkkel 3 – hver bokstav er flyttet tre plasser FRAM. For å dekryptere flytter du tre plasser TILBAKE: G blir D, D blir A, og så videre. Svaret er et ord du har hørt mange ganger i denne serien. Kryptolab-modulen «Cæsar-chiffer» kan sjekke svaret ditt.
2. Krypter navnet ditt med en nøkkel du velger, og gi det til en annen uten å si nøkkelen. Klarer de å knekke det?
3. Tenk over: Hvor mange mulige nøkler finnes? (25 med det engelske alfabetet, 28 med æ, ø og å.) Hvor lang tid tar det å prøve alle? Det kalles et brute force-angrep (rå kraft).

Til sammenligning: En AES-256-nøkkel har 2^256 mulige verdier – et tall med 78 sifre. Selv alle datamaskiner i verden ville brukt langt lenger tid enn universets alder på å prøve alle.

Et chifferhjul i papp gjør det lettere å flytte bokstavene for hånd – se presentasjonen med praktiske øvinger.`);
  s.addShape(d.p.ShapeType.roundRect, { x: 0.5, y: 1.3, w: 9.0, h: 1.3, rectRadius: 0.08, fill: { color: C.text2 }, line: { color: C.text2, width: 0 }, objectName: "Kodeboks" });
  s.addText("GDWDVLNNHUKHW", { x: 0.5, y: 1.3, w: 9.0, h: 1.3, fontSize: 44, bold: true, fontFace: MONO, color: C.accent3, align: "center", valign: "middle", isTextBox: true, margin: 0, charSpacing: 4, objectName: "Chiffertekst" });
  d.grid(s, [
    { icon: I.key, title: "1. Dekrypter", body: "Nøkkel: 3. Flytt hver bokstav tre plasser tilbake i alfabetet." },
    { icon: I.lock, title: "2. Lag din egen", body: "Krypter navnet ditt med en hemmelig nøkkel. Klarer sidemannen å knekke det?" },
    { icon: I.bolt, title: "3. Brute force", body: "Hvor mange nøkler finnes? Hvor lang tid tar det å prøve alle?" },
  ], { cols: 3, y: 2.85, h: 2.1, card: { iconLeft: true, iconSize: 0.5, bodySize: 13, titleSize: 15 } });

  // Symmetrisk
  d.addSection("To typer kryptering");
  s = d.content("Symmetrisk kryptering: én nøkkel",
`Symmetrisk kryptering:
• Samme nøkkel brukes både til å kryptere og dekryptere.
• Svært raskt – egnet for store mengder data.
• Vanligste algoritme i dag: AES.

Bruksområder:
• Kryptering av disker og filer: BitLocker (Windows), FileVault (Mac), mobilens lagring.
• Passordbeskyttede zip-filer.
• Wi-Fi (WPA2/WPA3).
• Selve datastrømmen i HTTPS og meldingsapper.

Problemet: Hvordan får du gitt nøkkelen til mottakeren på en trygg måte? Sender du den over internett, kan den bli fanget opp. Dette kalles nøkkeldistribusjonsproblemet – og det er det asymmetrisk kryptering løser.

Analogi: en vanlig dørnøkkel. Alle som skal inn, trenger en kopi – og jo flere kopier, jo større risiko.`);
  s.addShape(d.p.ShapeType.roundRect, { x: 0.5, y: 1.3, w: 4.3, h: 2.1, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: "Symmetrisk figur" });
  [[0.8, "Klartekst", I.file], [3.6, "Klartekst", I.file]].forEach(([x, l, ic]) => {
    s.addShape(d.p.ShapeType.ellipse, { x, y: 1.6, w: 0.75, h: 0.75, fill: { color: C.accent1 }, line: { color: C.accent1, width: 0 } });
    s.addImage({ data: ic, x: x + 0.2, y: 1.8, w: 0.35, h: 0.35 });
    s.addText(l, { x: x - 0.25, y: 2.45, w: 1.25, h: 0.3, fontSize: 12, color: C.text1, align: "center", isTextBox: true, margin: 0 });
  });
  s.addShape(d.p.ShapeType.ellipse, { x: 2.2, y: 1.6, w: 0.75, h: 0.75, fill: { color: C.text2 }, line: { color: C.text2, width: 0 } });
  s.addImage({ data: I.lock, x: 2.4, y: 1.8, w: 0.35, h: 0.35 });
  s.addText("Chiffertekst", { x: 1.95, y: 2.45, w: 1.25, h: 0.3, fontSize: 12, color: C.text1, align: "center", isTextBox: true, margin: 0 });
  s.addText("→", { x: 1.6, y: 1.65, w: 0.55, h: 0.6, fontSize: 22, color: C.accent1, align: "center", isTextBox: true, margin: 0 });
  s.addText("→", { x: 3.0, y: 1.65, w: 0.55, h: 0.6, fontSize: 22, color: C.accent1, align: "center", isTextBox: true, margin: 0 });
  s.addImage({ data: await iconPng(fa.FaKey, "D97706"), x: 1.75, y: 2.85, w: 0.3, h: 0.3 });
  s.addImage({ data: await iconPng(fa.FaKey, "D97706"), x: 3.15, y: 2.85, w: 0.3, h: 0.3 });
  s.addText("samme nøkkel", { x: 2.1, y: 2.85, w: 1.0, h: 0.3, fontSize: 11, color: C.accent4, bold: true, align: "center", isTextBox: true, margin: 0 });
  d.bullets(s, ["Samme nøkkel krypterer og dekrypterer", "Raskt – egnet for store datamengder", "Vanligste algoritme: AES"], 0.5, 3.6, 4.3, 1.4, { size: 14 });
  d.card(s, 5.1, 1.3, 4.4, 1.9, { icon: I.hdd, title: "Brukes til", body: ["Disk og filer: BitLocker, FileVault, mobilen", "Wi-Fi (WPA2/WPA3)", "Selve datastrømmen i HTTPS"], bodySize: 13, iconLeft: true, iconSize: 0.5 });
  d.card(s, 5.1, 3.4, 4.4, 1.6, { icon: I.warn, iconBg: C.accent6, title: "Problemet", body: "Hvordan gir du nøkkelen til mottakeren uten at noen fanger den opp?", bodySize: 14, iconLeft: true, iconSize: 0.5 });

  // Asymmetrisk
  s = d.content("Asymmetrisk kryptering: et nøkkelpar",
`Asymmetrisk kryptering (offentlig nøkkel-kryptering):

• Hver person eller tjeneste har et nøkkelpar som henger matematisk sammen.
• Den OFFENTLIGE nøkkelen kan deles med alle. Den PRIVATE nøkkelen holdes hemmelig.
• Det som krypteres med den offentlige nøkkelen, kan bare dekrypteres med den private.

Postkasse-analogien: Den offentlige nøkkelen er som innkastet i en postkasse – alle kan legge inn brev. Den private nøkkelen er nøkkelen til postkassen – bare eieren kan åpne og lese.

Omvendt bruk = digital signatur: Noe som «signeres» med den private nøkkelen, kan kontrolleres av alle med den offentlige. Det beviser hvem som sendte det, og at det ikke er endret. BankID og passnøkler bygger på dette.

Ulempe: mye tregere enn symmetrisk kryptering.

Videoer: «Asymmetric Encryption – Simply explained» (Simply Explained, 2017) og «Public Key Cryptography» (Computerphile).`);
  d.grid(s, [
    { icon: I.mailbox, title: "Offentlig nøkkel", body: "Som innkastet i en postkasse: alle kan legge inn – altså kryptere – en melding til deg." },
    { icon: I.key, iconBg: C.accent4, title: "Privat nøkkel", body: "Som nøkkelen til postkassen: bare du kan åpne og lese. Deles aldri." },
  ], { cols: 1, x: 0.5, w: 5.0, y: 1.3, h: 2.5, gap: 0.15, card: { iconLeft: true, iconSize: 0.55, bodySize: 14, titleSize: 16 } });
  s.addText([{ text: "Omvendt = digital signatur. ", options: { bold: true, color: C.accent1 } }, { text: "Signert med privat nøkkel, kontrollert med offentlig. Grunnlaget for BankID og passnøkler.", options: { color: C.text1 } }],
    { x: 0.5, y: 3.95, w: 5.0, h: 1.0, fontSize: 14, valign: "top", isTextBox: true, margin: 0, objectName: "Signatur" });
  d.linkGrid(s, [
    { video: true, title: "Asymmetric Encryption", sub: "Simply Explained · YouTube (2017)", url: "https://www.youtube.com/watch?v=AQDCe585Lnc" },
    { video: true, title: "Public Key Cryptography", sub: "Computerphile · YouTube (2014)", url: "https://www.youtube.com/watch?v=GSIDS_lvRv4" },
    { video: true, title: "Diffie-Hellman Key Exchange", sub: "Art of the Problem · YouTube", url: "https://www.youtube.com/watch?v=YEBfamv-_do" },
  ], { cols: 1, x: 5.8, w: 3.7, y: 1.3, ch: 1.08 });

  // Hybrid / HTTPS
  s = d.content("Best av begge: slik fungerer HTTPS",
`I praksis brukes begge typene sammen – hybridkryptering. Slik fungerer det forenklet når du åpner en https-side (TLS):

1. Nettleseren kobler til nettsiden og får nettsidens sertifikat med den offentlige nøkkelen.
2. Nettleseren sjekker at sertifikatet er utstedt av en sertifikatutsteder (CA) den stoler på, og at det gjelder riktig domene. Det er dette hengelåsen betyr.
3. Ved hjelp av asymmetrisk kryptografi (nøkkelutveksling, typisk Diffie-Hellman) blir nettleser og server enige om en hemmelig øktnøkkel – uten at den sendes i klartekst.
4. Resten av samtalen krypteres raskt med symmetrisk kryptering (AES) med øktnøkkelen.

Asymmetrisk løser nøkkelproblemet, symmetrisk gir fart. Det samme prinsippet brukes i meldingsapper og VPN.

Kuriositet: Løsepengeviruset WannaCry brukte nøyaktig samme hybridprinsipp for å kryptere ofrenes filer (se Computerphile-videoen i ressurslista).

Prøv selv: Klikk på hengelåsen i nettleseren på en nettside og se på sertifikatet. Hvem har utstedt det? Hvor lenge er det gyldig?`);
  const st = [["1", "Hent sertifikat", "Nettsidens offentlige nøkkel", I.cert], ["2", "Sjekk tillit", "Utstedt av en CA? Riktig domene?", I.scale], ["3", "Lag øktnøkkel", "Asymmetrisk nøkkelutveksling", I.key], ["4", "Krypter alt", "Symmetrisk (AES) – raskt", I.lock]];
  st.forEach(([n, h, b, ic], i) => {
    const x = 0.5 + i * 2.3;
    s.addShape(d.p.ShapeType.roundRect, { x, y: 1.35, w: 2.05, h: 2.55, rectRadius: 0.08, fill: { color: i < 3 ? C.background2 : C.text2 }, line: { color: i < 3 ? C.background2 : C.text2, width: 0 }, objectName: "Steg " + n });
    s.addShape(d.p.ShapeType.ellipse, { x: x + 0.2, y: 1.55, w: 0.6, h: 0.6, fill: { color: i === 2 ? C.accent4 : C.accent1 }, line: { color: C.accent1, width: 0 } });
    s.addImage({ data: ic, x: x + 0.35, y: 1.7, w: 0.3, h: 0.3 });
    s.addText(n, { x: x + 1.3, y: 1.5, w: 0.55, h: 0.65, fontSize: 30, bold: true, fontFace: MONO, color: i < 3 ? C.accent1 : C.accent3, align: "right", isTextBox: true, margin: 0 });
    s.addText([{ text: h, options: { bold: true, fontSize: 15, color: i < 3 ? C.text1 : C.background1, breakLine: true } }, { text: b, options: { fontSize: 13, color: i < 3 ? C.text1 : C.background1 } }],
      { x: x + 0.2, y: 2.35, w: 1.7, h: 1.45, valign: "top", isTextBox: true, margin: 0 });
    if (i < 3) s.addText("→", { x: x + 2.03, y: 2.3, w: 0.3, h: 0.5, fontSize: 18, color: C.accent1, align: "center", isTextBox: true, margin: 0 });
  });
  s.addText([{ text: "Asymmetrisk ", options: { bold: true, color: C.accent4 } }, { text: "løser nøkkelproblemet. ", options: { color: C.text1 } }, { text: "Symmetrisk ", options: { bold: true, color: C.accent1 } }, { text: "gir fart.", options: { color: C.text1 } }],
    { x: 0.5, y: 4.15, w: 9, h: 0.6, fontSize: 18, isTextBox: true, margin: 0, objectName: "Poeng" });

  // Hashing
  s = d.content("Hashing: et digitalt fingeravtrykk",
`Hashing er IKKE kryptering, men brukes sammen med det og forveksles ofte.

• En hashfunksjon gjør hvilken som helst mengde data om til et kort «fingeravtrykk» med fast lengde (f.eks. gir SHA-256 64 heksadesimale tegn).
• Det er en enveisfunksjon: Du kan ikke regne deg tilbake fra hashen til originalen. Det finnes ingen nøkkel.
• Endrer du ett tegn, blir hashen helt annerledes (skredeffekten). Se eksempelet: «Hei» og «hei» gir helt ulike verdier.

Bruksområder:
• Passordlagring: Seriøse tjenester lagrer ikke passordet ditt, bare en hash av det (helst med salt og en treg algoritme som bcrypt eller Argon2). Når du logger inn, hashes det du skriver, og resultatet sammenlignes.
• Integritet (I-en i KIT): Ved nedlasting av programmer oppgis ofte en SHA-256-sum, så du kan sjekke at filen ikke er endret.
• Digitale signaturer signerer egentlig hashen av dokumentet.

Hashverdiene på lysbildet er de første 16 tegnene av SHA-256 for «Hei» og «hei» (UTF-8). Du kan prøve selv i Kryptolab-modulen «Hashing» eller i PowerShell med Get-FileHash.`);
  const crypto = require("crypto");
  const hh = (x) => crypto.createHash("sha256").update(x, "utf8").digest("hex").slice(0, 16) + "…";
  [["Hei", hh("Hei")], ["hei", hh("hei")]].forEach(([inp, out], i) => {
    const y = 1.35 + i * 1.0;
    s.addShape(d.p.ShapeType.roundRect, { x: 0.5, y, w: 1.4, h: 0.75, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2, width: 0 } });
    s.addText(inp, { x: 0.5, y, w: 1.4, h: 0.75, fontSize: 22, bold: true, fontFace: MONO, color: C.text1, align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addText("SHA-256 →", { x: 2.0, y, w: 1.4, h: 0.75, fontSize: 13, bold: true, color: C.accent1, align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addShape(d.p.ShapeType.roundRect, { x: 3.5, y, w: 6.0, h: 0.75, rectRadius: 0.08, fill: { color: C.text2 }, line: { color: C.text2, width: 0 } });
    s.addText(out, { x: 3.5, y, w: 6.0, h: 0.75, fontSize: 22, fontFace: MONO, color: C.accent3, align: "center", valign: "middle", isTextBox: true, margin: 0, objectName: "Hash" });
  });
  d.grid(s, [
    { icon: I.hash, title: "Enveis", body: "Kan ikke regnes tilbake. Ingen nøkkel." },
    { icon: I.finger, title: "Passordlagring", body: "Tjenester lagrer hashen, ikke passordet." },
    { icon: I.file, title: "Integritet", body: "Sjekk at en fil ikke er endret." },
  ], { cols: 3, y: 3.45, h: 1.5, card: { iconLeft: true, iconSize: 0.5, bodySize: 13, titleSize: 15 } });

  // Hverdag
  d.addSection("Kryptering i praksis");
  s = d.content("Kryptering i hverdagen",
`Kryptering er overalt – stort sett uten at vi merker det.

• HTTPS: hengelåsen i nettleseren. Nesten all nettrafikk er i dag kryptert.
• Ende-til-ende-kryptering (E2EE): Bare avsender og mottaker kan lese – ikke engang selskapet som driver tjenesten. Signal, WhatsApp, iMessage og Messenger (standard for private samtaler siden slutten av 2023) bruker E2EE. Vanlig e-post og vanlige SMS er IKKE ende-til-ende-kryptert.
• Diskkryptering: Mobiler er kryptert som standard når du har skjermlås. På PC: BitLocker/enhetskryptering (Windows) og FileVault (Mac). Uten dette kan en tyv lese disken ved å koble den til en annen maskin.
• Wi-Fi: WPA2/WPA3 krypterer trafikken mellom enheten og ruteren. Åpne nett på kafeer er ofte ukryptert – men HTTPS beskytter fortsatt innholdet.
• BankID og passnøkler bygger på asymmetrisk kryptografi og digitale signaturer.

Å tenke over: Hvilke av appene du bruker, har ende-til-ende-kryptering? Hvordan kan du sjekke det?`);
  d.grid(s, [
    { icon: I.globe, title: "HTTPS", body: "Hengelåsen: trafikken mellom deg og nettsiden er kryptert." },
    { icon: I.chat, title: "Ende-til-ende", body: "Signal, WhatsApp, iMessage: bare du og mottakeren kan lese." },
    { icon: I.hdd, title: "Disk-kryptering", body: "Mobilen (med skjermlås), BitLocker og FileVault." },
    { icon: I.wifi, title: "Wi-Fi", body: "WPA2/WPA3 krypterer trafikken til ruteren." },
    { icon: I.id, title: "BankID og passnøkler", body: "Digitale signaturer med nøkkelpar." },
    { icon: I.mail, iconBg: C.accent6, title: "Ikke kryptert", body: "Vanlig e-post og SMS er ikke ende-til-ende-kryptert." },
  ], { cols: 3, h: 3.75, card: { iconLeft: true, iconSize: 0.5, bodySize: 13, titleSize: 15 } });

  // Hva det ikke beskytter
  s = d.content("Det kryptering IKKE beskytter mot",
`Viktig for å unngå falsk trygghet:

• Hengelåsen betyr ikke at siden er trygg. Den betyr bare at forbindelsen er kryptert. Svindlere bruker gratis sertifikater, så phishingsider har ofte hengelås. Sjekk domenenavnet!
• Metadata: Selv om innholdet er kryptert, kan det være synlig hvem du snakker med, når, hvor ofte og hvor du er.
• Skadevare på enheten: Er mobilen eller PC-en infisert (f.eks. med spionvare eller tastelogger), kan angriperen lese det du skriver før det krypteres og etter at det dekrypteres.
• Svake passord: Krypteringen er aldri sterkere enn passordet eller nøkkelen som beskytter den. En kryptert zip-fil med passordet «1234» knekkes på sekunder.
• Kryptering brukt mot deg: Løsepengevirus bruker sterk kryptering til å låse filene dine. Uten backup kan du ikke få dem tilbake.`);
  d.grid(s, [
    { icon: I.lock, iconBg: C.accent6, title: "Hengelås ≠ trygg side", body: "Phishingsider har også HTTPS. Sjekk domenenavnet." },
    { icon: I.eye, iconBg: C.accent6, title: "Metadata", body: "Hvem, når, hvor ofte og hvor – kan fortsatt være synlig." },
    { icon: I.bug, iconBg: C.accent6, title: "Skadevare på enheten", body: "Spionvare leser før kryptering og etter dekryptering." },
    { icon: I.key, iconBg: C.accent6, title: "Svake passord", body: "Kryptering er aldri sterkere enn passordet som beskytter nøkkelen." },
    { icon: I.warn, iconBg: C.accent6, title: "Løsepengevirus", body: "Kriminelle bruker sterk kryptering mot deg. Backup redder deg." },
  ], { cols: 3, h: 3.75, card: { iconLeft: true, iconSize: 0.5, bodySize: 13, titleSize: 15 } });

  // Kvante
  s = d.content("Kvantedatamaskiner og post-kvantekryptografi",
`Fremtiden – og hvorfor dette allerede er aktuelt:

• En stor nok kvantedatamaskin vil med Shors algoritme kunne knekke dagens asymmetriske kryptering (RSA og elliptiske kurver). Symmetrisk kryptering som AES-256 regnes fortsatt som trygg.
• Slike maskiner finnes ikke ennå, men trusselen kalles «høst nå, dekrypter senere»: Noen kan lagre kryptert trafikk i dag og dekryptere den om 10–15 år. Hemmeligheter som skal holde lenge, må derfor beskyttes nå.
• 13. august 2024 publiserte NIST de tre første standardene for post-kvantekryptografi: FIPS 203 (ML-KEM, for nøkkelutveksling/kryptering), FIPS 204 (ML-DSA, digitale signaturer) og FIPS 205 (SLH-DSA, signaturer).
• I mars 2025 valgte NIST algoritmen HQC som reserve for ML-KEM, basert på annen matematikk. Ferdig standard ventes i 2027.
• Store nettlesere og meldingsapper har allerede begynt å bruke post-kvante-nøkkelutveksling i kombinasjon med klassisk kryptografi.

Videoer: MinutePhysics «How Quantum Computers Break Encryption | Shor's Algorithm Explained» (2019). Vil du gå dypere: Veritasium «What makes quantum computers SO powerful?» (2023).`);
  d.grid(s, [
    { icon: I.atom, title: "Trusselen", body: "Shors algoritme kan knekke RSA og elliptiske kurver. AES-256 regnes som trygg." },
    { icon: I.clock, title: "«Høst nå, dekrypter senere»", body: "Trafikk lagret i dag kan dekrypteres når kvantemaskinene kommer." },
    { icon: I.scroll, title: "Nye standarder", body: "NIST: FIPS 203, 204 og 205 (aug. 2024). HQC valgt som reserve (mars 2025)." },
  ], { cols: 3, h: 2.6, card: { iconSize: 0.55, bodySize: 13, titleSize: 15 } });
  d.linkGrid(s, [
    { video: true, title: "How Quantum Computers Break Encryption", sub: "MinutePhysics · YouTube (2019)", url: "https://www.youtube.com/watch?v=lvTqbM5Dq4Q" },
    { title: "NIST: Post-Quantum Cryptography", sub: "Status for standardiseringen", url: "https://csrc.nist.gov/pqc-standardization" },
  ], { cols: 2, y: 4.1, ch: 0.85 });

  // Praktisk: Kryptolab
  s = d.content("Prøv det i praksis: Kryptolab",
`Kryptolab er en nettapp der du kan prøve alt fra Cæsar-chiffer til ekte AES, RSA og digitale signaturer i nettleseren. Ingenting sendes noe sted. Appen har ti oppdrag med automatisk retting, og fremgangen lagres i nettleseren din.

Kryptolab ligger på https://olewol.github.io/datasikkerhet/apper/kryptolab/. Den må åpnes via https for at de moderne modulene skal virke – ikke direkte fra en lokal fil.

Presentasjonen «Kryptering – praktiske øvinger» går gjennom modulene én for én.`);
  d.grid(s, [
    { icon: I.scroll, title: "Klassisk", body: "Cæsar, frekvensanalyse og Vigenère" },
    { icon: I.hash, title: "Hashing", body: "Integritet og ordbokangrep" },
    { icon: I.lock, title: "AES og RSA", body: "Send krypterte meldinger i par" },
    { icon: I.sign, title: "Signatur", body: "Avslør en falsk melding" },
  ], { cols: 2, x: 0.5, w: 5.2, h: 2.6, card: { iconLeft: true, iconSize: 0.5, bodySize: 13, titleSize: 15 } });
  d.linkCard(s, 6.0, 1.25, 3.5, 1.1, { title: "Åpne Kryptolab", sub: "10 oppdrag med poeng", url: G.KLAB, size: 16 });
  d.card(s, 6.0, 2.55, 3.5, 1.3, { icon: I.user, title: "Gjøres i par", body: "RSA og signatur krever en partner.", bodySize: 13, iconLeft: true, iconSize: 0.45 });
  s.addText("Ingenting sendes noe sted – all kryptografi skjer i nettleseren.", { x: 0.5, y: 4.1, w: 9, h: 0.5, fontSize: 15, italic: true, color: C.accent1, isTextBox: true, margin: 0 });

  // Diskusjon
  d.addSection("Oppgaver");
  s = d.content("Oppgaver og diskusjon",
`Oppgaver og spørsmål til diskusjon:

1. Sjekk sertifikatet: Klikk på hengelåsen på tre nettsider (f.eks. nrk.no, skolens nettside, en nettbutikk). Hvem har utstedt sertifikatene? Hvor lenge er de gyldige?
2. Er PC-en din kryptert? Windows: Innstillinger → Personvern og sikkerhet → Enhetskryptering (eller søk etter BitLocker). Mac: Innstillinger → Personvern og sikkerhet → FileVault.
3. Bakdører: Myndigheter i flere land, også i EU, har diskutert om meldingstjenester bør kunne skanne innhold eller gi politiet tilgang for å bekjempe alvorlig kriminalitet. Argumenter for: hjelpe politiet å etterforske overgrep og terror. Argumenter mot: En bakdør kan også misbrukes av kriminelle og fremmede stater, og svekker sikkerheten for alle. Prøv å formulere de beste argumentene for begge sider før du tar stilling selv.
4. Kobling til skadevare: Hvorfor er kryptering både et forsvarsverktøy og et våpen?

Arbeidsboka har et skjema for oppgavene og argumentene om bakdører.`);
  d.grid(s, [
    { icon: I.cert, title: "1. Sjekk sertifikatet", body: "Klikk på hengelåsen på tre nettsider. Hvem har utstedt sertifikatet?" },
    { icon: I.hdd, title: "2. Er PC-en kryptert?", body: "Se etter BitLocker / enhetskryptering eller FileVault." },
    { icon: I.scale, title: "3. Bakdør for politiet?", body: "Argumenter for og mot at meldingsapper gir myndighetene tilgang." },
    { icon: I.bug, title: "4. Forsvar og våpen", body: "Hvorfor er kryptering både et forsvarsverktøy og et våpen?" },
  ], { cols: 2, h: 3.75, card: { iconLeft: true, iconSize: 0.55, bodySize: 14, titleSize: 16 } });

  // NDLA og interaktive verktøy
  d.addSection("Ressurser");
  s = d.content("NDLA og andre interaktive verktøy",
`NDLA, Teknologiforståelse (IM-IKM vg1), emnet Datasikkerhet:
• «Kryptering» og «Bruk av kryptering»: fagstoff om temaene i presentasjonen.
• «Krypteringslek»: en gruppelek der hver gruppe krypterer en tekst med egen nøkkel, gir nøkkelen til en vennegruppe og prøver å knekke koden til en fiendegruppe. Kryptolab-modulen «Frekvensanalyse» kan lage tilfeldige nøkler og hjelpe med å knekke koden.
• «The Imitation Game» + «Oppgaver til The Imitation Game»: filmen om Alan Turing og Enigma.

Andre gratis verktøy (engelsk):
• CyberChef (britiske GCHQ): en «sveitsisk lommekniv» for koding, kryptering og hashing. Mye brukt av sikkerhetsfolk.
• CrypTool Online: mange klassiske og moderne chiffer, blant annet en Enigma-simulator.
• Cryptii: enkel, visuell koding og dekoding (Cæsar, Enigma, Base64 m.m.).`);
  d.linkGrid(s, [
    { title: "Kryptering", sub: "NDLA · fagstoff", url: G.NDLA + "kryptering/c26fa37af3" },
    { title: "Bruk av kryptering", sub: "NDLA · fagstoff", url: G.NDLA + "bruk-av-kryptering/eddbbff199" },
    { title: "Krypteringslek", sub: "NDLA · gruppeoppgave", url: G.NDLA + "krypteringslek/7ab7341df5" },
    { title: "Oppgaver til «The Imitation Game»", sub: "NDLA · oppgave", url: G.NDLA + "oppgaver-til-the-imitation-game/32680f15d5" },
    { title: "CyberChef", sub: "GCHQ · koding, kryptering, hashing", url: "https://gchq.github.io/CyberChef/" },
    { title: "CrypTool Online", sub: "Chiffer og Enigma-simulator", url: "https://www.cryptool.org/en/cto/" },
    { title: "Cryptii", sub: "Visuell koding og dekoding", url: "https://cryptii.com/" },
    { title: "Kryptolab", sub: "Ni moduler og ti oppdrag", url: G.KLAB },
  ], { cols: 2, h: 3.85, ch: 0.8 });

  // Videoer
  s = d.content("Videoer",
`Alle kortene er klikkbare i lysbildefremvisningen. Videoene er på engelsk – slå på teksting ved behov.

En naturlig rekkefølge: Techquickie (kort intro) → Simply Explained (asymmetrisk) → Art of the Problem (nøkkelutveksling, visuelt) → Computerphile (mer i dybden) → MinutePhysics (kvante).`);
  d.linkGrid(s, [
    { video: true, title: "Encryption as Fast As Possible", sub: "Techquickie (2015)", url: "https://www.youtube.com/watch?v=dut9EnbFym0" },
    { video: true, title: "Asymmetric Encryption", sub: "Simply Explained (2017)", url: "https://www.youtube.com/watch?v=AQDCe585Lnc" },
    { video: true, title: "Diffie-Hellman Key Exchange", sub: "Art of the Problem (2012)", url: "https://www.youtube.com/watch?v=YEBfamv-_do" },
    { video: true, title: "Public Key Cryptography", sub: "Computerphile (2014)", url: "https://www.youtube.com/watch?v=GSIDS_lvRv4" },
    { video: true, title: "How Quantum Computers Break Encryption", sub: "MinutePhysics (2019)", url: "https://www.youtube.com/watch?v=lvTqbM5Dq4Q" },
    { video: true, title: "How WanaCrypt Encrypts Your Files", sub: "Computerphile (2017)", url: "https://www.youtube.com/watch?v=pLluFxHrc30" },
    { video: true, title: "Flaw in the Enigma Code", sub: "Numberphile (2013)", url: "https://www.youtube.com/watch?v=V4V2bpZlqx8" },
    { title: "NIST post-kvantekryptografi", sub: "csrc.nist.gov", url: "https://csrc.nist.gov/pqc-standardization" },
  ], { cols: 2, h: 3.85, ch: 0.8 });

  await d.save("/home/claude/out2/Datasikkerhet 4 - Kryptering.pptx");
})();
