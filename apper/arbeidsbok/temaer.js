/* Innholdet i arbeidsbøkene. Felttyper:
   area (tekstfelt), text, choice (ett valg), check (sjekkliste), table, scale (egenvurdering),
   note (bare tekst), apps (resultater fra appene), rule321 (sjekk av backup-planen).
   req: true betyr at feltet må fylles ut før dokumentet kan lastes ned. */
window.TEMAER = (function () {
  const JNV = ["Ja", "Nei", "Vet ikke"];
  const SK = ["1", "2", "3", "4"];
  return {
    1: {
      title: "Kontoer, passord og sporing", short: "Kontoer og passord", color: "#4F46E5", deck: "1-kontoer-passord-sporing",
      apps: [{ name: "Kontosjekk", url: "../kontosjekk/", key: "ds-kontosjekk", parts: { phish: "Phishing-detektiv", faktor: "Vet, har eller er?", totrinn: "Er dette totrinn?", kit: "KIT-sortering" } }],
      goals: ["forklare de tre autentiseringsfaktorene og hvorfor totrinnsbekreftelse beskytter", "lage og vurdere passord etter dagens anbefalinger – og bruke passordbehandler", "kjenne igjen varseltegn på svindel, også når KI brukes", "forklare KIT-modellen med egne eksempler", "beskrive hvordan du spores på nett, og velge tiltak som begrenser det"],
      before: [
        { id: "f1", type: "area", label: "Hva tenker du på når du hører ordet «datasikkerhet»?", rows: 3 },
        { id: "f2", type: "text", label: "Hvor mange kontoer tror du at du har? (spill, skole, sosiale medier, butikker, apper)", ph: "Et tall er nok" },
      ],
      during: [
        { id: "kontoer", type: "table", label: "Min kontooversikt", hint: "Skriv opp de viktigste kontoene dine. Du trenger ikke skrive brukernavn eller passord.", cols: [{ l: "Tjeneste" }, { l: "Unikt passord?", o: JNV }, { l: "Totrinn på?", o: JNV }, { l: "Hvor viktig?", o: ["Høy", "Middels", "Lav"] }], n: 6, add: true },
        { id: "svindel", type: "area", label: "En svindelmelding du har fått eller sett", hint: "Beskriv meldingen kort. Hvilke varseltegn hadde den? Hvilke av de fire knepene (hastverk, autoritet, få deg til å gjøre jobben, usporbar betaling) ble brukt?" },
        { id: "hibp", type: "choice", label: "Have I Been Pwned: Var e-postadressen din med i en datalekkasje?", hint: "Skriv aldri inn passordet ditt på slike sider – bare e-postadressen.", o: ["Ja", "Nei", "Sjekket ikke"] },
        { id: "hibp2", type: "area", label: "Hva gjorde du – eller hva bør du gjøre – etter sjekken?", rows: 2 },
        { id: "cyt", type: "table", label: "Cover Your Tracks: hvor sporbar er nettleseren din?", hint: "Test på coveryourtracks.eff.org. Prøv gjerne to nettlesere.", cols: [{ l: "Nettleser" }, { l: "Blokkerer sporere?", o: ["Ja", "Delvis", "Nei"] }, { l: "Unikt fingeravtrykk?", o: ["Ja", "Nei"] }], n: 2, add: true },
        { id: "pos", type: "area", label: "App-tillatelser på mobilen", hint: "Innstillinger → Personvern → Posisjon. Hvilke apper har tilgang «alltid»? Endret du noe?", rows: 2 },
        { id: "kit", type: "table", label: "KIT med egne eksempler", cols: [{ l: "Mål" }, { l: "Eksempel på brudd" }, { l: "Tiltak som beskytter" }], fixed: ["Konfidensialitet", "Integritet", "Tilgjengelighet"] },
        { id: "apps", type: "apps" },
      ],
      after: [
        { id: "r1", type: "area", req: true, label: "Har du lange, unike passord på de viktigste kontoene dine? Hva vil du gjøre annerledes – og hvorfor?" },
        { id: "r2", type: "area", req: true, label: "Hvilken type totrinnsbekreftelse bruker du på e-postkontoen din? Hvorfor er nettopp e-postkontoen så viktig å beskytte?" },
        { id: "r3", type: "area", req: true, label: "Hvordan kan du avsløre en svindelmelding som er skrevet på feilfritt norsk?" },
        { id: "r4", type: "area", req: true, label: "Hvilken ÉN ting skal du fikse på kontoene dine, og når?" },
      ],
    },
    2: {
      title: "Skadelig programvare", short: "Skadevare", color: "#B91C1C", deck: "2-skadelig-programvare",
      apps: [{ name: "Angrepet!", url: "../angrepet/", key: "ds-angrepet", parts: { spill: "Hendelsesspillet", match: "Hvilken skadevare?", backup: "Backup-planleggeren" } }],
      goals: ["skille mellom de vanligste typene skadelig programvare", "forklare hvordan skadevare kommer inn på en enhet eller i et nettverk", "bruke norske eksempler til å beskrive konsekvenser for virksomheter og samfunn", "anbefale og begrunne tiltak, blant annet oppdatering og backup etter 3-2-1", "avsløre phishing og vurdere kilder kritisk"],
      before: [
        { id: "f1", type: "area", label: "Hvilke typer skadelig programvare kjenner du til fra før? Skriv det du kommer på.", rows: 3 },
        { id: "f2", type: "area", label: "Har du eller noen du kjenner hatt virus eller skadevare? Hva skjedde? (valgfritt)", rows: 3 },
      ],
      during: [
        { id: "ekspert", type: "choice", label: "Ekspertgruppe: Hvilken type skadevare har du/gruppen?", o: ["Virus", "Orm", "Trojaner", "Løsepengevirus", "Spionvare", "Passordtyv", "Reklamevare", "Botnett"] },
        { id: "e1", type: "area", label: "Hva er det?", rows: 3 },
        { id: "e2", type: "area", label: "Hvordan smitter det?", rows: 3 },
        { id: "e3", type: "area", label: "Et kjent eksempel (gjerne fra de siste fem årene)", rows: 3 },
        { id: "e4", type: "area", label: "Hvordan beskytter man seg?", rows: 3 },
        { id: "kilder", type: "table", label: "Kilder", hint: "Minst to kilder, gjerne én norsk. Bruk de fire spørsmålene om kildekritikk.", cols: [{ l: "Kilde (navn eller lenke)" }, { l: "Hvorfor er den troverdig?" }], n: 3, add: true },
        { id: "vaner", type: "table", label: "De seks vanene – slik er det hos meg", cols: [{ l: "Vane" }, { l: "Status", o: ["Gjør det", "Delvis", "Gjør det ikke"] }, { l: "Neste steg" }], fixed: ["Oppdaterer alt automatisk", "Antivirus er slått på", "Tar backup av det viktigste", "Unike passord og totrinn", "Laster ned fra offisielle kilder", "Stopper og tenker før jeg klikker"] },
        { id: "backup", type: "table", label: "Min backup-plan (3-2-1)", hint: "Originalen teller som én kopi.", cols: [{ l: "Kopi" }, { l: "Hvor ligger den?" }, { l: "Lagringstype", o: ["PC/mobil", "Ekstern disk", "Minnepinne", "Skylagring", "Annet"] }, { l: "Frakoblet eller et annet sted?", o: ["Ja", "Nei"] }], fixed: ["1 (originalen)", "2", "3"] },
        { id: "b321", type: "rule321", of: "backup" },
        { id: "varsel", type: "area", label: "Avslør svindelen: varseltegn i e-posten og SMS-en på lysbildet", hint: "Finn minst tre varseltegn i hvert eksempel." },
        { id: "apps", type: "apps" },
      ],
      after: [
        { id: "r1", type: "area", req: true, label: "Hva hadde Hydro som Østre Toten manglet? Hva betyr det for hvordan du tar backup selv?" },
        { id: "r2", type: "area", req: true, label: "De fleste angrep handler om mennesker og passord, ikke genial hacking. Hva betyr det for deg?" },
        { id: "r3", type: "area", req: true, label: "Hvilken av de seks vanene er viktigst for deg å forbedre, og hvordan skal du gjøre det?" },
        { id: "r4", type: "area", req: true, label: "Bremanger-angrepet: Hvordan kan et digitalt angrep påvirke trygghet og tillit i samfunnet?" },
      ],
    },
    3: {
      title: "Grunnprinsipper, risiko og sletting", short: "Risiko og sletting", color: "#2F6B8A", deck: "3-grunnprinsipper-risiko-sletting",
      apps: [{ name: "Risikolab", url: "../risikolab/", key: "ds-risikolab", parts: { gp: "NSMs fire kategorier", slett: "Hvordan slette?", gdpr: "Når er det lov?", hvem: "Hvem kontakter du?" } }],
      goals: ["gjøre rede for de fire kategoriene i NSMs grunnprinsipper med egne eksempler", "vurdere risiko som sannsynlighet × konsekvens og bruke en risikomatrise", "velge riktig slettemetode for harddisk, SSD og mobil – og begrunne valget", "forklare hvem som gjør hva i norsk informasjonssikkerhet, og hvordan et brudd anmeldes", "gjøre rede for behandlingsgrunnlag og sletting av personopplysninger"],
      before: [
        { id: "f1", type: "area", label: "Hva betyr ordet «risiko» for deg? Gi et eksempel fra hverdagen.", rows: 3 },
        { id: "f2", type: "area", label: "Hva gjorde du (eller familien) med dataene sist dere solgte eller ga bort en mobil eller PC?", rows: 2 },
      ],
      during: [
        { id: "gp", type: "table", label: "Grunnprinsippene brukt på min egen hverdag", cols: [{ l: "Kategori" }, { l: "Dette gjør jeg i dag" }, { l: "Dette burde jeg gjøre" }], fixed: ["1 · Identifisere og kartlegge", "2 · Beskytte og opprettholde", "3 · Oppdage", "4 · Håndtere og gjenopprette"] },
        { id: "risiko", type: "table", risk: true, label: "Min risikovurdering", hint: "Sannsynlighet og konsekvens fra 1 (lav) til 4 (svært høy). Risikoen regnes ut som sannsynlighet × konsekvens.", cols: [{ l: "Hendelse" }, { l: "Sannsynlighet", o: SK }, { l: "Konsekvens", o: SK }, { l: "Risiko", calc: true }, { l: "Tiltak" }], n: 5, add: true, prefill: ["Mister mobilen uten skjermlås", "Løsepengevirus på skolens server", "Glemmer å logge ut på en skole-PC", "Datalekkasje fra en app jeg bruker", ""] },
        { id: "selg", type: "check", label: "Sjekkliste før du selger eller gir bort en enhet", items: ["Backup av det jeg vil beholde, også gjenopprettingskoder", "Logget ut av Apple-ID/Google og slått av «Finn enheten min»", "Fjernet enheten fra BankID, Vipps og kodeappen", "Sjekket at lagringen er kryptert", "Tilbakestilt til fabrikkinnstillinger («Fjern alt»)", "Tatt ut SIM-kort og minnekort", "Ødelagt disk: destruert eller levert til sertifisert sletting"] },
        { id: "photorec", type: "table", label: "Sletteøving: «slettet» betyr ikke borte", hint: "Bruk bare egne pinner med testfiler.", cols: [{ l: "Steg" }, { l: "Antall filer funnet" }, { l: "Kommentar" }], fixed: ["Etter sletting og tømt papirkurv", "Etter hurtigformatering", "Etter full overskriving"] },
        { id: "photorec2", type: "area", label: "Hva betyr resultatet for en som skal selge en brukt PC eller mobil?", rows: 3 },
        { id: "gdpr", type: "area", label: "Et eksempel fra din hverdag der noen behandler opplysninger om deg", hint: "Hvem behandler opplysningene, og hvilket av de seks behandlingsgrunnlagene tror du de bruker?" },
        { id: "apps", type: "apps" },
      ],
      after: [
        { id: "r1", type: "area", req: true, label: "Forklar forskjellen på sannsynlighet og risiko med et eget eksempel." },
        { id: "r2", type: "area", req: true, label: "Hvordan ville du slettet en SSD før salg? Hvorfor virker ikke avmagnetisering på den?" },
        { id: "r3", type: "area", req: true, label: "Hvem kontakter du hvis du blir utsatt for datakriminalitet, og hva bør en anmeldelse inneholde?" },
        { id: "r4", type: "area", req: true, label: "Hvordan kan sikker sletting gjøre det mer bærekraftig å gjenbruke eller kassere utstyr?" },
      ],
    },
    4: {
      title: "Kryptering", short: "Kryptering", color: "#00875A", deck: "4-kryptering",
      apps: [{ name: "Kryptolab", url: "../kryptolab/", key: "kryptolab-v1", missions: 10 }],
      goals: ["forklare klartekst, nøkkel, algoritme og chiffertekst", "skille mellom symmetrisk og asymmetrisk kryptering og hashing, med eksempler", "forklare hvordan HTTPS bruker begge typene kryptering", "vurdere hva kryptering beskytter mot – og hva den ikke beskytter mot", "drøfte for og mot bakdører i krypterte tjenester"],
      before: [
        { id: "f1", type: "area", label: "Hvor tror du at du har brukt kryptering i dag?", rows: 3 },
        { id: "f2", type: "area", label: "Hva tror du hengelåsen i adressefeltet betyr?", rows: 2 },
      ],
      during: [
        { id: "caesar", type: "table", label: "Cæsar for hånd", cols: [{ l: "" }, { l: "Svar" }], fixed: ["Navnet mitt i klartekst", "Nøkkel jeg valgte", "Navnet mitt kryptert", "Klarte noen å knekke det?"] },
        { id: "nokler", type: "area", label: "Hvor mange nøkler finnes i Cæsar-chifferet, og hvorfor er det et problem?", rows: 2 },
        { id: "sert", type: "table", label: "Sertifikatsjekk", hint: "Klikk på hengelåsen i nettleseren og se på sertifikatet.", cols: [{ l: "Nettside" }, { l: "Utstedt av" }, { l: "Gyldig til" }], n: 3, add: true },
        { id: "enheter", type: "table", label: "Er enhetene mine kryptert?", hint: "Windows: Innstillinger → Personvern og sikkerhet → Enhetskryptering. Mac: FileVault. Mobil: kryptert når du har skjermlås.", cols: [{ l: "Enhet" }, { l: "Kryptert?", o: JNV }, { l: "Hvordan sjekket jeg?" }], fixed: ["PC", "Mobil"] },
        { id: "e2ee", type: "table", label: "Ende-til-ende-kryptering i appene mine", cols: [{ l: "App" }, { l: "Ende-til-ende?", o: JNV }, { l: "Hvordan fant jeg ut det?" }], n: 4, add: true },
        { id: "bak1", type: "area", label: "Bakdører – de beste argumentene FOR", rows: 3 },
        { id: "bak2", type: "area", label: "Bakdører – de beste argumentene MOT", rows: 3 },
        { id: "bak3", type: "area", label: "Mitt standpunkt, med begrunnelse", rows: 3 },
        { id: "apps", type: "apps" },
      ],
      after: [
        { id: "r1", type: "area", req: true, label: "Forklar forskjellen på symmetrisk og asymmetrisk kryptering, og hvordan begge brukes når du åpner en https-side." },
        { id: "r2", type: "area", req: true, label: "Hvorfor er hashing ikke kryptering? Gi et eksempel på hva hashing brukes til." },
        { id: "r3", type: "area", req: true, label: "Hva beskytter ikke hengelåsen i nettleseren deg mot?" },
        { id: "r4", type: "area", req: true, label: "Hvorfor er kryptering både et forsvarsverktøy og et våpen?" },
      ],
    },
    5: {
      title: "Kryptering – praktiske øvinger", short: "Øvinger", color: "#0F766E", deck: "5-kryptering-ovinger",
      apps: [{ name: "Kryptolab", url: "../kryptolab/", key: "kryptolab-v1", missions: 10 }],
      goals: ["kryptere og dekryptere med Cæsar- og Vigenère-chiffer", "knekke enkle chiffer med rå kraft og frekvensanalyse – og forklare hvorfor det virker", "bruke hashing til å kontrollere at en fil ikke er endret, og forklare et ordbokangrep", "sende en kryptert melding med AES (felles passord) og RSA (nøkkelpar)", "kontrollere en digital signatur og forklare hva den beviser", "begrunne valg av passord ut fra hvor lang tid rå kraft tar"],
      before: [
        { id: "f1", type: "text", label: "Hvem jobber du sammen med i parøvingene? (valgfritt)" },
        { id: "f2", type: "area", label: "Hva husker du fra presentasjonen om kryptering? Skriv tre stikkord eller setninger.", rows: 3 },
      ],
      during: [
        { id: "info", type: "note", html: 'For hver øving: Hva gjorde du, hva skjedde, og hva lærte du? Korte svar holder. Øvingene finner du i <a href="../kryptolab/" target="_blank" rel="noopener">Kryptolab</a>.' },
        ...[["1", "Cæsar og rå kraft"], ["2", "Frekvensanalyse"], ["3", "Vigenère"], ["4", "Hashing og ordbokangrep"], ["5", "Symmetrisk kryptering (AES)"], ["6", "Nøkkelutveksling (rollespill)"], ["7", "Asymmetrisk kryptering (RSA) i par"], ["8", "Digital signatur"], ["9", "Passordstyrke"]]
          .map(([n, t]) => ({ id: "o" + n, type: "table", label: `Øving ${n}: ${t}`, cols: [{ l: "" }, { l: "Svar" }], fixed: ["Hva gjorde jeg?", "Hva skjedde?", "Hva lærte jeg?"], compact: true })),
        { id: "apps", type: "apps" },
      ],
      after: [
        { id: "r1", type: "area", req: true, label: "Hvorfor holder ikke et stort nøkkelrom alene? Bruk frekvensanalyse som eksempel." },
        { id: "r2", type: "area", req: true, label: "Forklar forskjellen på AES, RSA og SHA-256 for en som ikke har vært med." },
        { id: "r3", type: "area", req: true, label: "Hva beviser en digital signatur – og hva beviser den ikke?" },
        { id: "r4", type: "area", req: true, label: "Gi ett råd om passord, og begrunn det med det du så i laben." },
      ],
    },
  };
})();
