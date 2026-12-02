const { Deck, iconPng } = require("./lib");
const fa = require("react-icons/fa6");

const THEME = {
  name: "Forvaltning", headFontFace: "Cambria", bodyFontFace: "Calibri", kicker: "DATASIKKERHET · VG1 IKM",
  colors: { dk1: "1B2631", lt1: "FFFFFF", dk2: "0F2A3D", lt2: "EDF2F6", accent1: "2F6B8A", accent2: "3E8E7E", accent3: "E0B43A", accent4: "C0392B", accent5: "2E9E5B", accent6: "E6A23C", hlink: "2F6B8A", folHlink: "5B3E8A" },
};

(async () => {
  const d = new Deck(THEME, { title: "Grunnprinsipper, risiko, sletting og sikkerhetsorganisasjoner" });
  const W = "FFFFFF";
  await d.loadIcons({ play: [fa.FaPlay, W], link: [fa.FaLink, W] });
  const I = {};
  for (const [k, ic] of Object.entries({ map: fa.FaMapLocationDot, shield: fa.FaShieldHalved, radar: fa.FaSatelliteDish, wrench: fa.FaScrewdriverWrench, scale: fa.FaScaleBalanced, trash: fa.FaTrashCan, magnet: fa.FaMagnet, hammer: fa.FaHammer, rewrite: fa.FaRotate, lockKey: fa.FaKey, phone: fa.FaMobileScreen, laptop: fa.FaLaptop, user: fa.FaUserCheck, police: fa.FaBuildingShield, gov: fa.FaLandmark, eye: fa.FaEye, people: fa.FaPeopleGroup, file: fa.FaFileSignature, gavel: fa.FaGavel, chart: fa.FaChartLine, cloud: fa.FaCloud, hand: fa.FaHandshake, heart: fa.FaHeartPulse, idcard: fa.FaIdCard, clock: fa.FaClock, eraser: fa.FaEraser, dl: fa.FaCloudArrowDown, logout: fa.FaRightFromBracket, ban: fa.FaBan }))
    I[k] = await iconPng(ic, W);
  const C = d.C;

  d.addSection("Innledning");
  d.titleSlide("Sikkerhet i praksis", "NSMs grunnprinsipper, risiko, sikker sletting, sikkerhetsorganisasjoner og personvern", I.shield,
`Denne presentasjonen samler fire temaer: (1) NSMs grunnprinsipper for IKT-sikkerhet, (2) risiko og konsekvens, (3) sikker sletting og (4) hvem som jobber med informasjonssikkerhet i Norge – pluss regler for personopplysninger.

Noe av dette endrer seg over tid, så det er lurt å sjekke om det finnes nyere versjoner:
• Grunnprinsippene (versjon 2.1 er fra mai 2024) – se nsm.no/grunnprinsipper-ikt.
• Organiseringen av aktørene (Difi ble Digitaliseringsdirektoratet i 2020; NorSIS ble en del av NSM i 2024).
• Lovverket (digitalsikkerhetsloven trådte i kraft 1. oktober 2025; NIS2 er varslet).
• Standarden for sletting (NIST SP 800-88 Rev. 2 er fra september 2025).
• De årlige trusselvurderingene, som kommer hver februar.`);

  // Kompetansemål
  const G = require("./goals");
  d.goalsSlide([G.T10, G.T11, G.T12, G.T7], [
    "gjøre rede for de fire kategoriene i NSMs grunnprinsipper med egne eksempler",
    "vurdere risiko som sannsynlighet × konsekvens og bruke en risikomatrise",
    "velge riktig slettemetode for harddisk, SSD og mobil – og begrunne valget",
    "forklare hvem som gjør hva i norsk informasjonssikkerhet, og hvordan et brudd anmeldes",
    "gjøre rede for behandlingsgrunnlag og sletting av personopplysninger",
  ], G.GOALNOTE + `

Kobling til læreplanen: Grunnprinsippene og risikovurdering handler om å vurdere og anbefale tiltak (T12) mot digitale trusler og sårbarheter (T10). Behandlingsgrunnlag og sletting av personopplysninger dekker regelverket (T11). Sikker sletting før gjenbruk, salg eller kassering henger sammen med avhending av utstyr (T7): Sikker sletting gjør det trygt å gjenbruke utstyr i stedet for å destruere det.`);
  d.workbookSlide(3, G.BOOK(3), `Arbeidsboka hører til denne presentasjonen og kan brukes før, under og etter.

• Før: Skriv kort hva du kan fra før, og vurder deg selv mot læringsmålene på forrige lysbilde.
• Underveis: Skjemaer og sjekklister til aktivitetene, slik at du har notatene samlet ett sted.
• Etter: Refleksjonsspørsmål og en ny egenvurdering. Sammenlign med det du svarte før.

Svarene lagres automatisk i nettleseren din, og ingenting sendes noe sted. Når refleksjonsspørsmålene er besvart, kan du laste ned alt som Word-dokument eller skrive ut / lagre som PDF.

Arbeidsboka ligger på https://olewol.github.io/datasikkerhet/apper/arbeidsbok/?tema=3`);


  // Grunnprinsippene
  let s = d.content("NSMs grunnprinsipper for IKT-sikkerhet",
`Nasjonal sikkerhetsmyndighet (NSM) er Norges direktorat for forebyggende sikkerhet. Grunnprinsippene for IKT-sikkerhet er NSMs anbefalte tiltak for å beskytte IKT-systemer. Gjeldende versjon er 2.1 (31. mai 2024). Prinsippene brukes av kommuner, sykehus, kraftselskaper, mange private bedrifter – og fylkeskommuner.

De fire kategoriene:
1. Identifisere og kartlegge – vite hva du har: utstyr, programvare, data, brukere og hva som er viktigst å beskytte.
2. Beskytte og opprettholde – tiltakene: oppdatering, tilgangsstyring, MFA, kryptering, backup, sikker konfigurasjon.
3. Oppdage – overvåke og fange opp angrep tidlig: logging, varsler, analyse.
4. Håndtere og gjenopprette – ha en plan for hva som skjer når noe går galt, og øve på den.

Under kategoriene ligger 21 prinsipper og over 100 konkrete tiltak. NSM har også gratis e-læringskurs og et regneark for risikovurdering basert på prinsippene.

NSM har tidligere skrevet at det å følge grunnprinsippene beskytter mot de aller fleste digitale angrep.`);
  [["1", "Identifisere og kartlegge", "Vit hva du har og hva som er viktigst", I.map],
   ["2", "Beskytte og opprettholde", "Oppdatering, tilgang, MFA, backup", I.shield],
   ["3", "Oppdage", "Logging og varsler fanger opp angrep", I.radar],
   ["4", "Håndtere og gjenopprette", "Ha en plan – og øv på den", I.wrench]].forEach(([n, t, b, ic], i) => {
    const x = 0.5 + i * 2.3, y = 1.3;
    s.addShape(d.p.ShapeType.roundRect, { x, y, w: 2.1, h: 3.2, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2, width: 0 }, objectName: "Kategori " + n });
    s.addShape(d.p.ShapeType.ellipse, { x: x + 0.2, y: y + 0.2, w: 0.7, h: 0.7, fill: { color: C.accent1 }, line: { color: C.accent1, width: 0 } });
    s.addImage({ data: ic, x: x + 0.37, y: y + 0.37, w: 0.36, h: 0.36 });
    s.addText(n, { x: x + 1.2, y: y + 0.15, w: 0.75, h: 0.8, fontSize: 40, bold: true, color: C.accent3, align: "right", isTextBox: true, margin: 0, fontFace: "Cambria" });
    s.addText([{ text: t, options: { bold: true, fontSize: 16, color: C.text1, breakLine: true } }, { text: b, options: { fontSize: 13, color: C.text1 } }],
      { x: x + 0.2, y: y + 1.1, w: 1.75, h: 1.95, valign: "top", isTextBox: true, margin: 0, objectName: "Kategoritekst" });
    if (i < 3) s.addText("›", { x: x + 2.08, y: y + 1.3, w: 0.25, h: 0.5, fontSize: 24, color: C.accent1, align: "center", isTextBox: true, margin: 0 });
  });
  d.source(s, "Kilde: NSMs grunnprinsipper for IKT-sikkerhet, versjon 2.1 (mai 2024)", "https://nsm.no/grunnprinsipper-ikt");

  // I praksis
  s = d.content("Grunnprinsippene brukt på din egen hverdag",
`Prinsippene er laget for virksomheter, men logikken er den samme for deg som privatperson.

Prøv selv: Lag en tabell med de fire kategoriene og skriv hva du gjør i dag – og hva du burde gjøre. Arbeidsboka har en ferdig tabell.

Eksempler:
1. Kartlegge: Lag en liste over kontoene dine. Hvilke er viktigst? (E-posten er nøkkelen til de andre.)
2. Beskytte: automatiske oppdateringer, skjermlås, totrinn, passordbehandler, backup.
3. Oppdage: Slå på varsler om nye innlogginger. Sjekk «aktive økter» i Google, Snapchat og Instagram.
4. Håndtere: Vet du hvordan du gjenoppretter e-postkontoen din? Har du gjenopprettingskoder lagret et trygt sted?

Dette er det samme som en IT-avdeling gjør – bare i større skala.`);
  d.grid(s, [
    { icon: I.map, title: "1 · Kartlegg", body: "Lag en liste over kontoene og enhetene dine. Hvilke er viktigst?" },
    { icon: I.shield, title: "2 · Beskytt", body: "Oppdateringer, skjermlås, totrinn, passordbehandler og backup." },
    { icon: I.radar, title: "3 · Oppdag", body: "Slå på varsler om nye innlogginger og sjekk aktive økter." },
    { icon: I.wrench, title: "4 · Håndter", body: "Vet du hvordan du får tilbake e-postkontoen din?" },
  ], { cols: 2, h: 3.6, card: { iconLeft: true, iconSize: 0.6, bodySize: 15, titleSize: 18 } });

  // Risiko
  d.addSection("Risiko");
  s = d.content("Risiko = sannsynlighet × konsekvens",
`En vanlig misforståelse: «Risiko» brukes ofte om sjansen for at noe skjer. Det riktige fagordet for det er SANNSYNLIGHET. Risiko er kombinasjonen av sannsynlighet og konsekvens.

• Sannsynlighet: Hvor sannsynlig er det at noe uønsket skjer?
• Konsekvens: Hvor ille blir det hvis det skjer?
• Risiko: kombinasjonen av de to.

Eksempel: Et meteornedslag på skolen har enorm konsekvens, men ekstremt lav sannsynlighet – lav risiko. Å miste mobilen har ganske høy sannsynlighet; konsekvensen avhenger av om den har skjermlås og backup.

Hvorfor er dette viktig? Ingen har tid og penger til å beskytte alt like godt. En risikovurdering hjelper oss å prioritere tiltakene der risikoen er størst. Tiltak kan enten senke sannsynligheten (f.eks. totrinn) eller senke konsekvensen (f.eks. backup).

NSM har et eget veiledningsdokument og regneark for risikovurdering av IKT-systemer basert på grunnprinsippene.`);
  [["Sannsynlighet", "Hvor sannsynlig er det at noe går galt?"], ["Konsekvens", "Hvor ille blir det hvis det skjer?"], ["Risiko", "Kombinasjonen avgjør hva vi prioriterer"]].forEach(([t, b], i) => {
    const x = 0.5 + i * 3.15;
    s.addShape(d.p.ShapeType.roundRect, { x, y: 1.4, w: 2.6, h: 2.0, rectRadius: 0.08, fill: { color: i === 2 ? C.text2 : C.background2 }, line: { color: i === 2 ? C.text2 : C.background2, width: 0 }, objectName: "Begrep " + t });
    s.addText([{ text: t, options: { bold: true, fontSize: 22, color: i === 2 ? C.accent3 : C.accent1, breakLine: true, fontFace: "Cambria" } }, { text: b, options: { fontSize: 15, color: i === 2 ? C.background1 : C.text1 } }],
      { x: x + 0.2, y: 1.55, w: 2.2, h: 1.7, valign: "top", isTextBox: true, margin: 0 });
    if (i < 2) s.addText(i === 0 ? "×" : "=", { x: x + 2.6, y: 1.9, w: 0.55, h: 0.8, fontSize: 36, bold: true, color: C.accent1, align: "center", valign: "middle", isTextBox: true, margin: 0 });
  });
  d.bullets(s, ["Tiltak kan senke sannsynligheten – for eksempel totrinnsbekreftelse", "… eller senke konsekvensen – for eksempel backup"], 0.5, 3.75, 9, 1.2, { size: 16 });

  // Matrise
  s = d.content("Risikomatrise – eksempel: phishing",
`Risikomatrisen har sannsynlighet i radene og konsekvens i kolonnene.

Plassering av phishing:
• Phishing skjer svært ofte – de fleste får svindelmeldinger hver uke.
• Sannsynligheten for faktisk å bli LURT vurderes som middels.
• Konsekvensen er middels til stor – det avhenger helt av hva phishingen gjelder (en spillkonto eller BankID og e-post).

Fargene: grønn = lav risiko (akseptabel), gul = middels (vurder tiltak), rød = høy (tiltak må gjøres).

Hvilke tiltak flytter phishing ned eller til venstre i matrisen?
• Ned (lavere sannsynlighet): opplæring, spamfilter, passnøkler som ikke kan phishes.
• Til venstre (lavere konsekvens): totrinn, unike passord, begrenset tilgang.`);
  const rows = ["Høy", "Middels", "Lav"], cols = ["Liten", "Middels", "Stor"];
  const mx = 2.3, my = 1.35, cw = 1.75, chh = 0.95;
  const col = (r, c) => { const v = (2 - r) + c; return v <= 1 ? C.accent5 : v === 2 ? C.accent6 : C.accent4; };
  rows.forEach((r, ri) => {
    s.addText(r, { x: mx - 0.95, y: my + ri * chh, w: 0.85, h: chh, fontSize: 13, color: C.text1, align: "right", valign: "middle", isTextBox: true, margin: 0 });
    cols.forEach((c, ci) => s.addShape(d.p.ShapeType.rect, { x: mx + ci * cw, y: my + ri * chh, w: cw - 0.05, h: chh - 0.05, fill: { color: col(ri, ci) }, line: { color: col(ri, ci), width: 0 }, objectName: `Celle ${r}-${c}` }));
  });
  cols.forEach((c, ci) => s.addText(c, { x: mx + ci * cw, y: my + 3 * chh, w: cw, h: 0.35, fontSize: 13, color: C.text1, align: "center", isTextBox: true, margin: 0 }));
  s.addText("Konsekvens →", { x: mx, y: my + 3 * chh + 0.35, w: 3 * cw, h: 0.3, fontSize: 13, bold: true, color: C.accent1, align: "center", isTextBox: true, margin: 0 });
  s.addText("Sannsynlighet →", { x: 0.05, y: my + 1.3, w: 1.6, h: 0.3, fontSize: 13, bold: true, color: C.accent1, align: "center", rotate: 270, isTextBox: true, margin: 0 });
  s.addShape(d.p.ShapeType.roundRect, { x: mx + cw + 0.45, y: my + chh + 0.25, w: 2.1, h: 0.42, rectRadius: 0.21, fill: { color: C.text2 }, line: { color: C.background1, width: 1.5 }, objectName: "Phishing-merke" });
  s.addText("PHISHING", { x: mx + cw + 0.45, y: my + chh + 0.25, w: 2.1, h: 0.42, fontSize: 13, bold: true, color: C.background1, align: "center", valign: "middle", isTextBox: true, margin: 0 });
  d.bullets(s, ["Skjer svært ofte", "Middels sannsynlighet for å bli lurt", "Middels–stor konsekvens"], 7.75, 1.35, 1.75, 2.6, { size: 13 });

  // Øvelse
  s = d.content("Øvelse: plasser hendelsene i matrisen",
`Det finnes ikke ett riktig svar på hvor hendelsene skal stå – begrunnelsen er det viktige. Risikolab lar deg plassere hendelsene, velge tiltak og se hvordan risikoen endrer seg.

Eksempler på vurderinger:
• Mister mobilen uten skjermlås: middels–høy sannsynlighet, stor konsekvens (tilgang til alt) → høy risiko. Tiltak: skjermlås + «Finn enheten min».
• Løsepengevirus på skolens server: lav–middels sannsynlighet, stor konsekvens → middels/høy. Tiltak: backup, oppdatering, segmentering av nettverket.
• Glemmer å logge ut på en skole-PC: høy sannsynlighet, liten–middels konsekvens → middels. Tiltak: automatisk utlogging.
• Datalekkasje fra en app du bruker: middels sannsynlighet; konsekvensen avhenger av om du gjenbruker passord → unike passord senker konsekvensen.
• Strømbrudd i en time: middels sannsynlighet, liten konsekvens for deg, stor for et sykehus – samme hendelse kan gi ulik risiko for ulike virksomheter.`);
  d.grid(s, [
    { icon: I.phone, title: "Du mister mobilen – den har ikke skjermlås" },
    { icon: I.laptop, title: "Skolens server rammes av løsepengevirus" },
    { icon: I.logout, title: "Du glemmer å logge ut på en skole-PC" },
    { icon: I.cloud, title: "En app du bruker får en datalekkasje" },
    { icon: I.clock, title: "Strømbrudd i en time – hos deg vs. et sykehus" },
    { icon: I.chart, title: "Finn på en egen hendelse!", fill: C.accent1, textColor: C.background1, iconBg: C.text2 },
  ], { cols: 3, h: 3.6, card: { iconLeft: true, iconSize: 0.55, titleSize: 15 } });

  // Sletting
  d.addSection("Sikker sletting");
  s = d.content("Sikker sletting: «slett» betyr ikke borte",
`Hvorfor slette data med sikre metoder?
• Når du sletter en fil eller tømmer papirkurven, fjernes bare «adressen» til filen. Selve dataene ligger igjen til de blir overskrevet. Gratis gjenopprettingsprogrammer kan ofte hente dem tilbake.
• En rask formatering gjør i prinsippet det samme.
• Derfor inneholder brukte PC-er, harddisker og minnepinner som selges på Finn, ofte fortsatt bilder, dokumenter og passord.

For virksomheter er dette også et lovkrav: Personopplysninger skal slettes på en forsvarlig måte (GDPR).

Å tenke over: Har du solgt eller gitt bort en gammel mobil eller PC? Hva skjedde med dataene på den?

Standard: NIST SP 800-88 Rev. 2 (september 2025) er den mest brukte internasjonale veiledningen for sletting. Den deler metodene i tre nivåer: tømme (clear), rense (purge) og ødelegge (destroy).`);
  s.addShape(d.p.ShapeType.roundRect, { x: 0.5, y: 1.3, w: 4.3, h: 3.6, rectRadius: 0.08, fill: { color: C.text2 }, line: { color: C.text2, width: 0 }, objectName: "OBS-boks" });
  s.addText([{ text: "OBS!", options: { bold: true, fontSize: 30, color: C.accent3, breakLine: true, fontFace: "Cambria" } },
    { text: "Slett-knappen, papirkurven og rask formatering fjerner bare «adressen» til filen.", options: { fontSize: 17, color: C.background1, breakLine: true } },
    { text: " ", options: { fontSize: 8, breakLine: true } },
    { text: "Dataene ligger igjen og kan ofte gjenopprettes.", options: { fontSize: 17, bold: true, color: C.background1 } }],
    { x: 0.8, y: 1.5, w: 3.7, h: 3.2, valign: "top", isTextBox: true, margin: 0, objectName: "OBS-tekst" });
  d.grid(s, [
    { icon: I.eraser, title: "Tømme (clear)", body: "Overskrive eller tilbakestille. Holder til gjenbruk innad." },
    { icon: I.magnet, title: "Rense (purge)", body: "Avmagnetisering, kryptografisk sletting, «secure erase»." },
    { icon: I.hammer, title: "Ødelegge (destroy)", body: "Knuse, kverne eller brenne lagringsmediet." },
  ], { cols: 1, x: 5.1, w: 4.4, y: 1.3, h: 3.6, gap: 0.15, card: { iconLeft: true, iconSize: 0.5, bodySize: 13, titleSize: 15 } });
  d.source(s, "Kilde: NIST SP 800-88 Rev. 2 – Guidelines for Media Sanitization (sept. 2025)", "https://csrc.nist.gov/pubs/sp/800/88/r2/final");

  // Metoder m/bilder
  s = d.content("Metoder – og hvorfor SSD er annerledes",
`Tre klassiske metoder – og hvorfor nyere lagringsmedier krever andre metoder:

• Avmagnetisering (degausser): Et kraftig magnetfelt sletter magnetiske harddisker (HDD) og bånd. Disken blir som regel ubrukelig etterpå. FUNGERER IKKE på SSD, minnepinner eller mobiler – de lagrer data elektronisk, ikke magnetisk.
• Destruering: fysisk knusing eller kverning. Den sikreste metoden, brukt for svært sensitive data. Hammeren på bildet er dramatisk, men profesjonelle bruker industrikverner som lager små biter.
• Overskriving: Programmer skriver tilfeldige data eller nuller over hele disken. Fungerer godt på HDD. På SSD er det upålitelig, fordi SSD-en selv flytter data rundt (wear levelling) og har reserveområder programmet ikke når.

For SSD og mobiler anbefales:
• Kryptografisk sletting: Hvis disken er kryptert (BitLocker, FileVault, alle moderne mobiler), sletter man krypteringsnøkkelen. Da er dataene ubrukelig chiffertekst.
• Produsentens «secure erase»-funksjon.
• Fabrikkinnstilling på en kryptert mobil gjør i praksis en kryptografisk sletting.`);
  const imgs = [["/home/claude/img/del_a.png", 1000, 667, "Avmagnetisering", "Kun magnetiske HDD", "Avmagnetiseringsmaskin (degausser) med harddisk"],
    ["/home/claude/img/del_b.png", 680, 299, "Destruering", "Sikrest – alle medier", "Hammer som knuser en åpnet harddisk"],
    ["/home/claude/img/del_c.png", 650, 410, "Overskriving", "God på HDD, upålitelig på SSD", "Skjermbilde av slettingsprogram som overskriver filer"]];
  imgs.forEach(([p, iw, ih, t, b, alt], i) => {
    const x = 0.5 + i * 3.07, bw = 2.86, bh = 1.6;
    let w = bw, h = bw * ih / iw; if (h > bh) { h = bh; w = bh * iw / ih; }
    s.addShape(d.p.ShapeType.rect, { x, y: 1.25, w: bw, h: bh, fill: { color: C.background2 }, line: { color: C.background2, width: 0 } });
    s.addImage({ path: p, x: x + (bw - w) / 2, y: 1.25 + (bh - h) / 2, w, h, altText: alt, objectName: t });
    s.addText([{ text: t, options: { bold: true, fontSize: 15, color: C.text1, breakLine: true } }, { text: b, options: { fontSize: 13, color: C.accent1 } }],
      { x, y: 2.95, w: bw, h: 0.65, valign: "top", isTextBox: true, margin: 0 });
  });
  s.addShape(d.p.ShapeType.roundRect, { x: 0.5, y: 3.75, w: 9.0, h: 1.2, rectRadius: 0.08, fill: { color: C.text2 }, line: { color: C.text2, width: 0 }, objectName: "SSD-boks" });
  s.addImage({ data: I.lockKey, x: 0.75, y: 4.1, w: 0.5, h: 0.5 });
  s.addText([{ text: "SSD og mobil: ", options: { bold: true, fontSize: 16, color: C.accent3 } },
    { text: "Avmagnetisering virker ikke. Bruk kryptografisk sletting – krypter disken og slett nøkkelen – eller produsentens «secure erase».", options: { fontSize: 15, color: C.background1 } }],
    { x: 1.5, y: 3.85, w: 7.8, h: 1.0, valign: "middle", isTextBox: true, margin: 0, objectName: "SSD-tekst" });

  // Praktisk sjekkliste
  s = d.content("Sjekkliste: før du selger eller gir bort en enhet",
`Sjekkliste før du selger eller gir bort en enhet:

1. Ta backup av det du vil beholde (bilder, dokumenter, spillfiler, gjenopprettingskoder for totrinn!).
2. Logg ut av Apple-ID eller Google-kontoen. Viktig: «Finn min iPhone» / Googles enhetsbeskyttelse må slås av, ellers kan neste eier ikke bruke enheten – den er da låst til deg.
3. Fjern enheten fra BankID, Vipps og totrinn-apper. Overfør kodeappen (Authenticator) til den nye enheten FØR du sletter den gamle.
4. Sjekk at lagringen er kryptert (iPhone og Android er det som standard; Windows: BitLocker eller enhetskryptering; Mac: FileVault).
5. Tilbakestill:
   • Mobil: Innstillinger → Tilbakestill / Slett alt innhold og alle innstillinger.
   • Windows: Innstillinger → System → Gjenoppretting → Tilbakestill PC → Fjern alt (velg «rens stasjonen» hvis du får valget).
   • Mac: Innstillinger → Generelt → Overfør eller nullstill → Slett alt innhold.
6. Ta ut SIM-kort og minnekort.
7. Er disken ødelagt og kan ikke slettes? Destruer den, eller lever den til et firma som gir slettesertifikat.

Sjekklista finnes også i arbeidsboka, der du kan krysse av.`);
  d.grid(s, [
    { icon: I.dl, title: "1. Ta backup", body: "Bilder, filer og gjenopprettingskoder" },
    { icon: I.logout, title: "2. Logg ut av kontoer", body: "Apple-ID/Google – slå av «Finn enheten min»" },
    { icon: I.idcard, title: "3. Flytt BankID og kodeapp", body: "Før du sletter den gamle enheten" },
    { icon: I.lockKey, title: "4. Sjekk kryptering", body: "BitLocker, FileVault – mobiler har det som standard" },
    { icon: I.rewrite, title: "5. Tilbakestill", body: "«Fjern alt» / «Slett alt innhold»" },
    { icon: I.ban, title: "6. Ta ut SIM og minnekort", body: "Og destruer disker som ikke virker" },
  ], { cols: 3, h: 3.6, card: { iconLeft: true, iconSize: 0.5, bodySize: 13, titleSize: 15 } });

  // Organisasjoner
  d.addSection("Organisasjoner og anmeldelse");
  d.sectionSlide(3, "Hvem jobber med sikkerhet?", "Anmeldelse av sikkerhetsbrudd og de viktigste aktørene",
`Når noe har skjedd: Hvem kontakter du, og hvem gjør hva i Norge? Denne delen gir en oversikt over de viktigste aktørene.`);

  // Anmeldelse
  s = d.content("Anmeldelse av IKT-sikkerhetsbrudd",
`Alvorlig datakriminalitet – datainnbrudd, informasjonstyveri, identitetstyveri, databedrageri o.l. – skal anmeldes til politiet.

Hvorfor anmelde? I Mørketallsundersøkelsen 2026 anmeldte bare 12 % av virksomhetene som ble rammet av en digital sikkerhetshendelse. Kripos/NC3 understreker at også små saker kan avsløre større mønstre og hjelpe politiet å stoppe nye angrep. Politiet har en egen digital løsning for å anmelde datakriminalitet.

En god anmeldelse inneholder (basert på NorSIS' retningslinjer):
• Navn, adresse og telefonnummer til den som anmelder
• Beskrivelse av lovbruddet og oversikt over fakta
• Dokumentasjon og bevis (skjermbilder, logger, e-poster), eventuelle vitner
• Eventuelle mistenkte – bare ved konkret mistanke
• Hvilke straffebestemmelser du mener er brutt, og hva som er gjort før anmeldelsen
• Eventuelt erstatningskrav – si tydelig at du ønsker at politiet tar det med i straffesaken

Hvem anmelder? Gjelder det virksomheten du jobber for, kan du ikke anmelde på egen hånd. I utgangspunktet er det styret som beslutter, men ansvaret ender ofte hos daglig leder eller ledelsen. Det samme gjelder erstatningskrav.

Viktige numre: Politiet 02800. Kripos/NC3 har en døgnåpen desk der virksomheter kan varsle tidskritisk. Du kan også bare TIPSE politiet uten å anmelde.`);
  d.bullets(s, [
    { h: "En god anmeldelse inneholder" },
    "Kontaktinfo til den som anmelder",
    "Beskrivelse av lovbruddet og fakta",
    "Dokumentasjon og bevis (skjermbilder, logger)",
    "Eventuelle mistenkte og vitner",
    "Straffebestemmelser og hva som er gjort før",
    "Eventuelt krav om erstatning",
  ], 0.5, 1.25, 4.9, 3.75, { size: 15 });
  s.addShape(d.p.ShapeType.roundRect, { x: 5.7, y: 1.25, w: 3.8, h: 2.3, rectRadius: 0.08, fill: { color: C.text2 }, line: { color: C.text2, width: 0 }, objectName: "Statboks" });
  s.addText([{ text: "12 %", options: { fontSize: 54, bold: true, color: C.accent3, breakLine: true, fontFace: "Cambria" } },
    { text: "av rammede virksomheter anmeldte hendelsen (Mørketallsundersøkelsen 2026)", options: { fontSize: 14, color: C.background1 } }],
    { x: 5.95, y: 1.35, w: 3.3, h: 2.1, valign: "middle", isTextBox: true, margin: 0 });
  d.linkCard(s, 5.7, 3.75, 3.8, 0.85, { title: "Politiet: datakriminalitet og bedrageri", sub: "Anmeld eller tips · tlf. 02800", url: "https://www.politiet.no/rad/datakriminalitet" });
  d.source(s, "Kilde: NSR / SecurityWorldMarket – «Nå er det enklere å anmelde datakriminalitet» (2026)", "https://www.securityworldmarket.com/no/Nyheter/Bedriftsnyheter/na-er-det-enklere-a-anmelde-datakriminalitet");

  // Aktører
  s = d.content("Hvem gjør hva?",
`Oversikt over de viktigste aktørene:

• NSM (Nasjonal sikkerhetsmyndighet): Norges direktorat for forebyggende sikkerhet. Har ansvar for Nasjonalt cybersikkerhetssenter (NCSC), varslingssystemet for digital infrastruktur (VDI) og koordinering av alvorlige dataangrep. Gir ut grunnprinsippene og den årlige risikovurderingen «Risiko». NSM er administrativt underlagt Justis- og beredskapsdepartementet (siden 2019), men rapporterer også til Forsvarsdepartementet.
• NorSIS (Norsk senter for informasjonssikring): en del av NSM fra 2024. Driver nettvett.no, slettmeg.no og den årlige Nasjonal sikkerhetsmåned i oktober.
• Difi finnes ikke lenger. Oppgavene innen digitalisering ble overført til Digitaliseringsdirektoratet (Digdir) i 2020.
• Datatilsynet: tilsyn med personvern og GDPR. Kan gi overtredelsesgebyr – f.eks. 4 mill. kr til Østre Toten kommune.
• Politiet / Kripos – Nasjonalt cyberkrimsenter (NC3): etterforsker og bekjemper datakriminalitet.
• PST og E-tjenesten: trusler fra statlige aktører; årlige trusselvurderinger (neste lysbilde).
• Norsk informasjonssikkerhetsforum (ISF): ideell forening og møteplass for fagfolk innen informasjonssikkerhet.`);
  d.grid(s, [
    { icon: I.shield, title: "NSM", body: "Forebyggende sikkerhet, NCSC og grunnprinsippene" },
    { icon: I.people, title: "NorSIS", body: "Del av NSM fra 2024. Nettvett.no og slettmeg.no" },
    { icon: I.gov, title: "Digdir", body: "Erstattet Difi i 2020. Digitalisering av offentlig sektor" },
    { icon: I.scale, title: "Datatilsynet", body: "Personvern og GDPR – kan gi bøter" },
    { icon: I.police, title: "Politiet / Kripos NC3", body: "Etterforsker datakriminalitet" },
    { icon: I.hand, title: "ISF", body: "Ideell forening og møteplass for fagfolk" },
  ], { cols: 3, h: 3.75, card: { iconLeft: true, iconSize: 0.5, bodySize: 13, titleSize: 16 } });

  // Trusselbilde
  s = d.content("Trusselbildet og lovverket",
`Hvert år i februar legger E-tjenesten (Fokus), PST (Nasjonal trusselvurdering) og NSM (Risiko) fram sine åpne vurderinger. Lenken på lysbildet går til regjeringens samleside for vurderingene som ble lagt fram 6. februar 2026. Kortene viser eksempler fra disse – nyere rapporter kan ha andre hovedpunkter.

Eksempler fra vurderingene for 2026:
• NSM (Risiko 2026, «Dagens valg – morgendagens risiko») peker på vesentlige mangler i det forebyggende sikkerhetsarbeidet i norske virksomheter, og advarer mot at mange er avhengige av et fåtall utenlandske skytjenester (konsentrasjonsrisiko).
• PST forventer i 2026 en økning i russiske cyberoperasjoner, påvirkningsoperasjoner og rekrutteringsforsøk via digitale kanaler.
• Regjeringen har kalt 2026 «totalforsvarsåret».

Ny lov: Digitalsikkerhetsloven trådte i kraft 1. oktober 2025. Den gjennomfører EUs NIS-direktiv og stiller krav til digital sikkerhet hos tilbydere av samfunnsviktige tjenester (energi, transport, helse, drikkevann, digital infrastruktur m.m.). Det nyere NIS2-direktivet er ennå ikke norsk lov.

Vil du finne de nyeste rapportene selv? Søk på nsm.no, pst.no og forsvaret.no, og se om hovedpunktene har endret seg.

Å tenke over: Hva betyr «konsentrasjonsrisiko» for en skole som har alt i Microsoft 365 eller Google Workspace?`);
  d.grid(s, [
    { icon: I.shield, title: "NSM – Risiko (årlig)", body: "Risiko 2026: vesentlige mangler i forebyggende arbeid, og avhengighet av få utenlandske skytjenester." },
    { icon: I.eye, title: "PST – Nasjonal trusselvurdering", body: "2026: ventet flere russiske cyber- og påvirkningsoperasjoner, også via digitale kanaler." },
    { icon: I.gavel, title: "Digitalsikkerhetsloven", body: "I kraft 1. oktober 2025. Krav til samfunnsviktige tjenester (NIS-direktivet)." },
  ], { cols: 3, h: 3.0, card: { iconSize: 0.55, bodySize: 14, titleSize: 16 } });
  d.linkCard(s, 0.5, 4.4, 4.4, 0.7, { title: "Regjeringen: åpne trussel- og risikovurderinger", sub: "Fokus, NTV og Risiko (2026-utgavene)", url: "https://www.regjeringen.no/no/aktuelt/la-frem-arets-apne-trussel-og-risikovurderinger/id3148007/", size: 12 });
  d.linkCard(s, 5.1, 4.4, 4.4, 0.7, { title: "Ny lov om digital sikkerhet", sub: "Regjeringen, 1. oktober 2025", url: "https://www.regjeringen.no/no/aktuelt/ny-lov-om-digital-sikkerhet-trer-i-kraft-i-dag/id3121009/", size: 12 });

  // Personopplysninger
  d.addSection("Personopplysninger");
  s = d.content("Behandlingsgrunnlag: når er det lov?",
`Alle som behandler personopplysninger (samler inn, lagrer, deler, bruker) må ha et behandlingsgrunnlag etter personvernforordningen (GDPR) artikkel 6. Det finnes seks:
1. Samtykke – frivillig, informert og kan trekkes tilbake.
2. Avtale – nødvendig for å oppfylle en avtale (f.eks. adresse for å sende en pakke).
3. Rettslig forpliktelse – loven krever det (f.eks. regnskap).
4. Vitale interesser – for å beskytte liv og helse.
5. Offentlig myndighet / allmennhetens interesse – f.eks. skolens behandling av elevopplysninger.
6. Berettiget interesse – en interesseavveining der virksomhetens behov veies mot personvernet.

Særlige kategorier (artikkel 9) – det mange kaller «sensitive personopplysninger»: helse, etnisk opprinnelse, religion, politisk syn, seksuell orientering, fagforeningsmedlemskap, genetiske og biometriske data. Utgangspunktet er at det er FORBUDT å behandle disse, med noen unntak (f.eks. uttrykkelig samtykke).

Fingeravtrykk og ansiktsgjenkjenning for å identifisere personer er biometri – en kobling til presentasjonen om kontoer og autentisering.

Datatilsynet har en egen veileder om behandlingsgrunnlag (lenke på lysbildet). Risikolab har en quiz om behandlingsgrunnlag.`);
  d.grid(s, [
    { title: "Samtykke" }, { title: "Avtale" }, { title: "Rettslig forpliktelse" },
    { title: "Vitale interesser" }, { title: "Offentlig oppgave" }, { title: "Berettiget interesse" },
  ], { cols: 3, x: 0.5, w: 5.2, y: 1.3, h: 2.4, gap: 0.12, card: { titleSize: 14 } });
  s.addText("Seks lovlige grunnlag (GDPR art. 6)", { x: 0.5, y: 3.8, w: 5.2, h: 0.4, fontSize: 13, color: C.accent1, isTextBox: true, margin: 0 });
  d.card(s, 6.0, 1.3, 3.5, 3.6, { icon: I.heart, iconBg: C.accent4, title: "Særlige kategorier – i utgangspunktet forbudt", body: ["Helse", "Etnisitet og religion", "Politisk syn", "Seksuell orientering", "Biometri og genetikk", "Fagforening"], titleSize: 15, bodySize: 13 });
  d.linkCard(s, 0.5, 4.3, 5.2, 0.65, { title: "Datatilsynet: veileder om behandlingsgrunnlag", sub: "datatilsynet.no", url: "https://www.datatilsynet.no/rettigheter-og-plikter/virksomhetenes-plikter/behandlingsgrunnlag/veileder-om-behandlingsgrunnlag/", size: 12 });

  // Sletting av personopplysninger
  s = d.content("Sletting av personopplysninger",
`Prinsippet om lagringsbegrensning: Det er ikke lov å oppbevare personopplysninger lenger enn nødvendig. Når formålet er nådd, skal opplysningene slettes eller anonymiseres.

Virksomheten skal slette av eget tiltak – ikke bare når noen ber om det. Er behandlingen basert på samtykke og personen trekker samtykket tilbake, skal opplysningene slettes.

Retten til sletting («retten til å bli glemt», GDPR art. 17): Du kan be en virksomhet slette opplysninger om deg, for eksempel når de ikke lenger er nødvendige eller du trekker samtykket. Retten er ikke absolutt – noe må lagres av hensyn til andre lover (regnskap, arkiv).

Kobling til sikker sletting: Når personopplysninger slettes, må det gjøres på en måte som faktisk fjerner dem (jf. NIST-metodene tidligere).

Dette kan du gjøre selv:
• De fleste tjenester har «Slett kontoen min» i innstillingene.
• Slettmeg.no (NorSIS/NSM) gir råd og hjelp hvis noe om deg ligger ute på nett og du vil ha det fjernet.
• Søkemotorer har egne skjema for å fjerne treff om deg.`);
  d.grid(s, [
    { icon: I.clock, title: "Ikke lenger enn nødvendig", body: "Når formålet er nådd, skal opplysningene slettes – av virksomheten selv." },
    { icon: I.ban, title: "Samtykke trukket tilbake", body: "Da skal opplysninger som bygger på samtykket slettes." },
    { icon: I.eraser, title: "Retten til å bli glemt", body: "Du kan be om sletting (GDPR art. 17). Retten er ikke absolutt." },
  ], { cols: 3, h: 2.9, card: { iconSize: 0.55, bodySize: 14, titleSize: 16 } });
  d.linkCard(s, 0.5, 4.3, 4.4, 0.7, { title: "Slettmeg.no", sub: "Hjelp til å fjerne innhold om deg", url: "https://slettmeg.no/" });
  d.linkCard(s, 5.1, 4.3, 4.4, 0.7, { title: "Datatilsynet", sub: "Personvern og dine rettigheter", url: "https://www.datatilsynet.no/" });

  // Praktisk øving
  d.addSection("Praktisk og ressurser");
  s = d.content("Praktisk øving: «slettet» betyr ikke borte",
`Denne øvingen viser i praksis at «slettet» ikke betyr borte. Den gjøres i par og krever en minnepinne som kan tømmes, og et gjenopprettingsprogram. PhotoRec (CGSecurity) er gratis og åpen kildekode, og finnes til Windows, macOS og Linux. På skolens maskiner kan det være nødvendig å avklare med IT-avdelingen om programmet kan kjøres.

Gjennomføring:
1. Legg 5–10 bilder og dokumenter på en tom minnepinne.
2. Slett filene og tøm papirkurven. Hurtigformater deretter pinnen.
3. Kjør PhotoRec mot pinnen. Hvor mange filer fikk du tilbake?
4. Overskriv pinnen (Windows: full formatering, som skriver nuller over hele pinnen – eller et sletteprogram) og prøv igjen.
5. Skriv en kort rapport: Hva skjedde i hvert steg, og hva betyr det for en som skal selge en brukt PC eller mobil? Arbeidsboka har et rapportskjema.

Etikk: Bruk bare egne pinner med testfiler. Å gjenopprette data fra andres utstyr uten tillatelse kan være ulovlig. Dette knytter øvingen til kjerneelementet etikk, lovverk og yrkesutøvelse.

På minnepinner og SSD kan resultatet variere fordi kontrolleren flytter data rundt. Det henger sammen med lysbildet om SSD.`);
  ["Legg testfiler på en tom minnepinne", "Slett, tøm papirkurven og hurtigformater", "Gjenopprett med PhotoRec – hva fikk dere tilbake?", "Overskriv pinnen og prøv igjen", "Skriv en kort rapport med anbefaling"].forEach((t, i) => {
    const y = 1.25 + i * 0.72;
    s.addShape(d.p.ShapeType.ellipse, { x: 0.5, y, w: 0.5, h: 0.5, fill: { color: C.accent1 }, line: { color: C.accent1, width: 0 }, objectName: "Stegsirkel" });
    s.addText(String(i + 1), { x: 0.5, y, w: 0.5, h: 0.5, fontSize: 16, bold: true, color: C.background1, align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addText(t, { x: 1.2, y: y - 0.05, w: 4.3, h: 0.6, fontSize: 15, color: C.text1, valign: "middle", isTextBox: true, margin: 0, objectName: "Stegtekst" });
  });
  d.card(s, 5.8, 1.25, 3.7, 1.75, { icon: I.ban, iconBg: C.accent4, title: "Etisk ramme", body: "Bare egne pinner og testfiler. Andres data er ikke ditt å gjenopprette.", bodySize: 13, iconLeft: true, iconSize: 0.5 });
  d.linkCard(s, 5.8, 3.2, 3.7, 0.8, { title: "PhotoRec (CGSecurity)", sub: "Gratis gjenopprettingsprogram", url: "https://www.cgsecurity.org/wiki/PhotoRec" });
  d.linkCard(s, 5.8, 4.15, 3.7, 0.8, { title: "NDLA: Sikker sletting", sub: "Fagstoff", url: G.NDLA + "sikker-sletting/52d69005a3" });

  // Interaktivt
  s = d.content("Interaktivt og oppgaver",
`Interaktive aktiviteter og oppgaver til temaet:

• Risikolab: Lag din egen risikomatrise for seks hendelser, velg tiltak og se risikoen endre seg – med et tekstsammendrag du kan lime inn i dokumentasjonen din. I tillegg: sortering av tiltak i NSMs fire kategorier, «Hvordan slette?», «Når er det lov?» (behandlingsgrunnlag) og «Hvem kontakter du?».
• NDLA «Oppgaver om risikovurdering»: en enkel risikovurdering å gjennomføre selv.
• NDLA «Oppgaver om fysisk og logisk sikkerhet»: kobler grunnprinsippene til skolen og hjemmet.
• Du bestemmer (Datatilsynet og Udir): temaene «Personvern» og «Digitale spor».
• NDLA «Reflekter over sosiale medier og personvern»: refleksjonsoppgave om personopplysninger.
• NSM har et gratis veiledningsdokument og et regneark for risikovurdering basert på grunnprinsippene – slik profesjonelle gjør det.

Risikolab ligger på https://olewol.github.io/datasikkerhet/ sammen med presentasjonene og arbeidsbøkene.`);
  d.linkGrid(s, [
    { title: "Risikolab", sub: "Risikomatrise, sletting og personvern", url: G.RISIKO },
    { title: "Oppgaver om risikovurdering", sub: "NDLA · oppgave", url: G.NDLA + "oppgaver-om-risikovurdering/74e010ef5b" },
    { title: "Oppgaver om fysisk og logisk sikkerhet", sub: "NDLA · oppgave", url: G.NDLA + "oppgaver-om-fysisk-og-logisk-sikkerhet/8c0e93a023" },
    { title: "Du bestemmer: Personvern", sub: "Datatilsynet og Udir", url: "https://www.dubestemmer.no/" },
    { title: "Reflekter over sosiale medier og personvern", sub: "NDLA · oppgave", url: "https://ndla.no/r/teknologiforstaelse-im-ikm-vg1/reflekter-over-sosiale-medier-og-personvern/9840cd5c70" },
    { title: "NSM: Risikovurdering av IKT-systemer", sub: "Veileder (PDF)", url: "https://nsm.no/getfile.php/136603-1718717207/NSM/Filer/Bildegalleri/Bilder%20til%20grunnprinsipper/Risikovurdering%20av%20IKT-systemer.pdf" },
  ], { cols: 2, h: 3.75 });

  // NDLA fagstoff
  s = d.content("Fagstoff på NDLA",
`Lenkene går til NDLA, Teknologiforståelse (IM-IKM vg1), emnene Datasikkerhet og Personvern.

NDLA-artikkelen «Norske IKT-sikkerhetsorganisasjoner» kan omtale organiseringen slik den var da artikkelen ble skrevet. Sammenlign med lysbildet «Hvem gjør hva?»: Hva har endret seg, og hvordan finner du ut hva som gjelder nå? Det er en god kildekritisk øvelse.`);
  d.linkGrid(s, [
    { title: "Vurdere risiko", sub: "NDLA · fagstoff", url: G.NDLA + "vurdere-risiko/3ef5e8dda1" },
    { title: "Risikoanalyse", sub: "NDLA · fagstoff", url: G.NDLA + "risikoanalyse/4ebd88072a" },
    { title: "Skadepyramiden", sub: "NDLA · fagstoff", url: G.NDLA + "skadepyramiden/63fa2fea78" },
    { title: "Sikker sletting", sub: "NDLA · fagstoff", url: G.NDLA + "sikker-sletting/52d69005a3" },
    { title: "Norske IKT-sikkerhetsorganisasjoner", sub: "NDLA · fagstoff", url: G.NDLA + "norske-ikt-sikkerhetsorganisasjoner/679ebc6398" },
    { title: "Personvernprinsippene", sub: "NDLA · fagstoff", url: G.NDLA + "personvernprinsippene/80da5a4576" },
    { title: "Personopplysningsloven", sub: "NDLA · fagstoff", url: G.NDLA + "personopplysningsloven/c11fad08e4" },
    { title: "Datatilsynet", sub: "NDLA · fagstoff", url: G.NDLA + "datatilsynet/f8f557c533" },
  ], { cols: 2, h: 3.85, ch: 0.8 });

  // Ressurser
  s = d.content("Lenker og ressurser",
`Alle kortene er klikkbare i lysbildefremvisningen.

NSM har i perioder gratis e-læringskurs om grunnprinsippene, blant annet under Nasjonal sikkerhetsmåned i oktober. Se nsm.no.`);
  d.linkGrid(s, [
    { title: "NIST SP 800-88 Rev. 2", sub: "Standard for sikker sletting", url: "https://csrc.nist.gov/pubs/sp/800/88/r2/final" },
    { title: "Politiet: datakriminalitet", sub: "Anmeld eller tips", url: "https://www.politiet.no/rad/datakriminalitet" },
    { title: "Datatilsynet", sub: "Personvern og GDPR", url: "https://www.datatilsynet.no/" },
    { title: "Nettvett.no / NorSIS", sub: "Råd for privatpersoner", url: "https://nettvett.no/" },
    { title: "Digdir", sub: "Digitaliseringsdirektoratet", url: "https://www.digdir.no/" },
    { title: "Slettmeg.no", sub: "Hjelp til å fjerne innhold om deg", url: "https://slettmeg.no/" },
  ], { cols: 2, h: 3.75 });

  await d.save("/home/claude/out2/Datasikkerhet 3 - Grunnprinsipper, risiko, sletting og organisasjoner.pptx");
})();
