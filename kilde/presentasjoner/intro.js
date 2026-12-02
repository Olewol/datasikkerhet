const { Deck, iconPng } = require("./lib");
const fa = require("react-icons/fa6");

const THEME = {
  name: "Digital identitet", headFontFace: "Calibri", bodyFontFace: "Calibri", kicker: "DATASIKKERHET · VG1 IKM",
  colors: { dk1: "1E1B3A", lt1: "FFFFFF", dk2: "1E1B4B", lt2: "EEF0FB", accent1: "4F46E5", accent2: "0891B2", accent3: "22D3EE", accent4: "F59E0B", accent5: "10B981", accent6: "E11D48", hlink: "4F46E5", folHlink: "7C3AED" },
};

(async () => {
  const d = new Deck(THEME, { title: "Datasikkerhet – kontoer, passord og sporing" });
  const W = "FFFFFF";
  await d.loadIcons({ play: [fa.FaPlay, W], link: [fa.FaLink, W] });
  const I = {};
  for (const [k, ic] of Object.entries({ key: fa.FaKey, phone: fa.FaMobileScreen, finger: fa.FaFingerprint, lock: fa.FaLock, pen: fa.FaPenToSquare, server: fa.FaServer, cookie: fa.FaCookieBite, id: fa.FaIdCard, globe: fa.FaGlobe, user: fa.FaUserSecret, loc: fa.FaLocationDot, eye: fa.FaEye, shield: fa.FaShieldHalved, vault: fa.FaVault, mask: fa.FaMasksTheater, robot: fa.FaRobot, sms: fa.FaCommentSms, mail: fa.FaEnvelope }))
    I[k] = await iconPng(ic, W);
  const C = d.C;

  // 1 Tittel
  d.addSection("Innledning");
  d.titleSlide("Datasikkerhet", "Kontoer, passord, svindel – og hvordan vi spores på nett", I.shield,
`Denne presentasjonen handler om kontoene du bruker hver dag: hvordan de blir angrepet, hvordan du beskytter dem, og hvordan du blir sporet på nett. Målet er at du sitter igjen med minst ett konkret grep du kan gjøre på egne kontoer, for eksempel å slå på totrinnsbekreftelse eller ta i bruk en passordbehandler.

Skadelig programvare, grunnprinsipper og kryptering har egne presentasjoner i samme serie.

Et spørsmål å tenke på før du starter: Hvor mange kontoer tror du at du har? Tell med spill, skole, sosiale medier, nettbutikker og apper. De fleste kommer langt høyere enn de gjettet.`);

  // 2 Kompetansemål
  const G = require("./goals");
  let s = d.goalsSlide([G.T10, G.T11, G.T12, G.P7], [
    "forklare de tre autentiseringsfaktorene og hvorfor totrinnsbekreftelse beskytter",
    "lage og vurdere passord etter dagens anbefalinger – og bruke passordbehandler",
    "kjenne igjen varseltegn på svindel, også når KI brukes",
    "forklare KIT-modellen med egne eksempler",
    "beskrive hvordan du spores på nett, og velge tiltak som begrenser det",
  ], G.GOALNOTE + `

Kobling til læreplanen: Kontosikkerhet og svindel handler om digitale trusler og sårbarheter (T10) og tiltak mot uønsket spredning av data (T12). Sporing og informasjonskapsler handler om personopplysninger og regelverk (T11). Svindel og deepfakes krever kildekritikk (P7).`);
  d.workbookSlide(1, G.BOOK(1), `Arbeidsboka hører til denne presentasjonen og kan brukes før, under og etter.

• Før: Skriv kort hva du kan fra før, og vurder deg selv mot læringsmålene på forrige lysbilde.
• Underveis: Skjemaer og sjekklister til aktivitetene, slik at du har notatene samlet ett sted.
• Etter: Refleksjonsspørsmål og en ny egenvurdering. Sammenlign med det du svarte før.

Svarene lagres automatisk i nettleseren din, og ingenting sendes noe sted. Når refleksjonsspørsmålene er besvart, kan du laste ned alt som Word-dokument eller skrive ut / lagre som PDF.

Arbeidsboka ligger på https://olewol.github.io/datasikkerhet/apper/arbeidsbok/?tema=1`);


  // 3 Svindlernes oppskrift
  s = d.content("Svindlernes oppskrift",
`Mark Rober-videoen viser hvordan telefonsvindlere jobber. Se etter hvordan de bygger opp svindelen.

De samme knepene går igjen i nesten all svindel:
• De skaper hastverk og frykt («kontoen din er sperret», «du har fått en refusjon»).
• De utgir seg for å være en autoritet (bank, Microsoft, myndigheter).
• De får offeret til å gjøre jobben selv – installere fjernstyringsprogram, lese opp koder eller kjøpe gavekort.
• Pengene kan ikke spores eller hentes tilbake (gavekort, krypto).

Videoen er fra 2021, men oppskriften er den samme i dag. Neste lysbilde viser hvordan KI gjør svindelen vanskeligere å avsløre.

NDLA har fagstoff om phishing og identitetstyveri – lenkene står på lysbildet.`);
  d.bullets(s, [
    { h: "Fire knep som går igjen" },
    "Skap hastverk og frykt – «kontoen din blir sperret i dag»",
    "Utgi deg for å være en autoritet: bank, politi, Microsoft",
    "Få offeret til å gjøre jobben: installere programmer, gi koder, kjøpe gavekort",
    "Bruk betalingsmåter som ikke kan spores tilbake",
  ], 0.5, 1.25, 4.7, 3.0);
  d.linkGrid(s, [
    { video: true, title: "Glitterbomb Trap Catches Phone Scammer", sub: "Mark Rober · YouTube (2021)", url: "https://www.youtube.com/watch?v=VrKW58MS12g" },
    { title: "NDLA: Phishing – nettfisking", sub: "Fagstoff, Teknologiforståelse", url: G.NDLA + "phishing---nettfisking/7b385ab16f" },
    { title: "NDLA: Identitetstyveri", sub: "Fagstoff, Teknologiforståelse", url: G.NDLA + "identitetstyveri/a1b7cfc0f1" },
  ], { cols: 1, x: 5.5, w: 4.0, y: 1.25, ch: 0.85 });

  // 4 Nye svindelmetoder
  s = d.content("Svindel med KI: vanskeligere å avsløre",
`Før kunne man ofte avsløre svindel på dårlig norsk og skrivefeil. Det rådet holder ikke lenger.

Kjent eksempel (Arup, 2024): En ansatt i ingeniørselskapet Arups kontor i Hongkong ble med i et videomøte der «finansdirektøren» og flere kollegaer deltok. Alle var KI-genererte deepfakes. Den ansatte gjorde 15 overføringer på til sammen rundt 25 millioner dollar (200 mill. HK-dollar) før svindelen ble oppdaget.

Dette kan du gjøre:
• Husk at stemme og video kan forfalskes. Noen familier avtaler et «kodeord» som brukes hvis noen ringer og ber om penger.
• Ring tilbake på et nummer du selv finner – aldri det som står i meldingen.
• Vær ekstra varsom med QR-koder (quishing). De brukes i stedet for lenker fordi de er vanskeligere å sjekke.

Har du fått en SMS om en «pakke som venter» eller en «ubetalt bompengeregning»? Det er noen av de vanligste svindelmeldingene i Norge.`);
  d.grid(s, [
    { icon: I.robot, title: "Perfekt norsk", body: "KI skriver feilfrie meldinger. Skrivefeil er ikke lenger et godt varseltegn." },
    { icon: I.phone, title: "Klonede stemmer", body: "Et kort lydopptak kan holde for å etterligne en stemme i telefonen." },
    { icon: I.mask, title: "Deepfake-video", body: "Arup tapte rundt 25 mill. dollar etter et falskt videomøte med «sjefen» (2024)." },
    { icon: I.sms, title: "SMS og QR-koder", body: "«Pakke venter», «ubetalt bom» og QR-koder som leder til falske sider." },
  ], { cols: 4, h: 3.0, card: { bodySize: 14 } });
  s.addText("Beste råd: Ring tilbake på et nummer du har funnet selv – aldri det som står i meldingen.", { x: 0.5, y: 4.45, w: 9, h: 0.55, fontSize: 16, bold: true, color: C.accent1, isTextBox: true, margin: 0, objectName: "Poeng" });
  d.source(s, "Kilde: CNN / Fortune (mai 2024) om Arup-saken", "https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/");

  // 5 Seksjon
  d.addSection("Autentisering");
  d.sectionSlide(1, "Autentisering", "Hvordan beviser du at du er deg?",
`Autentisering betyr å bevise hvem du er overfor et system. Tenk gjennom en vanlig dag: Hvor mange ganger logger du inn, og på hvilke måter? Feide, BankID, Face ID, PIN på mobilen, passord i spill og Vipps er alle eksempler.`);

  // 6 Tre faktorer
  s = d.content("Tre måter å bevise hvem du er",
`De tre autentiseringsfaktorene:
1. Noe du VET – passord, PIN, svar på sikkerhetsspørsmål.
2. Noe du HAR – mobilen, BankID-appen, en kodebrikke, en sikkerhetsnøkkel (f.eks. YubiKey).
3. Noe du ER – fingeravtrykk, ansikt (biometri).

Flerfaktorautentisering (MFA / totrinnsbekreftelse) betyr at du bruker minst to av de tre KATEGORIENE. To passord er ikke to faktorer.

Å tenke over:
• Hvilke av metodene bruker du selv?
• Hvorfor er vanlige passord som «123456» så farlige? Lister over de mest brukte passordene publiseres jevnlig, og angripere prøver dem først.
• Fingeravtrykk og ansiktsgjenkjenning – bra eller dårlig? Fordel: kan ikke glemmes og er raskt. Ulempe: kan ikke byttes hvis det lekker, og noen kan tvinge deg til å låse opp. På mobilen lagres biometrien lokalt i en egen sikker brikke, ikke hos Apple eller Google.`);
  d.grid(s, [
    { icon: I.key, title: "Noe du VET", body: ["Passord og passordfraser", "PIN-kode", "Sikkerhetsspørsmål"] },
    { icon: I.phone, title: "Noe du HAR", body: ["Mobil med BankID eller kodeapp", "Kodebrikke", "Sikkerhetsnøkkel (USB/NFC)"] },
    { icon: I.finger, title: "Noe du ER", body: ["Fingeravtrykk", "Ansiktsgjenkjenning", "(Stemme, iris)"] },
  ], { cols: 3, h: 2.75, card: { bodySize: 14, titleSize: 17 } });
  s.addText("Totrinnsbekreftelse = minst to forskjellige kategorier", { x: 0.5, y: 4.3, w: 9, h: 0.6, fontSize: 16, bold: true, color: C.accent1, align: "center", isTextBox: true, margin: 0, objectName: "Poeng" });

  // 7 Gammelt vs nytt
  s = d.content("Passordråd: dette har endret seg",
`Det gamle rådet om å «bytte passord med jevne mellomrom» er ikke lenger anbefalt.

Den amerikanske standarden NIST SP 800-63B-4 (endelig versjon juli 2025), som mange land og virksomheter følger, sier at tjenester IKKE skal kreve periodiske passordbytter. Bytte skal skje når det er tegn på at passordet er lekket. Standarden sier også at tjenester ikke skal stille krav om spesialtegn og tallkombinasjoner, men heller sjekke nye passord mot lister over lekkede og vanlige passord.

Hvorfor? Når folk tvinges til å bytte ofte, ender de opp med Sommer2025! → Høst2025! – forutsigbart og svakt.

Det som faktisk virker:
• Lengde slår kompleksitet: en passordfrase på fire–fem tilfeldige ord er både sterkere og lettere å huske.
• Unikt passord på hver tjeneste – ellers kan én lekkasje åpne alle kontoene dine (credential stuffing).
• En passordbehandler (Bitwarden, 1Password, iCloud-nøkkelring, Google Passordbehandler) husker for deg.
• Å skrive passord på en lapp hjemme er bedre enn å gjenbruke ett passord – men passordbehandler er best.`);
  const colW = 4.35;
  [["Gamle råd", C.accent6, ["Bytt passord hver 3. måned", "Krav om tall, store bokstaver og spesialtegn", "Kort og komplisert: P@ss0rd!", "Ett «sterkt» passord du kan huske"]],
   ["Nye råd (NIST 2025)", C.accent5, ["Bytt bare ved mistanke om lekkasje", "Lengde slår kompleksitet: bruk passordfraser", "Eksempel: hoppe-blå-kaffe-turnsko", "Unikt passord overalt – med passordbehandler"]]]
    .forEach(([h, col, items], i) => {
      const x = 0.5 + i * (colW + 0.3);
      s.addShape(d.p.ShapeType.roundRect, { x, y: 1.25, w: colW, h: 3.75, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: "Kolonne " + h });
      s.addShape(d.p.ShapeType.roundRect, { x: x + 0.2, y: 1.42, w: 1.9, h: 0.42, rectRadius: 0.21, fill: { color: col }, line: { color: col, width: 0 }, objectName: "Merkelapp" });
      s.addText(h, { x: x + 0.2, y: 1.42, w: 1.9, h: 0.42, fontSize: 13, bold: true, color: C.background1, align: "center", valign: "middle", isTextBox: true, margin: 0, objectName: "Merkelapptekst" });
      d.bullets(s, items, x + 0.25, 2.05, colW - 0.5, 2.85, { size: 15 });
    });
  d.source(s, "Kilde: NIST SP 800-63B-4, juli 2025", "https://csrc.nist.gov/pubs/sp/800/63/b/4/final");

  // 8 Totrinn-stigen
  s = d.content("Totrinnsbekreftelse – ikke alle er like sterke",
`Totrinnsbekreftelse er det enkeltgrepet som stopper flest kontokapringer. Men det finnes nivåer:

1. SMS-kode – mye bedre enn ingenting, men kan lures ut av deg («les opp koden du nettopp fikk») eller fanges via SIM-bytte.
2. Kodeapp (Microsoft/Google Authenticator) – koden lages på mobilen, ikke sendt over mobilnettet.
3. Push-varsel med tallmatching – du må taste et tall som vises på skjermen. Beskytter mot «trykk ja»-spam (MFA-tretthet).
4. Passnøkkel eller sikkerhetsnøkkel – phishing-resistent: nøkkelen er knyttet til den ekte nettsiden, så den virker ikke på en falsk side.

NSM omtaler passnøkler som et moderne alternativ til passord i sin temarapport om flerfaktorautentisering.

BankID er i praksis totrinn: noe du har (mobilen/BankID-appen) + noe du vet (passord) eller er (biometri).

Prøv selv: nettvett.no/2-trinns-bekreftelse viser hvordan du slår på totrinn i Snapchat, Instagram, Google, Discord, Epic Games og mange andre tjenester.`);
  const steps = [["SMS-kode", "Bra start, kan lures ut", C.accent4], ["Kodeapp", "Koden lages på mobilen", C.accent2], ["Push + tallmatching", "Stopper «trykk ja»-spam", C.accent1], ["Passnøkkel", "Phishing-resistent", C.accent5]];
  steps.forEach(([t, b, col], i) => {
    const x = 0.5 + i * 2.3, hh = 1.1 + i * 0.55, y = 4.55 - hh;
    s.addShape(d.p.ShapeType.roundRect, { x, y, w: 2.1, h: hh, rectRadius: 0.06, fill: { color: col }, line: { color: col, width: 0 }, objectName: "Trinn " + t });
    s.addText([{ text: t, options: { bold: true, fontSize: 15, color: C.background1, breakLine: true } }, { text: b, options: { fontSize: 12, color: C.background1 } }],
      { x: x + 0.12, y: y + 0.1, w: 1.86, h: 0.85, valign: "top", isTextBox: true, margin: 0, objectName: "Trinntekst" });
  });
  s.addText("Svakere", { x: 0.5, y: 4.6, w: 2, h: 0.3, fontSize: 11, color: C.accent1, isTextBox: true, margin: 0 });
  s.addText("Sterkere →", { x: 7.5, y: 4.6, w: 2, h: 0.3, fontSize: 11, color: C.accent1, align: "right", isTextBox: true, margin: 0 });
  d.source(s, "Slik slår du på totrinn: nettvett.no/2-trinns-bekreftelse", "https://nettvett.no/2-trinns-bekreftelse/");

  // 9 Passnøkler
  s = d.content("Passnøkler: innlogging uten passord",
`Passnøkler (passkeys) er i ferd med å erstatte passord. Google, Apple, Microsoft og mange andre støtter dem allerede.

Slik fungerer det (forenklet):
• Når du lager en passnøkkel, lager enheten din et nøkkelpar: en privat nøkkel som blir på enheten, og en offentlig nøkkel som tjenesten lagrer.
• Når du logger inn, låser du opp med fingeravtrykk, ansikt eller PIN, og enheten beviser at den har den private nøkkelen – uten å sende den.
• Passnøkkelen er knyttet til den ekte nettadressen. En falsk «g00gle»-side får ingenting – derfor kalles det phishing-resistent.
• Tjenesten lagrer bare den offentlige nøkkelen. Lekker databasen, kan ingen logge inn med den.

Kobling til presentasjonen om kryptering: Dette er asymmetrisk kryptering i praksis.

Ulempe: Mister du alle enhetene dine uten synkronisering eller reserveløsning, kan det bli vanskelig å komme inn igjen. Sørg for at passnøklene synkroniseres (iCloud, Google, passordbehandler), eller ha en reservemetode.

Vil du vite mer: Computerphile-videoen «How Passkeys Work» (Mike Pound) går grundigere inn i hvordan det virker.`);
  d.bullets(s, [
    "Enheten lager et nøkkelpar: privat nøkkel blir hos deg, offentlig nøkkel hos tjenesten",
    "Du låser opp med fingeravtrykk, ansikt eller PIN",
    "Virker bare på den ekte nettsiden – falske sider får ingenting",
    "Lekker tjenestens database, finnes det ingen passord å stjele",
  ], 0.5, 1.3, 5.2, 3.0, { size: 15 });
  d.card(s, 6.1, 1.3, 3.4, 2.1, { icon: I.vault, title: "Prøv selv", body: "Google, Microsoft og Apple-kontoer: Sikkerhet → Passnøkler → Opprett. Tar under ett minutt.", bodySize: 13 });
  d.linkCard(s, 6.1, 3.6, 3.4, 0.85, { title: "NSM: Flerfaktorautentisering", sub: "Temarapport (PDF)", url: "https://nsm.no/getfile.php/1314181-1734004986/NSM/Filer/Dokumenter/Rapporter/NSM%20Flerfaktorautentisering%20temarapport.pdf" });

  // 10 Har jeg blitt lekket
  s = d.content("Har passordet ditt allerede lekket?",
`Have I Been Pwned (haveibeenpwned.com) drives av sikkerhetsforskeren Troy Hunt og er mye brukt og anbefalt. Der kan du sjekke om e-postadressen din har vært med i en kjent datalekkasje.

Viktig:
• Skriv inn e-postadressen – ALDRI passordet ditt på slike sider.
• Får du treff, betyr det at en tjeneste du har brukt har hatt et datainnbrudd der e-posten din var med. Bytt passordet på den tjenesten og alle steder der du har brukt samme passord.
• Dette er grunnen til at gjenbruk av passord er så farlig: Kriminelle tester lekkede kombinasjoner av e-post og passord automatisk mot hundrevis av andre tjenester (credential stuffing).

Statistikk: I Verizons Data Breach Investigations Report 2025 var misbruk av stjålne påloggingsopplysninger den største enkeltkategorien blant innbrudd som involverte et menneskelig element.

Mange passordbehandlere og nettlesere varsler nå automatisk om lekkede passord. I Chrome, Edge og Safari finner du det under passordinnstillingene.`);
  s.addText([{ text: "Skriv inn e-postadressen din", options: { fontSize: 22, bold: true, color: C.text2, breakLine: true } },
    { text: "– aldri passordet ditt –", options: { fontSize: 16, color: C.accent6, italic: true, breakLine: true } },
    { text: "Treff? Bytt passordet der, og overalt der du har brukt det samme.", options: { fontSize: 15, color: C.text1 } }],
    { x: 0.5, y: 1.4, w: 5.0, h: 2.2, valign: "top", isTextBox: true, margin: 0, objectName: "Aktivitet" });
  d.linkCard(s, 0.5, 3.8, 4.6, 0.85, { title: "haveibeenpwned.com", sub: "Sjekk om e-posten din har vært i en datalekkasje", url: "https://haveibeenpwned.com/" });
  s.addShape(d.p.ShapeType.ellipse, { x: 6.3, y: 1.4, w: 2.8, h: 2.8, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: "Statsirkel" });
  s.addText([{ text: "32 %", options: { fontSize: 48, bold: true, color: C.accent1, breakLine: true } }, { text: "av innbrudd med menneskelig faktor skyldtes misbruk av stjålne innlogginger", options: { fontSize: 11, color: C.text1 } }],
    { x: 6.55, y: 1.75, w: 2.3, h: 2.1, align: "center", valign: "middle", isTextBox: true, margin: 0, objectName: "Stattekst" });
  d.source(s, "Kilde: Verizon Data Breach Investigations Report 2025", "https://www.verizon.com/business/resources/reports/dbir/");

  // 11 KIT
  d.addSection("KIT-modellen");
  s = d.content("KIT: de tre målene med informasjonssikkerhet",
`KIT (engelsk: CIA – Confidentiality, Integrity, Availability) er grunnmodellen for informasjonssikkerhet. Alle sikkerhetstiltak handler om å beskytte en eller flere av disse.

Konfidensialitet – bare de som skal ha tilgang, får tilgang. Brudd: noen leser meldingene dine, en karakterliste lekker, private bilder spres.
Integritet – informasjonen er riktig og ikke endret uten lov. Brudd: noen endrer en karakter, en falsk faktura med nytt kontonummer, et manipulert bilde.
Tilgjengelighet – informasjonen og systemene er der når vi trenger dem. Brudd: DDoS-angrep, løsepengevirus, strømbrudd i datasenteret.

Norsk eksempel på tilgjengelighet: Østre Toten kommune ble rammet av løsepengevirus i januar 2021. Rundt 240 systemer ble utilgjengelige, og ansatte måtte gå tilbake til penn og papir. Det var også brudd på konfidensialitet, fordi data ble stjålet.

Test deg selv – hvilket mål er brutt (flere svar kan være riktige)?
• Noen logger seg inn på Snapchat-kontoen din og leser meldinger.
• Noen endrer en karakter i et skolesystem.
• Skolens Wi-Fi er nede under en heldagsprøve.
(Svar: K, I og T.) Kontosjekk har en egen KIT-sortering.`);
  d.grid(s, [
    { icon: I.lock, title: "Konfidensialitet", body: "Bare de som skal ha tilgang, får se informasjonen.\n\nBrudd: noen leser meldingene dine eller en karakterliste lekker." },
    { icon: I.pen, title: "Integritet", body: "Informasjonen er riktig og ikke endret uten lov.\n\nBrudd: en karakter endres, eller en faktura får nytt kontonummer." },
    { icon: I.server, title: "Tilgjengelighet", body: "Systemene virker når vi trenger dem.\n\nBrudd: DDoS-angrep eller løsepengevirus (Østre Toten 2021)." },
  ], { cols: 3, h: 3.6, card: { bodySize: 14, titleSize: 18, iconSize: 0.6 } });

  // 12 Sporing seksjon
  d.addSection("Sporing på nett");
  d.sectionSlide(2, "Hvordan spores vi på nett?", "Informasjonskapsler, fingeravtrykk og kontoer",
`Har du noen gang snakket om noe og så fått reklame for det etterpå? Det skyldes nesten alltid sporing av hva du søker på, klikker på og ser på – ikke at mobilen avlytter deg. Denne delen viser hvordan sporingen faktisk foregår.`);

  // 13 Sporingsmetoder
  s = d.content("Fem måter du blir fulgt på",
`De vanligste sporingsmetodene:

1. Informasjonskapsler (cookies): små tekstfiler nettsiden lagrer i nettleseren. Førsteparts-cookies husker handlekurven din. Tredjeparts-cookies fra annonsenettverk følger deg på tvers av nettsteder. Flere nettlesere blokkerer tredjeparts-cookies som standard.
2. Nettleserfingeravtrykk: nettsiden leser skjermstørrelse, fonter, språk, nettleserversjon, grafikkort osv. Kombinasjonen er ofte unik – og kan ikke slettes som en cookie. Virker også i privat modus.
3. Innlogging: Er du logget inn på Google, Meta eller TikTok, kan de koble aktiviteten til deg uansett enhet. «Logg inn med Google»-knapper og «Like»-knapper på andre nettsider sender også data.
4. IP-adresse og posisjon: avslører omtrent hvor du er. Posisjonsdata fra mobilen er langt mer presise.
5. Apper og annonse-ID: mobilen har en egen reklame-ID som kan nullstilles eller begrenses.

Privat/inkognito-modus sletter bare historikk og cookies på DIN enhet når du lukker vinduet. Den skjuler deg ikke for nettsidene, skolen eller internettleverandøren.

I EU/EØS krever personvernreglene (GDPR og ekomloven) samtykke for ikke-nødvendige cookies – derfor alle cookie-bannerne.`);
  d.grid(s, [
    { icon: I.cookie, title: "Informasjonskapsler", body: "Tredjeparts-cookies følger deg på tvers av nettsteder." },
    { icon: I.finger, title: "Fingeravtrykk", body: "Skjerm, fonter og nettleser blir til en unik ID – også i privat modus." },
    { icon: I.id, title: "Innlogging", body: "Er du logget inn, kobles aktiviteten til deg på alle enheter." },
    { icon: I.loc, title: "IP og posisjon", body: "Avslører omtrent hvor du er. GPS fra mobilen er helt presis." },
    { icon: I.phone, title: "Apper og annonse-ID", body: "Mobilen har en reklame-ID som apper kan dele." },
    { icon: I.eye, title: "Privat modus?", body: "Sletter bare spor på din enhet – nettsidene ser deg fortsatt." },
  ], { cols: 3, h: 3.75, card: { iconLeft: true, iconSize: 0.48, bodySize: 13, titleSize: 15 } });

  // 14 Aktivitet Cover your tracks
  s = d.content("Aktivitet: hvor unik er nettleseren din?",
`Cover Your Tracks (coveryourtracks.eff.org) er laget av Electronic Frontier Foundation. Trykk «Test your browser».

Resultatet viser:
• Om nettleseren blokkerer sporingsannonser og usynlige sporere.
• Om nettleseren har et unikt fingeravtrykk – det vil si om du kan gjenkjennes uten cookies.

Å tenke over etterpå:
• Hadde nettleseren din et unikt fingeravtrykk? (De fleste har det.)
• Hva skjer hvis du tester i en annen nettleser, for eksempel Firefox eller Brave?
• Hvorfor kan «spesielle» innstillinger og mange utvidelser gjøre deg MER unik?

På mobilen: Åpne Innstillinger → Personvern → Posisjon og se hvilke apper som har tilgang «alltid». Mange får flere treff enn de ventet.

Arbeidsboka har felt der du kan notere resultatene.`);
  ["Åpne coveryourtracks.eff.org", "Trykk «Test your browser»", "Les resultatet: blokkeres sporere? Er fingeravtrykket unikt?", "Test i en annen nettleser og sammenlign"].forEach((t, i) => {
    const y = 1.3 + i * 0.8;
    s.addShape(d.p.ShapeType.ellipse, { x: 0.5, y, w: 0.55, h: 0.55, fill: { color: C.accent1 }, line: { color: C.accent1, width: 0 }, objectName: "Stegsirkel" });
    s.addText(String(i + 1), { x: 0.5, y, w: 0.55, h: 0.55, fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addText(t, { x: 1.25, y: y - 0.05, w: 4.4, h: 0.65, fontSize: 15, color: C.text1, valign: "middle", isTextBox: true, margin: 0, objectName: "Stegtekst" });
  });
  d.linkCard(s, 6.0, 1.3, 3.5, 0.9, { title: "Cover Your Tracks", sub: "EFF – test nettleseren din", url: "https://coveryourtracks.eff.org/" });
  d.card(s, 6.0, 2.4, 3.5, 2.15, { icon: I.phone, title: "Bonus på mobilen", body: "Innstillinger → Personvern → Posisjon. Hvilke apper har tilgang «alltid»?", bodySize: 13 });

  // 15 Hva kan du gjøre
  s = d.content("Dette kan du gjøre med sporing",
`Konkrete tiltak du kan gjøre i dag. Poenget er ikke å bli usynlig – det er nesten umulig – men å redusere hvor mye som samles inn.

• Cookie-banner: trykk «Avvis alle» / «Bare nødvendige». Det skal etter reglene være like enkelt som å godta.
• Velg en nettleser med innebygd sporingsbeskyttelse (Firefox, Safari, Brave), eller skru på streng sporingsbeskyttelse i Edge eller Chrome.
• Logg ut av Google og Meta når du ikke bruker dem, eller bruk egne nettleserprofiler.
• Gå gjennom app-tillatelser jevnlig: posisjon, mikrofon, kamera, kontakter.
• iPhone: «Be apper om ikke å spore». Android: slett eller begrens annonse-ID.
• Se hva Google og Meta vet: Google «Min aktivitet» og Metas «Last ned informasjonen din». Etter GDPR har du rett til innsyn i hva som er lagret om deg.`);
  d.grid(s, [
    { icon: I.cookie, title: "Avvis cookies", body: "«Avvis alle» skal være like enkelt som «Godta»." },
    { icon: I.shield, title: "Sporingsbeskyttelse", body: "Bruk nettleser med innebygd blokkering, eller slå den på." },
    { icon: I.phone, title: "Sjekk app-tillatelser", body: "Posisjon, mikrofon, kamera og kontakter." },
    { icon: I.eye, title: "Se hva de vet", body: "Google «Min aktivitet» og Metas nedlasting av data." },
  ], { cols: 2, h: 3.0, card: { iconLeft: true, iconSize: 0.55, bodySize: 15, titleSize: 17 } });

  // 16 Refleksjon
  d.addSection("Refleksjon");
  s = d.content("Refleksjon: hvor trygg er du?",
`Spørsmålene er til deg selv – det finnes ingen fasit, og ingen andre trenger å se svarene.

Finn ÉN ting du vil gjøre med egne kontoer, for eksempel slå på totrinn på Snapchat, installere en passordbehandler eller sjekke e-posten din på Have I Been Pwned.

Husk: Et godt passordregime betyr i dag lange, unike passord og passordbehandler – ikke hyppig bytting (se lysbildet om nye passordråd).

Spørsmålene står også i arbeidsboka, der du kan skrive svarene og laste dem ned som dokument.`);
  d.grid(s, [
    { title: "Har du lange, unike passord på alle viktige kontoer?" },
    { title: "Har du slått på totrinnsbekreftelse der det er mulig?" },
    { title: "Når du trenger hjelp – taster du inn passordet selv?" },
    { title: "Skjuler du alltid tastingen av passord og PIN?" },
    { title: "Bruker du passordbehandler eller passnøkler?" },
    { title: "Hva er ÉN ting du skal fikse på kontoene dine?", fill: C.accent1, textColor: C.background1 },
  ], { cols: 3, h: 3.6, card: { titleSize: 18 } });

  // 17 Gruppediskusjon
  s = d.content("Gruppediskusjon: hacking av kontoer",
`Spørsmålene egner seg for diskusjon i grupper. Noen momenter som kan være nyttige:

• Hva kan hackes? Alt med innlogging: e-post, sosiale medier, spillkontoer, skolekontoer, smarthjem, bil.
• Verre enn andre? E-postkontoen er «hovednøkkelen» – med den kan man tilbakestille passord på nesten alt annet. Bank og BankID har store konsekvenser.
• Konsekvenser: økonomisk tap, identitetstyveri, utpressing, at noen sender meldinger i ditt navn, tapte spillgjenstander.
• Tiltak: unike passord, passordbehandler, totrinn/passnøkler, oppdatering, ikke dele koder.
• Hvis du blir hacket: bytt passord fra en trygg enhet, logg ut alle økter, slå på totrinn, varsle venner og kontakt tjenesten. Ved økonomisk tap: kontakt banken og anmeld til politiet. Slettmeg.no hjelper hvis bilder eller informasjon om deg spres.
• Hvem blir hackere? Organiserte kriminelle (penger), statlige aktører (spionasje, påvirkning), aktivister – og noen starter med juks i spill. Datainnbrudd er straffbart etter straffeloven § 204.`);
  d.grid(s, [
    { title: "Hva kan hackes?" },
    { title: "Er noe verre å få hacket enn annet?" },
    { title: "Hvilke konsekvenser kan det få?" },
    { title: "Hvilke tiltak beskytter deg og dine opplysninger?" },
    { title: "Hva gjør du hvis du blir hacket?" },
    { title: "Hvorfor blir noen hackere? Hvem er de?" },
  ], { cols: 3, h: 3.6, card: { titleSize: 19, fill: C.background2 } });

  // Interaktivt
  d.addSection("Interaktivt og ressurser");
  s = d.content("Interaktivt: test deg selv",
`Interaktive aktiviteter til temaet:

• Kontosjekk: Phishing-detektiv med åtte oppdiktede meldinger der du klikker på varseltegnene, sortering av vet/har/er, «Er dette totrinn?» og KIT-sortering. Poengene lagres i nettleseren din.
• Kryptolab – modulen «Passordstyrke» viser hvor lang tid rå kraft bruker på ulike passord.
• Jigsaw Phishing Quiz (Google): kort quiz der du avgjør om e-poster er ekte eller phishing. På engelsk.
• Du bestemmer (Datatilsynet og Udir): om personvern, digitale spor, å være sosial på nett og uønskede hendelser – med fakta, filmer og oppgaver.
• Cover Your Tracks (EFF): test hvor sporbar nettleseren din er.
• Have I Been Pwned: sjekk om e-postadressen din har vært med i en datalekkasje.

Kontosjekk og Kryptolab ligger på https://olewol.github.io/datasikkerhet/ sammen med presentasjonene og arbeidsbøkene.

Skriv aldri inn ekte passord på nettsider som «tester» passord.`);
  d.linkGrid(s, [
    { title: "Kontosjekk", sub: "Phishing-detektiv, totrinn og KIT", url: G.KONTO },
    { title: "Kryptolab: passordstyrke", sub: "Hvor lang tid tar rå kraft?", url: G.KLAB + "#pw" },
    { title: "Jigsaw Phishing Quiz", sub: "Ekte eller phishing? (engelsk)", url: "https://phishingquiz.withgoogle.com/" },
    { title: "Du bestemmer (Datatilsynet/Udir)", sub: "Personvern og digitale spor", url: "https://www.dubestemmer.no/" },
    { title: "Cover Your Tracks (EFF)", sub: "Test sporing i nettleseren", url: "https://coveryourtracks.eff.org/" },
    { title: "Have I Been Pwned", sub: "Sjekk datalekkasjer", url: "https://haveibeenpwned.com/" },
  ], { cols: 2, h: 3.75 });

  // NDLA
  s = d.content("Fagstoff og oppgaver på NDLA",
`Lenkene går til NDLA, Teknologiforståelse (IM-IKM vg1), emnene Datasikkerhet og Personvern.

• «Hvordan autentiserer vi oss?» gir en grunnleggende innføring i temaet.
• «Oppgaver om autentisering» lar deg øve på begrepene.
• «Hvordan lager vi gode passord?» og «Flerfaktor-pålogging» går dypere inn i passord og totrinn.
• «Hvordan spores vi på nett?» og oppgaven «Reflekter over sosiale medier og personvern» handler om sporing.

NDLA-artikler oppdateres fortløpende, men ikke alltid samtidig med nye anbefalinger. Hvis rådene om passord er ulike, er det lurt å sammenligne med lysbildet om nye passordråd (NIST 2025) og se hvilken kilde som er nyest.`);
  d.linkGrid(s, [
    { title: "Hvordan autentiserer vi oss?", sub: "NDLA · fagstoff", url: G.NDLA + "hvordan-autentiserer-vi-oss/c1dda89b6d" },
    { title: "Oppgaver om autentisering", sub: "NDLA · oppgave", url: G.NDLA + "oppgaver-om-autentisering/56ef1dc75c" },
    { title: "Hvordan lager vi gode passord?", sub: "NDLA · fagstoff", url: G.NDLA + "hvordan-lager-vi-gode-passord/889aaa06c9" },
    { title: "Flerfaktor-pålogging", sub: "NDLA · fagstoff med video", url: G.NDLA + "flerfaktor-palogging/d1c9072167" },
    { title: "Konfidensialitet, integritet og tilgjengelighet", sub: "NDLA · fagstoff", url: G.NDLA + "konfidensialitet-integritet-og-tilgjengelighet/bfa554f38c" },
    { title: "Hvordan spores vi på nett?", sub: "NDLA · fagstoff", url: G.NDLA + "hvordan-spores-vi-pa-nett/65c1a779fb" },
    { title: "Reflekter over sosiale medier og personvern", sub: "NDLA · oppgave", url: "https://ndla.no/r/teknologiforstaelse-im-ikm-vg1/reflekter-over-sosiale-medier-og-personvern/9840cd5c70" },
    { title: "Nettvett.no og Slettmeg.no", sub: "Råd og hjelp fra NorSIS/NSM", url: "https://nettvett.no/" },
  ], { cols: 2, h: 3.85, ch: 0.8 });

  await d.save("/home/claude/out2/Datasikkerhet 1 - Kontoer, passord og sporing.pptx");
})();
