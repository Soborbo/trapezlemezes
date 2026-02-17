/**
 * Trapézlemez profil adatok
 *
 * Minden T-típus adatai egy helyen – a termékoldal template
 * (ProfileProductPage.astro) ebből generálja az oldalakat.
 */

export interface ProfileFaq {
  question: string;
  answer: string;
}

export interface ProfileData {
  id: string;
  slug: string;
  profileHeight: number;
  typicalThickness: string;
  coverWidth: string;
  marketPrice: number;
  marketPriceRange: string;
  commonUses: string[];
  typicalSpan: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  heroLead: string;
  description: string;
  strengths: string[];
  limitations: string[];
  whyT18: string[];
  whenNeeded: string;
  faqs: ProfileFaq[];
}

export const PROFILES: Record<string, ProfileData> = {
  T8: {
    id: 'T8',
    slug: 't8-trapezlemez',
    profileHeight: 8,
    typicalThickness: '0.3–0.5mm',
    coverWidth: '1100–1150mm',
    marketPrice: 1900,
    marketPriceRange: '1 800 – 2 200 Ft/m²',
    commonUses: [
      'Falburkolat, homlokzat',
      'Könnyű kerítés',
      'Belső válaszfal burkolat',
      'Ideiglenes fedés, fészer',
    ],
    typicalSpan: '40–60cm',
    seoTitle: 'T8 trapézlemez ár 2026 | Méretek, jellemzők | Trapezlemezes.hu',
    seoDescription: 'T8 trapézlemez: 8mm profilmagasság, falburkolathoz és könnyű kerítéshez. Piaci árak, méretek, típusok. Kérjen ajánlatot – 48 óra gyártás, 20 év garancia a T18 alternatívára.',
    h1: 'T8 trapézlemez – mire jó és mikor érdemes mást választani?',
    heroLead: 'A T8 a legalacsonyabb profilú trapézlemez a piacon. Falburkolathoz és könnyű kerítéshez megfelelő, de tetőfedésre és komolyabb szerkezeti felhasználásra gyenge. Ha tartósságot és biztonságot keresel, érdemes erősebb alternatívát választani.',
    description: 'A T8 (8mm profilmagasság) a legkisebb és legolcsóbb trapézlemez. A bordák alig emelkednek ki, ezért sima, esztétikus felületet ad falburkolathoz. Ugyanakkor a kis bordamagasság miatt minimális a teherbírása – tetőre vagy nagyobb terhelésre nem alkalmas.',
    strengths: [
      'Legalacsonyabb ár a piacon',
      'Sima, esztétikus megjelenés falburkolatra',
      'Könnyű, egyszerű kezelés',
      'Kis bordamagasság – nem áll ki a faltól',
    ],
    limitations: [
      'Tetőfedésre nem alkalmas – túl gyenge a hó- és szélterheléshez',
      'Maximális alátámasztási távolság 40-60cm – nagyon sűrű vázszerkezet kell',
      'Könnyen deformálódik szállítás és szerelés közben',
      'Rövid élettartam: a vékony anyag gyorsabban korrodál',
    ],
    whyT18: [
      'A T18 0.5mm többszörösen erősebb, mint a T8 0.4mm – tetőre is alkalmas',
      'Ritkább alátámasztás kell → kevesebb szelemen → olcsóbb szerkezet',
      'Az árkülönbség minimális: ~2 200 vs 2 640 Ft/m²',
      '20 év garancia a T18-ra – a T8-nál jellemzően 5-10 év',
      '48 órás gyártás méretre vágva',
    ],
    whenNeeded: 'Ha kizárólag falburkolatot csinálsz, ahol nincs terhelés és az esztétika (sima felület) a legfontosabb.',
    faqs: [
      { question: 'Mennyibe kerül a T8 trapézlemez?', answer: 'A piacon a T8 trapézlemez ára jellemzően 1 800 – 2 200 Ft/m² között mozog, vastagságtól és bevonattól függően. Horganyzott natúr olcsóbb, festett színes drágább.' },
      { question: 'T8 trapézlemez tetőre alkalmas?', answer: 'Nem ajánlott. A T8 8mm-es profilmagassága túl alacsony ahhoz, hogy érdemi hó- vagy szélterhelést bírjon. Tetőhöz minimum T18 vagy erősebb profil szükséges.' },
      { question: 'Milyen vastagságban kapható a T8?', answer: 'A piacon jellemzően 0.3mm-től 0.5mm-ig kapható. A legelterjedtebb a 0.4mm-es változat. Fontos: az alacsony profilmagasság miatt még 0.5mm-es vastagság mellett is gyenge a teherbírás.' },
      { question: 'Mi a különbség a T8 és T18 között?', answer: 'A T18-nak 18mm-es bordája van (a T8 dupláját meghaladja), ezért sokkal merevebb és erősebb. A T18 0.5mm alkalmas tetőre, kerítésre és falburkolatra is – míg a T8 csak falburkolatra és könnyű kerítésre.' },
    ],
  },

  T12: {
    id: 'T12',
    slug: 't12-trapezlemez',
    profileHeight: 12,
    typicalThickness: '0.35–0.5mm',
    coverWidth: '1100–1150mm',
    marketPrice: 2200,
    marketPriceRange: '2 100 – 2 500 Ft/m²',
    commonUses: [
      'Kerítés',
      'Könnyű tetőfedés (fészer, garázs)',
      'Falburkolat',
      'Ideiglenes építmények',
    ],
    typicalSpan: '50–70cm',
    seoTitle: 'T12 trapézlemez ár 2026 | Méretek, típusok | Trapezlemezes.hu',
    seoDescription: 'T12 trapézlemez: 12mm profil, kerítéshez és könnyű tetőkhöz. Piaci árak, méretek. Kérjen ajánlatot – erősebb T18 alternatíva 2 640 Ft/m²-tól, 20 év garanciával.',
    h1: 'T12 trapézlemez – árak, jellemzők és alternatíva 2026',
    heroLead: 'A T12 trapézlemez a piac egyik legelterjedtebb, alapkategóriás terméke. Kerítéshez gyakran választják, de tetőfedéshez már limitált. Ha tartós megoldást keresel, érdemes megismerni az erősebb alternatívákat is.',
    description: 'A T12 (12mm profilmagasság) a leggyakrabban kerítéshez használt trapézlemez. Az alacsony ára vonzó, de a vékony anyag (jellemzően 0.4mm) és kis borda limitálja az alkalmazási területet. Tetőfedésre csak rövid alátámasztási távolsággal, kis terhelésre használható.',
    strengths: [
      'Alacsony ár – a piacon a legolcsóbb tetőre is használható profil',
      'Széleskörűen elérhető, sok beszállítónál raktáron',
      'Kerítéshez népszerű és bevált választás',
      'Egyszerű szerelés',
    ],
    limitations: [
      'Tetőfedésre csak 50-70cm-es alátámasztási távolsággal',
      'Szélben „dübörög" – a vékony anyag rezonál',
      'Gyorsabb korrózió a vékony cink-/festékréteg miatt',
      'Nagyobb terhelésekhez (hó, szél) nem elegendő',
    ],
    whyT18: [
      'A T18 0.5mm többszörösen erősebb – szélesebb alátámasztás is elég',
      'Alig drágább: ~2 200 vs 2 640 Ft/m², de a szerkezet összköltségében megtakarítás',
      'Kevesebb szelemen kell → a vázszerkezeten spórolsz',
      '20 év garancia svéd acélra – a T12-nél jellemzően 5 év',
      'Tetőre, kerítésre, falburkolatra egyaránt alkalmas',
    ],
    whenNeeded: 'Ha kizárólag kerítést építesz minimális költségvetéssel, és nem számít a hosszú távú tartósság.',
    faqs: [
      { question: 'Mennyibe kerül a T12 trapézlemez?', answer: 'A T12 trapézlemez piaci ára 2 100 – 2 500 Ft/m² között mozog. Horganyzott natúr olcsóbb, RAL színes drágább. Az ár vastagságtól és bevonattípustól is függ.' },
      { question: 'T12 trapézlemez alkalmas tetőre?', answer: 'Feltételesen igen, de csak rövid, 50-70cm-es szelementávolsággal és alacsony hó-/szélterhelésű területen. Komolyabb tetőhöz erősebb profilt (T18 vagy T25) ajánlunk.' },
      { question: 'T12 vagy T18 kerítéshez – melyik a jobb?', answer: 'Kerítéshez mindkettő megfelelő, de a T18 0.5mm merevebb, nem „dübörög" szélben, és 20 év garanciát adunk rá. Az árkülönbség minimális, a tartósságkülönbség jelentős.' },
      { question: 'Milyen széles egy T12 trapézlemez?', answer: 'A T12 lemezek jellemzően 1100-1150mm hasznos szélességűek. A mi T18 lemezünk 1100mm hasznos szélességű.' },
    ],
  },

  T14: {
    id: 'T14',
    slug: 't14-trapezlemez',
    profileHeight: 14,
    typicalThickness: '0.4–0.5mm',
    coverWidth: '1100–1150mm',
    marketPrice: 2400,
    marketPriceRange: '2 300 – 2 700 Ft/m²',
    commonUses: [
      'Kerítés',
      'Garázs, fészer tetőfedés',
      'Falburkolat',
      'Melléképületek',
    ],
    typicalSpan: '60–80cm',
    seoTitle: 'T14 trapézlemez ár 2026 | Méretek, jellemzők | Trapezlemezes.hu',
    seoDescription: 'T14 trapézlemez: 14mm profil, kerítéshez és garázstetőhöz. Piaci árak 2026-ban. Kérjen ajánlatot – T18 0.5mm alternatíva ugyanabban az árkategóriában, de erősebb.',
    h1: 'T14 trapézlemez – mikor éri meg, és mikor válassz mást?',
    heroLead: 'A T14 trapézlemez a T12 és T18 között helyezkedik el – kerítéshez és könnyű tetőkhöz használják. De vajon megéri-e a T14, amikor hasonló áron erősebb alternatíva is elérhető?',
    description: 'A T14 (14mm profilmagasság) egy átmeneti profil: erősebb a T12-nél, de gyengébb a T18-nál. A piacon 0.4mm-es vastagságban a leggyakoribb. Garázs- és fészertetőhöz, valamint kerítéshez gyakran választják, de az ár-érték aránya nem optimális az erősebb alternatívákhoz képest.',
    strengths: [
      'Erősebb a T12-nél – alkalmasabb tetőfedésre',
      'Kerítésnél jobb szélállóság, mint a T12',
      'Széleskörűen elérhető',
      'Kompakt profilmagasság – esztétikus',
    ],
    limitations: [
      'Alig drágább a T18-nál, de érezhetően gyengébb',
      'Tetőfedéshez 60-80cm-es alátámasztási távolság ajánlott',
      'Nem igazán „kategória" – se nem olcsó (mint a T12), se nem erős (mint a T18)',
      'Kevés gyártó specializálódik T14-re',
    ],
    whyT18: [
      'A T18 alig drágább (~2 400 vs 2 640 Ft/m²), de érezhetően erősebb és merevebb',
      'Szélesebb szelementávolsággal használható → kevesebb szelemen → olcsóbb összköltség',
      'Svéd acélból, 0.5mm vastagságban gyártjuk – a piaci T14 jellemzően 0.4mm',
      '48 óra gyártási idő, méretre vágva',
      '20 év garancia – a T14-nél jellemzően 5-10 év',
    ],
    whenNeeded: 'Ha meglévő T14-es rendszerhez kell bővítés, és nem cserélhető az egész felület.',
    faqs: [
      { question: 'Mennyibe kerül a T14 trapézlemez?', answer: 'A T14 piaci ára 2 300 – 2 700 Ft/m² között mozog. Ez nagyon közel van a T18 árához (2 640 Ft/m² nálunk), ami érezhetően erősebb.' },
      { question: 'Mi a különbség a T14 és T18 között?', answer: 'A profilmagasság 4mm-mel alacsonyabb (14 vs 18mm). De ami igazán számít: a vastagság. A piaci T14 jellemzően 0.4mm, a mi T18-unk 0.5mm – a vastagabb lemez érezhetően erősebb és merevebb.' },
      { question: 'T14 trapézlemez tetőre jó?', answer: 'Kisebb tetőkhöz (garázs, fészer) igen, de 60-80cm-es szelementávolság szükséges. Komolyabb tetőkhöz T18 vagy erősebb profil ajánlott.' },
      { question: 'Érdemes T14-et venni T18 helyett?', answer: 'Általában nem, mert az árkülönbség minimális, de a teljesítménykülönbség jelentős. A T18 0.5mm-kel nagyobb alátámasztási távolság alkalmazható, ami a vázszerkezeten megtakarítást jelent.' },
    ],
  },

  T20: {
    id: 'T20',
    slug: 't20-trapezlemez',
    profileHeight: 20,
    typicalThickness: '0.4–0.6mm',
    coverWidth: '1050–1150mm',
    marketPrice: 2800,
    marketPriceRange: '2 700 – 3 200 Ft/m²',
    commonUses: [
      'Családi ház tető',
      'Garázs, tároló',
      'Ipari épületek (kisebb)',
      'Kerítés (ritkábban)',
    ],
    typicalSpan: '80–100cm',
    seoTitle: 'T20 trapézlemez ár 2026 | Méretek, típusok | Trapezlemezes.hu',
    seoDescription: 'T20 trapézlemez: 20mm profil, családi ház tetőhöz. Piaci árak 2026. Kérjen ajánlatot – T18 0.5mm alternatíva olcsóbban, erősebb acélból, 20 év garanciával.',
    h1: 'T20 trapézlemez – árak, méretek és erősebb alternatíva',
    heroLead: 'A T20 a családi házak tetőfedésénél az egyik leggyakrabban ajánlott profil. 20mm-es bordamagassággal rendelkezik – de a bordamagasság önmagában nem határozza meg a lemez erősségét. A vastagság legalább ennyire fontos.',
    description: 'A T20 (20mm profilmagasság) egy közepes erősségű trapézlemez, amelyet tetőfedésre és ipari felhasználásra egyaránt használnak. A piacon jellemzően 0.4mm vastagságban kapható. Sokan gondolják, hogy a nagyobb borda automatikusan erősebb lemezt jelent – de ez nem feltétlenül igaz.',
    strengths: [
      'Széles körben ismert és elfogadott tetőfedő profil',
      'Sok kivitelező jól ismeri',
      '80-100cm-es szelementávolsággal használható',
      'Tető-kiegészítők (gerincelem, szegély) széles választékban elérhetők',
    ],
    limitations: [
      'A piaci T20 jellemzően 0.4mm vastag – ez korlátozza a tényleges erősségét',
      'Drágább, mint a T18 0.5mm – kevesebb erővel',
      'A nagyobb bordamagasság nem kompenzálja a vastagságkülönbséget',
      'Kerítéshez túl magas profil – esztétikailag nem ideális',
    ],
    whyT18: [
      'A T18 0.5mm erősebb, mint a T20 0.4mm – a vastagság erősebben hat, mint a bordamagasság',
      'Olcsóbb: ~2 800 vs 2 640 Ft/m² – és mégis erősebb',
      'Svéd SSAB acélból gyártjuk – prémium alapanyag',
      'Ritkább szelementávolsággal használható → kevesebb szelemen → olcsóbb szerkezet',
      '48 óra gyártás, 20 év garancia',
    ],
    whenNeeded: 'Ha meglévő T20-as tetőhöz kell bővítés (a profilok nem illeszkednek egymáshoz), vagy ha a kivitelező kifejezetten T20-at ír elő.',
    faqs: [
      { question: 'Mennyibe kerül a T20 trapézlemez?', answer: 'A T20 piaci ára 2 700 – 3 200 Ft/m² között mozog vastagságtól és bevonattól függően. Érdemes tudni, hogy a T18 0.5mm nálunk 2 640 Ft/m²-tól elérhető – erősebb és olcsóbb.' },
      { question: 'T20 vagy T18 – melyik az erősebb?', answer: 'Ez a vastagságtól függ. A piaci T20 0.4mm gyengébb, mint a T18 0.5mm. A 2mm bordakülönbség nem kompenzálja a 25%-os vastagságkülönbséget. A vastagság erősebben hat a teherbírásra, mint a profilmagasság.' },
      { question: 'T20 trapézlemez milyen tetőhöz alkalmas?', answer: 'Családi ház, garázs, tároló tetőhöz 80-100cm-es szelementávolsággal. Ipari csarnokhoz nagyobb fesztávval T25 vagy T35 szükséges.' },
      { question: 'Cserélhető a T20 T18-ra egy meglévő tetőn?', answer: 'Új projektnél semmi akadálya – sőt, előnyös. Meglévő T20-as tetőn bővítésnél a bordatávolság eltér, ezért a két profil nem illeszthető egymás mellé. Ha az egész felületet cseréled, a T18 0.5mm jobb választás.' },
    ],
  },

  T25: {
    id: 'T25',
    slug: 't25-trapezlemez',
    profileHeight: 25,
    typicalThickness: '0.4–0.7mm',
    coverWidth: '1000–1100mm',
    marketPrice: 3200,
    marketPriceRange: '3 000 – 3 800 Ft/m²',
    commonUses: [
      'Ipari csarnokok',
      'Mezőgazdasági épületek',
      'Nagy fesztávú tetők',
      'Kereskedelmi épületek',
    ],
    typicalSpan: '100–150cm',
    seoTitle: 'T25 trapézlemez ár 2026 | Ipari és lakossági | Trapezlemezes.hu',
    seoDescription: 'T25 trapézlemez: 25mm profil, ipari csarnokokhoz és nagy tetőkhöz. Piaci árak 2026. Kérjen ajánlatot – kisebb projekteknél T18 0.5mm erősebb és olcsóbb alternatíva.',
    h1: 'T25 trapézlemez – mikor kell, és mikor elég kevesebb?',
    heroLead: 'A T25 ipari és mezőgazdasági épületekhez, nagy fesztávú tetőkhöz készült. De családi háznál, garázsnál, tárolónál túlméretezett – és drágább is, mint kellene.',
    description: 'A T25 (25mm profilmagasság) erős, ipari kategóriás trapézlemez. Jellemzően 0.5-0.7mm vastagságban kapható, és 100-150cm-es alátámasztási távolsággal is használható. Ipari csarnokokhoz, mezőgazdasági épületekhez kiváló – de lakossági projekteknél általában túlméretezett.',
    strengths: [
      'Magas teherbírás – ipari terhelésekhez is alkalmas',
      'Szélesebb alátámasztási távolság (100-150cm)',
      'Jó szél- és hóterhelési tulajdonságok',
      'Ipari projektekhez bevált, szabványos megoldás',
    ],
    limitations: [
      'Lakossági projekteknél túlméretezett és drága',
      'A magas borda kerítéshez esztétikailag nem ideális',
      'Nehezebb szerelés – a lemez vastagabb és merevebb',
      'Kevesebb színválaszték az ipari szegmensben',
    ],
    whyT18: [
      'Családi ház, garázs, tároló tetőhöz a T18 0.5mm bőven elegendő',
      'Lényegesen olcsóbb: ~3 200 vs 2 640 Ft/m²',
      'Könnyebb szerelés és szállítás',
      'Kerítéshez is alkalmas – a T25 túl magas profilú ahhoz',
      '48 óra gyártás, 20 év garancia',
    ],
    whenNeeded: 'Ipari csarnokokhoz, mezőgazdasági épületekhez, vagy ha a statikai terv kifejezetten T25-öt ír elő. 4m feletti fesztávnál a T18 már nem elegendő.',
    faqs: [
      { question: 'Mennyibe kerül a T25 trapézlemez?', answer: 'A T25 piaci ára 3 000 – 3 800 Ft/m² között mozog. Ipari vastagságban (0.6-0.7mm) akár ennél is drágább. Lakossági projektekhez a T18 0.5mm (2 640 Ft/m²) gazdaságosabb.' },
      { question: 'Családi ház tetőhöz kell T25?', answer: 'Általában nem. A T18 0.5mm a szokásos szelementávolságoknál (80-100cm) bőven elegendő családi házhoz. T25 csak nagy fesztávnál vagy extrém terhelésnél indokolt.' },
      { question: 'Mi a különbség a T25 és T18 között?', answer: 'A T25 bordája 7mm-mel magasabb, ami nagyobb alátámasztási távolságot tesz lehetővé. De ha a szelementávolság 100cm alatt van (ami a legtöbb lakossági projektnél igaz), a T18 0.5mm bőven elegendő erősségű – és lényegesen olcsóbb.' },
      { question: 'T25 vagy T35 ipari csarnokhoz?', answer: 'Ez a fesztávtól és a terheléstől függ. Kisebb ipari épületekhez a T25 általában elég, nagy fesztávnál (4m+) T35 vagy erősebb profil szükséges. Kérjen statikai tervet.' },
    ],
  },

  T35: {
    id: 'T35',
    slug: 't35-trapezlemez',
    profileHeight: 35,
    typicalThickness: '0.5–1.0mm',
    coverWidth: '960–1060mm',
    marketPrice: 3800,
    marketPriceRange: '3 500 – 5 000 Ft/m²',
    commonUses: [
      'Nagy ipari csarnokok',
      'Mezőgazdasági épületek (istálló, csűr)',
      'Kereskedelmi központok',
      'Ipari tetők nagy fesztávval',
    ],
    typicalSpan: '150–250cm',
    seoTitle: 'T35 trapézlemez ár 2026 | Ipari csarnokokhoz | Trapezlemezes.hu',
    seoDescription: 'T35 trapézlemez: 35mm profil, ipari csarnokokhoz és nagy fesztávú tetőkhöz. Piaci árak 2026. Kisebb projekteknél T18 0.5mm alternatíva – kérjen ajánlatot!',
    h1: 'T35 trapézlemez – ipari erő, ipari áron',
    heroLead: 'A T35 a nehézipari szegmens trapézlemeze: nagy fesztávú csarnoktetőkhöz, mezőgazdasági épületekhez, ipari projektekhez. Lakossági célra túlméretezett – de vannak helyzetek, ahol nincs alternatívája.',
    description: 'A T35 (35mm profilmagasság) ipari és nehéz-kereskedelmi célra készült trapézlemez. Jellemzően 0.5-1.0mm vastagságban kapható, és akár 200-250cm-es alátámasztási távolsággal is alkalmazható. Ez a profil nem lakossági piacra készült – ipari épületeknél, nagy fesztávú csarnokoknál és mezőgazdasági létesítményeknél használják.',
    strengths: [
      'Kimagasló teherbírás – akár 250cm-es alátámasztási távolsággal',
      'Nehéz szél- és hóterheléshez tervezve',
      'Ipari szabványoknak megfelelő',
      'Hosszú élettartam vastag anyaggal (0.7-1.0mm)',
    ],
    limitations: [
      'Lakossági projekteknél feleslegesen drága és túlméretezett',
      'Nehéz kezelés – a vastag, nagy profilú lemez nehéz',
      'Szűkebb színválaszték az ipari szegmensben',
      'Magas anyagköltség: 3 500 – 5 000 Ft/m²',
    ],
    whyT18: [
      'Családi ház, garázs, tároló, melléképület tetőhöz a T18 0.5mm bőven elegendő',
      'Drasztikus árkülönbség: ~3 800 vs 2 640 Ft/m²',
      'Kerítéshez és falburkolathoz is használható – a T35 ehhez túl nagy profilú',
      'Könnyebb szállítás és szerelés',
      '48 óra gyártás, 20 év garancia',
    ],
    whenNeeded: 'Ipari csarnokokhoz, nagy fesztávú tetőkhöz (4m+), mezőgazdasági épületekhez. Ha a statikai terv T35-öt vagy erősebbet ír elő, ne próbáld kiváltani kisebb profillal.',
    faqs: [
      { question: 'Mennyibe kerül a T35 trapézlemez?', answer: 'A T35 piaci ára 3 500 – 5 000 Ft/m² között mozog, vastagságtól függően. Az 0.7mm feletti ipari változatok drágábbak. Lakossági projektekhez a T18 0.5mm (2 640 Ft/m²-tól) gazdaságosabb alternatíva.' },
      { question: 'Családi házhoz kell T35?', answer: 'Nem. A T35 ipari épületekhez készült. Családi háznál, garázsnál, tárolónál a T18 0.5mm bőven elegendő, és lényegesen olcsóbb.' },
      { question: 'T35 vagy T25 – melyiket válasszam ipari csarnokhoz?', answer: 'A fesztávtól és terheléstől függ. 4m alatti fesztávnál a T25 általában elég. 4m felett a T35 szükséges. Minden esetben kérjen statikai tervet – ez nem olyan döntés, amit „ránézésre" szabad meghozni.' },
      { question: 'Milyen vastagságban kapható a T35?', answer: 'A piacon 0.5mm-től 1.0mm-ig kapható. Az ipari alkalmazásokhoz jellemzően 0.7mm vagy vastagabb változatot használnak. A garancia és az élettartam a vastagabb változatoknál lényegesen jobb.' },
    ],
  },
};

export const PROFILE_ORDER = ['T8', 'T12', 'T14', 'T20', 'T25', 'T35'] as const;
