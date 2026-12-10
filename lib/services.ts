import { PHOTOS } from "@/lib/photos";
import { serviceHref, type ServiceSlug } from "@/lib/service-nav";

export { serviceHref };

export type IconName =
  | "home"
  | "building"
  | "car"
  | "gauge"
  | "plug"
  | "shield"
  | "alert"
  | "file"
  | "flame"
  | "key"
  | "zap"
  | "layers"
  | "factory"
  | "lightbulb"
  | "sun"
  | "smartphone"
  | "wrench"
  | "toggle"
  | "cable"
  | "clock";

export type ServicePage = {
  slug: ServiceSlug;
  /** Exactly as listed in the inquiry form, so the form can preselect it. */
  formLabel: string;
  name: string;
  /** Short name for links and breadcrumbs. */
  short: string;
  /** One sentence for cards that link to this page. */
  teaser: string;
  /** Slugs of the three services linked at the bottom of the page. */
  related: ServiceSlug[];
  title: string;
  description: string;
  h1: { before: string; accent: string; after: string };
  heroText: string;
  /** Alt text for the hero photo at /generated/services/hero/<slug>.jpg */
  heroAlt: string;
  statement: string;
  photos: { src: string; alt: string; subject: string; source?: string }[];
  when: {
    title: { before: string; accent: string; after: string };
    lead: string;
    items: { naslov: string; tekst: string; icon: IconName }[];
  };
  includes: {
    title: { before: string; accent: string; after: string };
    lead: string;
    items: string[];
  };
  steps: { naslov: string; tekst: string }[];
  prep: { title: string; items: string[] };
  faq: { q: string; a: string }[];
  contactTitle: { before: string; accent: string; after: string };
};

export const SERVICES: ServicePage[] = [
  {
    slug: "elektroinstalacije",
    formLabel: "Elektroinštalacije",
    name: "Elektroinštalacije za novogradnje in adaptacije",
    short: "Elektroinštalacije",
    teaser:
      "Izvedba elektroinštalacij za hiše, stanovanja, novogradnje, adaptacije in poslovne prostore.",
    related: ["pametne-instalacije", "razsvetljava", "meritve"],
    title: "Elektroinštalacije za novogradnje in adaptacije Maribor",
    description:
      "Elektroinštalacije za novogradnje, adaptacije in poslovne prostore v Mariboru in okolici. Od grobih del in omarice do fine montaže, meritev in dokumentacije za tehnični pregled.",
    h1: { before: "Elektroinštalacije za ", accent: "novogradnje", after: " v Mariboru" },
    heroText:
      "Celotna elektroinštalacija za hišo, stanovanje ali poslovni prostor v Mariboru in okolici. Od grobih del pred ometi do zadnjega stikala, meritev in poročila za tehnični pregled.",
    heroAlt: "Električne cevi in doze v opečnem zidu novogradnje",
    statement:
      "Elektroinštalacija se v novogradnji naredi enkrat in ostane v zidu desetletja. Kar ni predvideno pred ometi, se kasneje doda z vidnimi kanali ali z rušenjem, zato se največ odloči na začetku.",
    photos: [
      {
        src: "/generated/services/elektroinstalacije.jpg",
        alt: "Kabli, napeljani v razdelilno omarico v novogradnji",
        subject: "cable runs into a distribution cabinet",
        source: "illustration",
      },
      {
        src: PHOTOS.breakerPanel,
        alt: "Ožičena razdelilna omarica z odklopniki",
        subject: "wired breaker panel",
      },
    ],
    when: {
      title: { before: "Kdaj nas ", accent: "pokličete", after: "?" },
      lead: "Pri gradnji in adaptaciji je elektrika ena prvih in ena zadnjih faz. Bolje, da smo vključeni že pri načrtovanju.",
      items: [
        {
          naslov: "Gradite hišo",
          tekst: "Izvedba od priključne omarice do zadnje vtičnice, usklajena z drugimi izvajalci na gradbišču.",
          icon: "home",
        },
        {
          naslov: "Adaptacija stanovanja ali hiše",
          tekst: "Nova razporeditev prostorov pomeni novo razporeditev vtičnic, luči in tokokrogov.",
          icon: "wrench",
        },
        {
          naslov: "Poslovni prostor ali lokal",
          tekst: "Pisarne, trgovine in gostinski lokali z več tokokrogi in posebnimi porabniki.",
          icon: "building",
        },
        {
          naslov: "Dozidava ali mansarda",
          tekst: "Razširitev inštalacije na nove prostore, ne da bi preobremenili obstoječo omarico.",
          icon: "layers",
        },
      ],
    },
    includes: {
      title: { before: "Kaj ", accent: "vključuje", after: " izvedba?" },
      lead: "Ponudbo pripravimo po fazah, tako da veste, kaj se plača ob grobih delih in kaj ob fini montaži.",
      items: [
        "Pregled projekta elektro inštalacij ali razporeditev po prostorih, če projekta ni",
        "Groba dela: cevi, doze in kabli v stenah, stropih in tleh",
        "Razdelilna omarica z odklopniki, FID stikali in prenapetostno zaščito",
        "Ločeni tokokrogi za kuhinjo, kopalnico, toplotno črpalko in klimo",
        "Priprava za polnilnico, sončno elektrarno in pametno hišo",
        "Fina montaža vtičnic, stikal in svetil po pleskanju",
        "Meritve in poročilo o meritvah za tehnični pregled",
      ],
    },
    steps: [
      {
        naslov: "Pregled projekta",
        tekst: "Pregledamo projekt ali tloris in se pogovorimo o razporeditvi in porabnikih.",
      },
      {
        naslov: "Ponudba po fazah",
        tekst: "Ločeno ovrednotimo groba dela, omarico in fino montažo.",
      },
      {
        naslov: "Groba dela",
        tekst: "Cevi in kabli pred ometi in estrihi, usklajeno z zidarji in inštalaterji.",
      },
      {
        naslov: "Fina montaža",
        tekst: "Po pleskanju namestimo vtičnice, stikala in svetila ter uredimo omarico.",
      },
      {
        naslov: "Meritve in dokumentacija",
        tekst: "Izmerimo vse tokokroge in predamo poročilo o meritvah ter shemo omarice.",
      },
    ],
    prep: {
      title: "Kaj pripravite pred povpraševanjem",
      items: [
        "Projekt elektro inštalacij ali tloris, če ga imate",
        "Razporeditev kuhinje in večjega pohištva",
        "Seznam večjih porabnikov: toplotna črpalka, klima, indukcija, polnilnica",
        "Okvirni terminski plan gradnje",
      ],
    },
    faq: [
      {
        q: "Kdaj vas pokličem med gradnjo?",
        a: "Ko so zidovi postavljeni in streha pokrita, pred ometi in estrihi. Če želite cevi v betonski plošči, se oglasite že pred betoniranjem.",
      },
      {
        q: "Ali potrebujem projekt za elektroinštalacije?",
        a: "Pri novogradnji je projekt elektro inštalacij praviloma del projektne dokumentacije. Pri adaptacijah ga pogosto ni. Takrat razporeditev pripravimo skupaj na ogledu.",
      },
      {
        q: "Ali lahko inštalacijo pripravite za kasnejše nadgradnje?",
        a: "Da. Že med gradnjo položimo prazne cevi in kable do garaže, strehe in tehničnega prostora ter pustimo prostor v omarici. Tako polnilnica ali sončna elektrarna kasneje ne zahteva rušenja.",
      },
      {
        q: "Kaj vpliva na ceno elektroinštalacije?",
        a: "Velikost objekta, število vtičnic, svetilnih mest in tokokrogov, izbrana oprema in morebitni pametni sistemi. Zato ceno podamo po pregledu projekta ali tlorisa.",
      },
      {
        q: "Ali poskrbite tudi za meritve za tehnični pregled?",
        a: "Da. Po zaključku izvedemo meritve in predamo poročilo o meritvah, ki je del dokumentacije za tehnični pregled.",
      },
    ],
    contactTitle: { before: "Gradite ali prenavljate v ", accent: "Mariboru", after: " ali okolici?" },
  },
  {
    slug: "hisne-instalacije",
    formLabel: "Hišne inštalacije",
    name: "Hišne električne inštalacije",
    short: "Hišne inštalacije",
    teaser:
      "Varne in pregledno izvedene električne inštalacije za hiše, stanovanja in manjše objekte.",
    related: ["vticnice-stikala-varovalke", "elektro-omarice", "razsvetljava"],
    title: "Hišne električne inštalacije Maribor",
    description:
      "Hišne električne inštalacije v Mariboru in okolici: nove vtičnice in tokokrogi, priklop klime in toplotne črpalke, elektrika v garaži, kopalnici in na vrtu.",
    h1: { before: "Hišne ", accent: "inštalacije", after: " v Mariboru" },
    heroText:
      "Dopolnitve in razširitve elektroinštalacije v hišah in stanovanjih v Mariboru in okolici. Nove vtičnice, tokokrogi za večje naprave, elektrika v garaži in na vrtu.",
    heroAlt: "Električar montira stikalo v stanovanjski hiši",
    statement:
      "Večina hišnih del ni velika prenova, ampak dopolnitev: vtičnica več v kuhinji, tokokrog za klimo, elektrika v garaži ali na vrtu. Tudi taka dela morajo biti narejena tako, da ne preobremenijo obstoječe napeljave.",
    photos: [
      {
        src: "/generated/services/hisne-instalacije.jpg",
        alt: "Električar priklaplja napeljavo na zunanji steni hiše",
        subject: "electrician wiring a meter base on a house wall",
        source: "illustration",
      },
      {
        src: PHOTOS.meterBase,
        alt: "Priključno mesto elektrike na steni stanovanjske hiše",
        subject: "meter base on a house wall",
      },
    ],
    when: {
      title: { before: "Kdaj potrebujete ", accent: "električarja", after: " doma?" },
      lead: "Ko dodajate naprave ali prostore, mora inštalacija slediti. Podaljški in razdelilci so začasna rešitev.",
      items: [
        {
          naslov: "Nova večja naprava",
          tekst: "Klima, indukcijska plošča ali toplotna črpalka potrebujejo svoj tokokrog in ustrezno zaščito.",
          icon: "plug",
        },
        {
          naslov: "Elektrika v garaži, lopi ali na vrtu",
          tekst: "Kabel v zemlji, zunanje vtičnice in razsvetljava, zaščitene pred vlago.",
          icon: "sun",
        },
        {
          naslov: "Premalo vtičnic",
          tekst: "Nove vtičnice tam, kjer jih potrebujete, namesto verige podaljškov.",
          icon: "toggle",
        },
        {
          naslov: "Prenova kopalnice ali kuhinje",
          tekst: "Kopalnica ima posebna pravila glede razdalj od vode, zaščite in izenačitve potencialov.",
          icon: "home",
        },
      ],
    },
    includes: {
      title: { before: "Kaj ", accent: "uredimo", after: "?" },
      lead: "Delamo v hišah in stanovanjih, tudi v bivanih prostorih. Pohištvo in tla pred začetkom zaščitimo.",
      items: [
        "Ločeni tokokrogi za klimo, toplotno črpalko, indukcijo in bojler",
        "Nove vtičnice, stikala in svetilna mesta",
        "Napeljava do garaže, lope, delavnice ali vrta",
        "Zunanje vtičnice in svetila, primerna za vlago",
        "Kopalniška inštalacija z dodatno zaščito in izenačitvijo potencialov",
        "Dopolnitev omarice z novimi odklopniki in FID stikali",
        "Preizkus delovanja in meritve novih tokokrogov",
      ],
    },
    steps: [
      {
        naslov: "Opišete, kaj želite",
        tekst: "Kratek opis in nekaj fotografij prostora ter omarice.",
      },
      {
        naslov: "Ogled po potrebi",
        tekst: "Pri večjih delih pridemo pogledat, preden pripravimo ponudbo.",
      },
      {
        naslov: "Ponudba",
        tekst: "Navedemo material, delo in čas izvedbe.",
      },
      {
        naslov: "Izvedba",
        tekst: "Prostor zaščitimo, delo opravimo in za sabo pospravimo.",
      },
      {
        naslov: "Preizkus",
        tekst: "Preverimo delovanje in zaščito ter vam pokažemo, kaj je novo v omarici.",
      },
    ],
    prep: {
      title: "Kaj pripravite pred povpraševanjem",
      items: [
        "Seznam želenih sprememb po prostorih",
        "Fotografijo električne omarice z odprtimi vratci",
        "Podatke o napravi (moč), če priklapljamo klimo ali toplotno črpalko",
        "Dogovor z upravnikom, če gre za skupne prostore v bloku",
      ],
    },
    faq: [
      {
        q: "Ali lahko klimo priklopim na obstoječo vtičnico?",
        a: "Manjše klime se pogosto priklopijo v vtičnico, vendar si ta tokokrog delijo z drugimi napravami. Za večje klime in toplotne črpalke priporočamo ločen tokokrog z lastnim odklopnikom.",
      },
      {
        q: "Ali je treba za novo vtičnico odpirati steno?",
        a: "Ne vedno. Pogosto jo lahko napajamo iz obstoječe doze v bližini. Kjer to ni mogoče, naredimo utor ali uporabimo nadometni kanal, če stene ne želite odpirati.",
      },
      {
        q: "Ali delate tudi v stanovanjih v blokih?",
        a: "Da. Hrupna dela opravimo v času, ki ga dovoljuje hišni red, za posege v skupne vode pa se dogovorimo z upravnikom.",
      },
      {
        q: "Kako je z elektriko na vrtu ali v garaži?",
        a: "Kabel do ločenega objekta položimo v zemljo v zaščitni cevi. Zunanje vtičnice in svetila izberemo z ustrezno zaščito pred vlago, tokokrog pa zaščitimo s FID stikalom.",
      },
    ],
    contactTitle: { before: "Kaj želite urediti doma v ", accent: "Mariboru", after: " ali okolici?" },
  },
  {
    slug: "industrijske-instalacije",
    formLabel: "Industrijske inštalacije",
    name: "Industrijske električne inštalacije",
    short: "Industrijske inštalacije",
    teaser:
      "Zanesljive električne inštalacije za delavnice, poslovne prostore in industrijske objekte.",
    related: ["elektro-vzdrzevanje", "meritve", "razsvetljava"],
    title: "Industrijske električne inštalacije Maribor",
    description:
      "Industrijske električne inštalacije v Mariboru in okolici: napajanje strojev, kabelske trase, razdelilne omarice in razsvetljava za delavnice, hale in skladišča.",
    h1: { before: "Industrijske ", accent: "inštalacije", after: " v Mariboru" },
    heroText:
      "Elektroinštalacije za delavnice, proizvodne hale, skladišča in poslovne objekte v Mariboru in okolici. Napajanje strojev, kabelske trase, omarice in razsvetljava.",
    heroAlt: "Kabelske police in razdelilne omare v industrijski hali",
    statement:
      "V delavnici ali obratu izpad elektrike pomeni ustavljeno delo. Inštalacija mora zdržati trifazne stroje, prah in vibracije, razdeljena pa mora biti tako, da okvara enega stroja ne ugasne cele hale.",
    photos: [
      {
        src: "/generated/services/industrijske-instalacije.jpg",
        alt: "Električna inštalacija v industrijskem objektu",
        subject: "industrial installation",
        source: "illustration",
      },
      {
        src: PHOTOS.cableTray,
        alt: "Kabelska polica s položenimi kabli v poslovnem objektu",
        subject: "cable tray in a commercial building",
      },
    ],
    when: {
      title: { before: "Za katere ", accent: "objekte", after: "?" },
      lead: "Delamo za manjša in srednje velika podjetja, kjer je elektrika pogoj za vsakdanje delo.",
      items: [
        {
          naslov: "Nova hala ali delavnica",
          tekst: "Celotna inštalacija od glavne omarice do delovnih mest in razsvetljave.",
          icon: "factory",
        },
        {
          naslov: "Nov stroj ali linija",
          tekst: "Preverimo moč in zaščito ter stroj priklopimo na ustrezen tokokrog.",
          icon: "gauge",
        },
        {
          naslov: "Preureditev proizvodnje",
          tekst: "Premik strojev in delovnih mest pomeni nove trase in prerazporeditev tokokrogov.",
          icon: "layers",
        },
        {
          naslov: "Skladišča in poslovni prostori",
          tekst: "Razsvetljava, vtičnice, napajanje vrat, klančin in opreme.",
          icon: "building",
        },
      ],
    },
    includes: {
      title: { before: "Kaj ", accent: "izvedemo", after: "?" },
      lead: "Izvedbo prilagodimo delovnemu času, da je proizvodnja čim manj motena.",
      items: [
        "Napajanje trifaznih strojev in delovnih mest",
        "Kabelske police, kanali in trase po hali",
        "Razdelilne omarice po conah ali linijah",
        "Industrijske vtičnice in priključna mesta za opremo",
        "Razsvetljava hal, skladišč in delovnih površin",
        "Prenapetostna zaščita in ozemljitve",
        "Meritve in dokumentacija izvedenega stanja",
      ],
    },
    steps: [
      {
        naslov: "Ogled in podatki",
        tekst: "Pregledamo objekt in zberemo podatke o strojih, močeh in razporeditvi.",
      },
      {
        naslov: "Predlog in ponudba",
        tekst: "Predlagamo razdelitev tokokrogov in omaric ter terminski plan.",
      },
      {
        naslov: "Izvedba po dogovoru",
        tekst: "Dela, ki zahtevajo izklop, opravimo izven delovnega časa ali po odsekih.",
      },
      {
        naslov: "Priklop in preizkus",
        tekst: "Priklopimo stroje in opremo ter preverimo delovanje pod obremenitvijo.",
      },
      {
        naslov: "Meritve in dokumentacija",
        tekst: "Predamo poročilo o meritvah in sheme omaric.",
      },
    ],
    prep: {
      title: "Kaj pripravite pred povpraševanjem",
      items: [
        "Seznam strojev in opreme z močmi",
        "Tloris z razporeditvijo delovnih mest",
        "Priključno moč objekta",
        "Termine, ko je možen izklop elektrike",
      ],
    },
    faq: [
      {
        q: "Ali lahko delate, ko proizvodnja teče?",
        a: "Večino del lahko. Posege, ki zahtevajo izklop, razdelimo po odsekih ali jih po dogovoru opravimo izven delovnega časa.",
      },
      {
        q: "Ali priklopite nov stroj?",
        a: "Da. Pred priklopom preverimo moč stroja, presek kabla in zaščito v omarici ter po potrebi dodamo nov tokokrog.",
      },
      {
        q: "Kakšno dokumentacijo dobimo?",
        a: "Poročilo o meritvah in sheme omaric z označenimi tokokrogi. To potrebujete za vzdrževanje, zavarovalnico in kasnejše predelave.",
      },
      {
        q: "Ali izvajate tudi redno vzdrževanje?",
        a: "Da. Za podjetja pripravimo plan rednih pregledov in vzdrževanja elektroinštalacij.",
      },
    ],
    contactTitle: { before: "Potrebujete električarja za podjetje v ", accent: "Mariboru", after: "?" },
  },
  {
    slug: "polnilnice",
    formLabel: "Električne polnilnice",
    name: "Montaža električnih polnilnic",
    short: "Električne polnilnice",
    teaser:
      "Montaža električnih polnilnic za domove, podjetja in večstanovanjske objekte.",
    related: ["elektro-omarice", "hisne-instalacije", "pametne-instalacije"],
    title: "Montaža polnilnice za električni avto Maribor",
    description:
      "Montaža domače polnilnice za električni avto v Mariboru in okolici. Preverimo priključno moč, izberemo zaščito, položimo napeljavo in priklopimo polnilnico.",
    h1: { before: "Polnilnica za ", accent: "električni", after: " avto v Mariboru" },
    heroText:
      "Domača ali poslovna polnilnica v Mariboru in okolici. Preverimo, koliko moči imate na voljo, predlagamo pravo polnilnico in zaščito ter jo varno priklopimo na vašo inštalacijo.",
    heroAlt: "Stenska polnilnica za električni avto v garaži",
    statement:
      "Polnilnica je največji stalni porabnik v hiši. Avto ure in ure vleče polno moč, zato mora biti napeljava dimenzionirana zanj, zaščita pa prilagojena enosmernim tokovom, ki jih navadno FID stikalo ne zazna.",
    photos: [
      {
        src: "/generated/services/polnilnice.jpg",
        alt: "Polnilne postaje za električna vozila na parkirišču",
        subject: "row of electric vehicle chargers",
        source: "illustration",
      },
      {
        src: PHOTOS.evChargers,
        alt: "Polnilnica za električni avto, priključena na stensko napeljavo",
        subject: "electric vehicle chargers",
      },
    ],
    when: {
      title: { before: "Kdaj se odločiti za ", accent: "domačo", after: " polnilnico?" },
      lead: "Polnjenje iz navadne vtičnice je počasno in za inštalacijo, ki ni narejena za dolgotrajno polno obremenitev, tvegano.",
      items: [
        {
          naslov: "Kupili ste električni ali hibridni avto",
          tekst: "Polnilnica 11 kW avto čez noč napolni od skoraj praznega do polnega. Iz šuko vtičnice traja to več kot dan.",
          icon: "car",
        },
        {
          naslov: "Gradite ali prenavljate hišo",
          tekst: "Kabel do garaže ali dovoza je najceneje položiti zdaj, tudi če polnilnice še ne kupite.",
          icon: "home",
        },
        {
          naslov: "Podjetje s službenimi vozili",
          tekst: "Več polnilnic na parkirišču, porazdelitev moči med njimi in ločeno merjenje porabe.",
          icon: "building",
        },
        {
          naslov: "Polnilnica v večstanovanjski stavbi",
          tekst: "Pomagamo pri tehnični rešitvi za skupno garažo ali parkirno mesto, ki jo predstavite upravniku in solastnikom.",
          icon: "layers",
        },
      ],
    },
    includes: {
      title: { before: "Kaj vključuje ", accent: "montaža", after: "?" },
      lead: "Polnilnico lahko kupite sami ali jo izberemo skupaj. V obeh primerih poskrbimo za vse od omarice do parkirnega mesta.",
      items: [
        "Pregled obstoječe priključne moči, omarice in trase do parkirnega mesta",
        "Svetovanje pri izbiri: enofazna ali trifazna, 7,4 ali 11 kW, s kablom ali vtičnico tipa 2",
        "Polaganje ustrezno dimenzioniranega kabla v zid, kanal ali zemljo",
        "Ločen tokokrog z instalacijskim odklopnikom in FID stikalom, primernim za polnilnice",
        "Montaža polnilnice na steno ali stebriček in priklop",
        "Nastavitev polnilnice, povezava z aplikacijo in omejitev moči po potrebi",
        "Preizkus delovanja in meritve novega tokokroga",
      ],
    },
    steps: [
      {
        naslov: "Pošljete fotografije",
        tekst: "Fotografija omarice, mesta za polnilnico in podatek o priključni moči iz računa za elektriko.",
      },
      {
        naslov: "Ocenimo izvedljivost",
        tekst: "Preverimo, ali moč zadošča in kako dolga bo trasa. Po potrebi se dogovorimo za ogled.",
      },
      {
        naslov: "Pripravimo ponudbo",
        tekst: "Ponudba navede polnilnico, kabel, zaščito in delo, tako da veste, kaj plačate.",
      },
      {
        naslov: "Montaža in priklop",
        tekst: "Običajna montaža v hiši je opravljena v enem dnevu.",
      },
      {
        naslov: "Preizkus in predaja",
        tekst: "Izmerimo tokokrog, preizkusimo polnjenje in pokažemo uporabo aplikacije.",
      },
    ],
    prep: {
      title: "Kaj pripravite pred povpraševanjem",
      items: [
        "Priključno moč (piše na računu za elektriko, npr. 3 × 20 A ali 3 × 25 A)",
        "Fotografijo električne omarice z odprtimi vratci",
        "Fotografijo mesta, kjer naj stoji polnilnica",
        "Približno razdaljo od omarice do parkirnega mesta",
        "Model avtomobila, če ga že imate",
      ],
    },
    faq: [
      {
        q: "Kakšno polnilnico potrebujem za hišo?",
        a: "Za večino hiš je primerna trifazna polnilnica 11 kW. Če imate enofazni priključek ali avto polni samo enofazno, zadošča 7,4 kW. Odločitev je odvisna od priključne moči in od tega, koliko kilometrov dnevno prevozite.",
      },
      {
        q: "Ali moram povečati priključno moč?",
        a: "Ne nujno. Pri priključku 3 × 20 A ali več je polnilnica 11 kW običajno izvedljiva, če nastavimo omejitev ali dinamično prilagajanje moči. Povečanje se splača, kadar hkrati teče več velikih porabnikov, na primer toplotna črpalka in kuhalna plošča.",
      },
      {
        q: "Ali lahko polnilnico kupim sam?",
        a: "Da. Pred nakupom nam pošljite model, da preverimo, ali ustreza vašemu priključku in ali ima vgrajeno zaščito pred enosmernim okvarnim tokom. To vpliva na izbiro FID stikala v omarici.",
      },
      {
        q: "Koliko časa traja montaža?",
        a: "Montaža v hiši, kjer je omarica blizu garaže, je narejena v nekaj urah. Če je treba kabel položiti v zemljo ali skozi več prostorov, traja dan ali dva.",
      },
      {
        q: "Ali obstajajo subvencije za domačo polnilnico?",
        a: "Pogoji in razpisi se spreminjajo. Pred nakupom preverite aktualne pozive Eko sklada. Na zahtevo pripravimo račun in opis izvedbe, ki ju razpis običajno zahteva.",
      },
    ],
    contactTitle: { before: "Potrebujete polnilnico v ", accent: "Mariboru", after: " ali okolici?" },
  },
  {
    slug: "prenova-elektroinstalacij",
    formLabel: "Prenova elektroinštalacij",
    name: "Prenova elektroinštalacij",
    short: "Prenova elektroinštalacij",
    teaser:
      "Zamenjava in posodobitev starih inštalacij za varnejšo, preglednejšo in bolj zanesljivo uporabo.",
    related: ["elektro-omarice", "meritve", "elektroinstalacije"],
    title: "Prenova elektroinštalacij Maribor",
    description:
      "Prenova starih elektroinštalacij v hišah in stanovanjih v Mariboru in okolici. Zamenjava aluminijaste napeljave, omarice, varovalk in dodatni tokokrogi.",
    h1: { before: "Prenova ", accent: "elektroinštalacij", after: " v Mariboru" },
    heroText:
      "Zamenjamo staro napeljavo, omarico in varovalke v hišah in stanovanjih v Mariboru in okolici. Prenovo uskladimo z drugimi obrtniki, da zidov ne odpiramo dvakrat.",
    heroAlt: "Odprt zid s staro napeljavo med prenovo elektroinštalacij",
    statement:
      "Hiše in bloki iz šestdesetih do osemdesetih let so bili napeljani za hladilnik, štedilnik in televizor. Danes v isti inštalaciji tečejo klima, indukcija, pomivalni stroj in toplotna črpalka, pogosto brez zaščitnega vodnika in brez FID stikala.",
    photos: [
      {
        src: PHOTOS.oldPanel,
        alt: "Stara električna omarica s taljivimi varovalkami pred prenovo",
        subject: "old fuse box before renovation",
      },
      {
        src: "/generated/services/prenova.jpg",
        alt: "Električar med prenovo napeljave v stanovanju",
        subject: "old fuse box before renovation",
        source: "illustration",
      },
    ],
    when: {
      title: { before: "Znaki, da je inštalacija ", accent: "dotrajana", after: "" },
      lead: "Starost sama ni razlog za prenovo. Spodnji znaki pa pomenijo, da je napeljava na meji ali čez.",
      items: [
        {
          naslov: "Varovalke pogosto izpadajo",
          tekst: "Tokokrog je preobremenjen ali ima okvaro. Močnejša varovalka težave ne reši, samo prikrije jo.",
          icon: "alert",
        },
        {
          naslov: "Vtičnice ali stikala se segrevajo",
          tekst: "Topla vtičnica, vonj po zažganem ali porjavela plastika so znaki slabega stika. Te pokličite takoj.",
          icon: "flame",
        },
        {
          naslov: "Taljive varovalke in brez FID stikala",
          tekst: "Stare omarice nimajo zaščite pred električnim udarom, ki jo danes zahtevajo predpisi.",
          icon: "shield",
        },
        {
          naslov: "Aluminijasta ali dvožilna napeljava",
          tekst: "Aluminijasti vodniki slabijo na spojih, dvožilni pa nimajo zaščitnega vodnika za ozemljitev naprav.",
          icon: "plug",
        },
      ],
    },
    includes: {
      title: { before: "Kaj vključuje ", accent: "prenova", after: "?" },
      lead: "Obseg prilagodimo stanju in proračunu. Včasih zadošča nova omarica in nekaj tokokrogov, včasih je smiselna zamenjava vsega.",
      items: [
        "Pregled obstoječe napeljave in meritve, preden predlagamo obseg",
        "Načrt razporeditve vtičnic, stikal, luči in tokokrogov po prostorih",
        "Zamenjava aluminijastih in dvožilnih vodnikov z bakrenimi s zaščitnim vodnikom",
        "Nova razdelilna omarica z odklopniki, FID stikali in prenapetostno zaščito",
        "Ločeni tokokrogi za kuhinjo, kopalnico, klimo in druge večje porabnike",
        "Priprava za kasnejšo polnilnico, pametno hišo ali sončno elektrarno",
        "Končne meritve in poročilo o meritvah za novo inštalacijo",
      ],
    },
    steps: [
      {
        naslov: "Ogled objekta",
        tekst: "Pregledamo omarico, napeljavo in prostore ter se pogovorimo, kaj želite spremeniti.",
      },
      {
        naslov: "Predlog obsega in ponudba",
        tekst: "Ločeno navedemo nujna dela in dela, ki se jih splača narediti ob priložnosti.",
      },
      {
        naslov: "Groba dela",
        tekst: "Rezanje utorov, polaganje cevi in kablov, pred ometi in estrihom.",
      },
      {
        naslov: "Fina montaža",
        tekst: "Po pleskanju namestimo vtičnice, stikala, svetila in uredimo omarico.",
      },
      {
        naslov: "Meritve in predaja",
        tekst: "Izmerimo vse tokokroge, označimo omarico in predamo poročilo o meritvah.",
      },
    ],
    prep: {
      title: "Kako se pripravite na prenovo",
      items: [
        "Odločite se, kje bodo pohištvo, kuhinja in naprave, preden začnemo z grobimi deli",
        "Uskladite vrstni red: elektro groba dela pred zidarjem, fina montaža po pleskarju",
        "Prenovo v bivanem stanovanju lahko izvedemo po prostorih",
        "Če imate stare načrte inštalacije, jih pripravite",
      ],
    },
    faq: [
      {
        q: "Ali je treba pri prenovi odpreti vse zidove?",
        a: "Ne vedno. Kjer so v zidu cevi, lahko staro žico izvlečemo in povlečemo novo. Kjer cevi ni ali so poškodovane, so potrebni novi utori. To ocenimo na ogledu.",
      },
      {
        q: "Koliko časa traja prenova elektroinštalacij v stanovanju?",
        a: "Groba dela v povprečnem stanovanju trajajo nekaj dni, fina montaža še dan ali dva. Celoten rok je odvisen predvsem od drugih obrtnikov, ki delajo vmes.",
      },
      {
        q: "Ali lahko zamenjam samo omarico?",
        a: "Lahko. Nova omarica s FID stikalom bistveno izboljša zaščito. Pri dvožilni napeljavi pa FID ne nadomesti manjkajočega zaščitnega vodnika, zato vam povemo, kaj ostaja tveganje.",
      },
      {
        q: "Je aluminijasta napeljava nevarna?",
        a: "Aluminij se pri segrevanju bolj razteza kot baker, zato se spoji sčasoma zrahljajo in grejejo. Če jo imate, priporočamo vsaj pregled spojev in meritve, dolgoročno pa zamenjavo.",
      },
      {
        q: "Ali dobim po prenovi kakšno dokumentacijo?",
        a: "Da. Po zaključku predamo poročilo o meritvah in shemo omarice z označenimi tokokrogi. To boste potrebovali pri zavarovalnici, prodaji ali kasnejših posegih.",
      },
    ],
    contactTitle: { before: "Načrtujete prenovo v ", accent: "Mariboru", after: " ali okolici?" },
  },
  {
    slug: "elektro-omarice",
    formLabel: "Električne omarice",
    name: "Zamenjava električnih omaric in varovalk",
    short: "Električne omarice",
    teaser:
      "Ureditev, menjava, montaža in nadgradnja električnih omaric ter varovalk.",
    related: ["prenova-elektroinstalacij", "meritve", "polnilnice"],
    title: "Zamenjava električne omarice in varovalk Maribor",
    description:
      "Zamenjava in nadgradnja električnih omaric v Mariboru in okolici. Avtomatski odklopniki namesto taljivih varovalk, FID stikalo, prenapetostna zaščita in označeni tokokrogi.",
    h1: { before: "Zamenjava ", accent: "električne", after: " omarice v Mariboru" },
    heroText:
      "Zamenjamo staro omarico s taljivimi varovalkami ali dopolnimo obstoječo z novimi tokokrogi in zaščito. V Mariboru in okolici, z meritvami in označenimi tokokrogi.",
    heroAlt: "Razdelilna omarica z vrstami inštalacijskih odklopnikov",
    statement:
      "Omarica je srce inštalacije. V njej je zaščita, ki ob okvari izklopi tokokrog in ob uhajanju toka prepreči električni udar. V starih omaricah te zaščite pogosto ni ali ne deluje več, kot bi morala.",
    photos: [
      {
        src: "/generated/services/omarice.jpg",
        alt: "Nova električna omarica z odklopniki in FID stikalom",
        subject: "wired breaker panel",
        source: "illustration",
      },
      {
        src: PHOTOS.oldPanel,
        alt: "Stara električna omarica s taljivimi varovalkami",
        subject: "old fuse box",
      },
    ],
    when: {
      title: { before: "Kdaj je čas za ", accent: "novo", after: " omarico?" },
      lead: "Če prepoznate katerega od spodnjih znakov, se splača omarico vsaj pregledati.",
      items: [
        {
          naslov: "Taljive varovalke",
          tekst: "Stari »čepki« ne ščitijo enako dobro kot avtomatski odklopniki in jih ni mogoče preprosto vklopiti nazaj.",
          icon: "alert",
        },
        {
          naslov: "Ni FID stikala",
          tekst: "Brez FID stikala ni zaščite pred električnim udarom ob okvari naprave ali poškodovanem kablu.",
          icon: "shield",
        },
        {
          naslov: "Omarica je polna",
          tekst: "Za nov tokokrog za klimo, polnilnico ali sončno elektrarno ni več prostora.",
          icon: "layers",
        },
        {
          naslov: "Segrevanje ali neoznačeni tokokrogi",
          tekst: "Porjaveli deli, vonj po zažganem ali nihče ne ve, katera varovalka je za kaj.",
          icon: "flame",
        },
      ],
    },
    includes: {
      title: { before: "Kaj vključuje ", accent: "menjava", after: "?" },
      lead: "Novo omarico dimenzioniramo z rezervo, da kasneje ni treba menjati vsega znova.",
      items: [
        "Pregled obstoječe omarice in tokokrogov",
        "Nova podometna ali nadometna razdelilna omarica",
        "Avtomatski odklopniki namesto taljivih varovalk",
        "FID stikala, razdeljena po skupinah tokokrogov",
        "Prenapetostna zaščita",
        "Označitev tokokrogov in shema omarice",
        "Meritve po zamenjavi",
      ],
    },
    steps: [
      {
        naslov: "Fotografija omarice",
        tekst: "Pošljete fotografijo z odprtimi vratci, da ocenimo stanje.",
      },
      {
        naslov: "Predlog in ponudba",
        tekst: "Predlagamo velikost omarice in zaščito ter navedemo ceno.",
      },
      {
        naslov: "Dogovor o izklopu",
        tekst: "Termin uskladimo tako, da ste čim krajši čas brez elektrike.",
      },
      {
        naslov: "Menjava",
        tekst: "Odstranimo staro omarico, namestimo novo in prevežemo tokokroge.",
      },
      {
        naslov: "Meritve in shema",
        tekst: "Izmerimo tokokroge, preizkusimo FID in predamo shemo.",
      },
    ],
    prep: {
      title: "Kaj pripravite pred povpraševanjem",
      items: [
        "Fotografijo omarice z odprtimi vratci",
        "Priključno moč z računa za elektriko",
        "Seznam večjih porabnikov in načrtovanih nadgradenj",
        "Obvestite ostale v hiši o izklopu elektrike na dan menjave",
      ],
    },
    faq: [
      {
        q: "Kaj je FID stikalo?",
        a: "FID primerja tok, ki gre v napravo, s tokom, ki se vrne. Če se del toka izgublja, na primer skozi človeka, v delčku sekunde izklopi. Za zaščito ljudi se uporablja FID z občutljivostjo 30 mA.",
      },
      {
        q: "Ali lahko zamenjam samo varovalke?",
        a: "Lahko, a priporočamo, da hkrati dodate FID stikalo. Avtomatski odklopniki ščitijo kable pred preobremenitvijo, ljudi pred udarom pa ščiti FID.",
      },
      {
        q: "Kako pogosto preizkusiti FID stikalo?",
        a: "Proizvajalci priporočajo redno preizkušanje s tipko T, na primer vsakih šest mesecev. Če ob pritisku ne izklopi, ga je treba zamenjati.",
      },
      {
        q: "Koliko časa traja menjava omarice?",
        a: "Menjava omarice v hiši ali stanovanju običajno traja en delovni dan. Večino tega časa boste brez elektrike, zato termin uskladimo vnaprej.",
      },
      {
        q: "Ali mora pri menjavi sodelovati distributer?",
        a: "Pri menjavi razdelilne omarice v hiši ali stanovanju ne. Distributer je vključen, če se spreminja merilno mesto ali priključna moč.",
      },
    ],
    contactTitle: { before: "Stara omarica v ", accent: "Mariboru", after: " ali okolici?" },
  },
  {
    slug: "meritve",
    formLabel: "Meritve elektroinštalacij",
    name: "Meritve elektroinštalacij",
    short: "Meritve elektroinštalacij",
    teaser:
      "Izvajanje meritev za preverjanje varnosti, ustreznosti in pravilnega delovanja elektroinštalacij.",
    related: ["prenova-elektroinstalacij", "elektro-vzdrzevanje", "elektro-omarice"],
    title: "Meritve elektroinštalacij Maribor",
    description:
      "Meritve elektroinštalacij v Mariboru in okolici: izolacijska upornost, zaščitni vodnik, impedanca zanke in FID stikala. Poročilo o meritvah za tehnični pregled, prodajo ali zavarovalnico.",
    h1: { before: "Meritve ", accent: "elektroinštalacij", after: " v Mariboru" },
    heroText:
      "Meritve elektroinštalacij za hiše, stanovanja in poslovne prostore v Mariboru in okolici. Preverimo, ali vas inštalacija ščiti tako, kot mora, in pripravimo poročilo o meritvah.",
    heroAlt: "Merilne sonde na sponkah razdelilne omarice med meritvami",
    statement:
      "Inštalacija lahko leta deluje brez težav in vseeno ne ščiti. Če FID stikalo ne izklopi dovolj hitro ali zaščitni vodnik ni sklenjen, se to pokaže šele ob okvari. Meritve to pokažejo prej.",
    photos: [
      {
        src: "/generated/services/meritve.jpg",
        alt: "Merilni instrument za meritve elektroinštalacij",
        subject: "multimeter",
        source: "illustration",
      },
      {
        src: PHOTOS.breakerPanel,
        alt: "Razdelilna omarica z odklopniki, pripravljena za meritve",
        subject: "wired breaker panel",
      },
    ],
    when: {
      title: { before: "Kdaj potrebujete ", accent: "meritve", after: "?" },
      lead: "Meritve so obvezne po vsaki novi ali prenovljeni inštalaciji, koristne pa tudi, ko o stanju napeljave ne veste dovolj.",
      items: [
        {
          naslov: "Nova gradnja ali tehnični pregled",
          tekst: "Poročilo o meritvah je del dokumentacije za uporabo objekta in za priklop pri distributerju.",
          icon: "file",
        },
        {
          naslov: "Prodaja ali nakup nepremičnine",
          tekst: "Kupec ve, kaj kupuje, prodajalec pa ima dokaz o stanju inštalacije.",
          icon: "key",
        },
        {
          naslov: "Zavarovalnica ali najemnik",
          tekst: "Zavarovalnice in najemniki poslovnih prostorov pogosto zahtevajo veljavno poročilo.",
          icon: "shield",
        },
        {
          naslov: "Periodični pregled v podjetju",
          tekst: "Poslovni in delovni prostori morajo inštalacije redno preverjati. Pripravimo urnik pregledov.",
          icon: "building",
        },
      ],
    },
    includes: {
      title: { before: "Kaj ", accent: "izmerimo", after: "?" },
      lead: "Meritve izvajamo z umerjenim instrumentom po standardu za nizkonapetostne inštalacije. Rezultate vpišemo v poročilo po tokokrogih.",
      items: [
        "Vizualni pregled omarice, vtičnic, spojev in označb",
        "Neprekinjenost zaščitnega vodnika in izenačitve potencialov",
        "Izolacijska upornost med vodniki",
        "Impedanca okvarne zanke in kratkostični tok",
        "Delovanje in izklopni čas FID stikal",
        "Upornost ozemljitve, kjer je potrebna",
        "Preverjanje faznega zaporedja na trifaznih tokokrogih",
      ],
    },
    steps: [
      {
        naslov: "Dogovor o obsegu",
        tekst: "Poveste, za kaj potrebujete meritve in kako velik je objekt.",
      },
      {
        naslov: "Termin",
        tekst: "Ob meritvah bo elektrika po tokokrogih za kratek čas izklopljena.",
      },
      {
        naslov: "Pregled in meritve",
        tekst: "Za hišo ali stanovanje traja to običajno nekaj ur.",
      },
      {
        naslov: "Poročilo",
        tekst: "Poročilo o meritvah z rezultati po tokokrogih prejmete v nekaj dneh.",
      },
      {
        naslov: "Odprava napak",
        tekst: "Če meritve pokažejo pomanjkljivosti, jih lahko odpravimo in ponovno izmerimo.",
      },
    ],
    prep: {
      title: "Kako se pripravite na meritve",
      items: [
        "Zagotovite dostop do omarice in vseh prostorov",
        "Izklopite in shranite podatke na računalnikih, ki bodo za kratek čas brez elektrike",
        "Pripravite prejšnje poročilo o meritvah in načrt inštalacije, če ju imate",
        "V podjetju nas opozorite na naprave, ki jih ne smemo izklopiti",
      ],
    },
    faq: [
      {
        q: "Kako pogosto je treba izvajati meritve?",
        a: "Po vsaki novi gradnji, prenovi ali večji spremembi inštalacije. Za poslovne in delovne prostore predpisi določajo periodične preglede. Za stanovanjske stavbe jih priporočamo ob prodaji, nakupu ali ko inštalacija ni bila pregledana več let.",
      },
      {
        q: "Kaj dobim po meritvah?",
        a: "Poročilo o meritvah z opisom objekta, uporabljenim instrumentom, rezultati za vsak tokokrog in oceno, ali inštalacija ustreza. Poročilo podpiše izvajalec meritev.",
      },
      {
        q: "Ali lahko merite inštalacijo, ki jo je naredil nekdo drug?",
        a: "Da. Meritve so neodvisne od izvajalca inštalacije. Če najdemo napake, jih opišemo v poročilu, odpravo pa lahko izvedemo mi ali prvotni izvajalec.",
      },
      {
        q: "Koliko časa traja meritev za hišo?",
        a: "Za stanovanje ali manjšo hišo nekaj ur. Večji objekti in poslovni prostori z veliko tokokrogi lahko trajajo dan ali več.",
      },
      {
        q: "Kaj, če meritve ne uspejo?",
        a: "V poročilu označimo tokokroge, ki ne ustrezajo, in razložimo, zakaj. Pogosti vzroki so prekinjen zaščitni vodnik, slaba izolacija ali FID stikalo, ki ne izklopi pravočasno.",
      },
    ],
    contactTitle: { before: "Potrebujete meritve v ", accent: "Mariboru", after: " ali okolici?" },
  },
  {
    slug: "razsvetljava",
    formLabel: "Razsvetljava",
    name: "Montaža razsvetljave",
    short: "Razsvetljava",
    teaser:
      "Montaža notranje in zunanje razsvetljave za domove, poslovne prostore, okolico objektov in delovne površine.",
    related: ["pametne-instalacije", "elektroinstalacije", "industrijske-instalacije"],
    title: "Montaža razsvetljave Maribor",
    description:
      "Montaža notranje in zunanje razsvetljave v Mariboru in okolici. Stropna in vgradna svetila, LED trakovi, zatemnjevanje, senzorji in razsvetljava poslovnih prostorov.",
    h1: { before: "Montaža ", accent: "razsvetljave", after: " v Mariboru" },
    heroText:
      "Notranja in zunanja razsvetljava za domove, poslovne prostore in okolico objektov v Mariboru in okolici. Svetila montiramo, povežemo s stikali, zatemnilniki in senzorji.",
    heroAlt: "Vgradna stropna svetila in LED trak v dnevnem prostoru",
    statement:
      "Dobra razsvetljava se načrtuje skupaj z inštalacijo: kje so stikala, katere luči se prižigajo skupaj in kje bo potrebna zatemnitev. Kasneje je vse to težje izvesti in dražje.",
    photos: [
      {
        src: "/generated/services/razsvetljava.jpg",
        alt: "Notranja razsvetljava v prenovljenem prostoru",
        subject: "lighting",
        source: "illustration",
      },
      {
        src: PHOTOS.homeClients,
        alt: "Električar montira stropno svetilko v domu",
        subject: "electrician fitting a ceiling light in a home",
        source: "illustration",
      },
    ],
    when: {
      title: { before: "Kje uredimo ", accent: "razsvetljavo", after: "?" },
      lead: "Od ene svetilke do celotne razsvetljave objekta.",
      items: [
        {
          naslov: "Novogradnja ali prenova",
          tekst: "Razporeditev svetilnih mest, stikal in krogov, preden so stene zaprte.",
          icon: "home",
        },
        {
          naslov: "Menjava starih svetil",
          tekst: "Zamenjava s LED svetili za manjšo porabo in boljšo svetlobo.",
          icon: "lightbulb",
        },
        {
          naslov: "Okolica hiše",
          tekst: "Dovoz, vhod, terasa in vrt, s senzorji gibanja ali svetlobe.",
          icon: "sun",
        },
        {
          naslov: "Poslovni prostori in hale",
          tekst: "Pisarne, trgovine, delavnice in skladišča z dovolj svetlobe za delo.",
          icon: "building",
        },
      ],
    },
    includes: {
      title: { before: "Kaj ", accent: "uredimo", after: "?" },
      lead: "Svetila lahko kupite sami ali jih izberemo skupaj.",
      items: [
        "Razporeditev svetilnih mest in stikal",
        "Montaža stropnih, stenskih, visečih in vgradnih svetil",
        "LED trakovi z napajalniki in profili",
        "Zatemnjevanje in krmiljenje po skupinah",
        "Zunanja svetila s senzorji gibanja in svetlobe",
        "Razsvetljava poslovnih prostorov, delavnic in skladišč",
        "Preizkus delovanja vseh krogov",
      ],
    },
    steps: [
      {
        naslov: "Pogovor o željah",
        tekst: "Kje potrebujete svetlobo za delo in kje za vzdušje.",
      },
      {
        naslov: "Razporeditev",
        tekst: "Določimo svetilna mesta, stikala in skupine luči.",
      },
      {
        naslov: "Ponudba",
        tekst: "Material, svetila po izbiri in delo.",
      },
      {
        naslov: "Montaža",
        tekst: "Napeljava, montaža svetil in priklop na stikala ali senzorje.",
      },
      {
        naslov: "Nastavitev in preizkus",
        tekst: "Nastavimo senzorje in zatemnilnike ter preverimo vse kroge.",
      },
    ],
    prep: {
      title: "Kaj pripravite pred povpraševanjem",
      items: [
        "Izbrana svetila ali povezave do njih",
        "Tloris ali fotografije prostorov",
        "Želje glede zatemnjevanja in senzorjev",
        "Višino stropov, če gre za visoke prostore ali hale",
      ],
    },
    faq: [
      {
        q: "Ali montirate svetila, ki sem jih kupil sam?",
        a: "Da. Pred nakupom vam lahko svetujemo glede moči, barve svetlobe in tega, ali so primerna za zatemnjevanje.",
      },
      {
        q: "Ali LED svetila delujejo z obstoječim zatemnilnikom?",
        a: "Ne vedno. Stari zatemnilniki so bili narejeni za žarnice z žarilno nitko. Za LED potrebujete zatemnjiva svetila in zatemnilnik, ki je zanje primeren.",
      },
      {
        q: "Kaj potrebujem za LED trak?",
        a: "Napajalnik ustrezne moči na dostopnem mestu, aluminijast profil za hlajenje in difuzor ter napeljavo do stikala ali zatemnilnika.",
      },
      {
        q: "Ali uredite tudi zunanjo razsvetljavo s senzorji?",
        a: "Da. Montiramo zunanja svetila in senzorje gibanja ali svetlobe ter po potrebi položimo kabel do vrta ali dovoza.",
      },
    ],
    contactTitle: { before: "Urejate razsvetljavo v ", accent: "Mariboru", after: " ali okolici?" },
  },
  {
    slug: "pametne-instalacije",
    formLabel: "Pametne inštalacije",
    name: "Pametne inštalacije",
    short: "Pametne inštalacije",
    teaser:
      "Sodobne elektro rešitve za več udobja, boljši nadzor in učinkovitejše upravljanje prostora.",
    related: ["elektroinstalacije", "razsvetljava", "polnilnice"],
    title: "Pametne inštalacije in pametna hiša Maribor",
    description:
      "Pametne elektroinštalacije v Mariboru in okolici: upravljanje luči, senčil in ogrevanja, merjenje porabe in nadzor na daljavo. Žične rešitve za novogradnje, brezžične za prenove.",
    h1: { before: "Pametne ", accent: "inštalacije", after: " v Mariboru" },
    heroText:
      "Upravljanje luči, senčil, ogrevanja in porabe za hiše in poslovne prostore v Mariboru in okolici. Svetujemo pri izbiri sistema, ga napeljemo, nastavimo in vam ga predamo.",
    heroAlt: "Pametno stensko upravljalno stikalo v sodobnem domu",
    statement:
      "Pametna hiša ni aplikacija, ampak dobro napeljana inštalacija. Če so med gradnjo položeni pravi kabli do pravih mest, je sistem kasneje mogoče dograjevati brez odpiranja zidov.",
    photos: [
      {
        src: "/generated/services/pametne-instalacije.jpg",
        alt: "Pametna stikala in upravljanje doma",
        subject: "smart installation",
        source: "illustration",
      },
      {
        src: PHOTOS.cabinetWork,
        alt: "Električar ureja ožičenje v razdelilni omarici",
        subject: "electrician wiring a distribution cabinet",
        source: "illustration",
      },
    ],
    when: {
      title: { before: "Kdaj se ", accent: "splača", after: "?" },
      lead: "Pametni sistem je najlažje vgraditi med gradnjo, a tudi obstoječo hišo je mogoče nadgraditi.",
      items: [
        {
          naslov: "Gradite hišo",
          tekst: "Žični sistem je najzanesljivejši in ga je najlažje položiti pred ometi.",
          icon: "home",
        },
        {
          naslov: "Prenavljate brez rušenja",
          tekst: "Brezžični moduli gredo v obstoječe doze za stikala in vtičnice.",
          icon: "smartphone",
        },
        {
          naslov: "Želite nadzor nad porabo",
          tekst: "Smiselno pri toplotni črpalki, polnilnici ali sončni elektrarni.",
          icon: "gauge",
        },
        {
          naslov: "Senčila, luči in ogrevanje",
          tekst: "Urniki, scenariji in upravljanje na daljavo, ko vas ni doma.",
          icon: "clock",
        },
      ],
    },
    includes: {
      title: { before: "Kaj ", accent: "vključuje", after: "?" },
      lead: "Sistem izberemo glede na objekt in to, kaj želite upravljati, ne glede na znamko.",
      items: [
        "Svetovanje pri izbiri žičnega ali brezžičnega sistema",
        "Upravljanje razsvetljave, senčil in ogrevanja",
        "Pametna stikala, moduli in senzorji",
        "Merjenje porabe po tokokrogih ali napravah",
        "Scenariji, urniki in upravljanje na daljavo",
        "Priprava kablov za kasnejše nadgradnje",
        "Nastavitev aplikacije in predaja z navodili",
      ],
    },
    steps: [
      {
        naslov: "Pogovor o željah",
        tekst: "Kaj želite upravljati in kako: s stikali, telefonom ali samodejno.",
      },
      {
        naslov: "Izbira sistema",
        tekst: "Predlagamo žično ali brezžično rešitev in obseg.",
      },
      {
        naslov: "Napeljava",
        tekst: "Kabli in moduli, usklajeno z ostalo inštalacijo.",
      },
      {
        naslov: "Nastavitev",
        tekst: "Povežemo naprave, nastavimo scenarije in urnike.",
      },
      {
        naslov: "Predaja",
        tekst: "Pokažemo uporabo in pustimo navodila za kasnejše spremembe.",
      },
    ],
    prep: {
      title: "Kaj pripravite pred povpraševanjem",
      items: [
        "Seznam stvari, ki jih želite upravljati: luči, senčila, ogrevanje, vrata",
        "Tloris ali projekt objekta",
        "Podatke o toplotni črpalki, prezračevanju ali sončni elektrarni",
        "Informacijo, ali imate v vseh prostorih dober Wi-Fi signal",
      ],
    },
    faq: [
      {
        q: "Žični ali brezžični sistem?",
        a: "Za novogradnje priporočamo žični sistem, ker je zanesljivejši in ne odvisen od signala. Za prenove brez rušenja so primernejši brezžični moduli, ki gredo v obstoječe doze.",
      },
      {
        q: "Ali stikala delujejo tudi brez interneta?",
        a: "Sistem nastavimo tako, da osnovna stikala delujejo tudi brez interneta in aplikacije. Upravljanje na daljavo je dodatek, ne pogoj za prižig luči.",
      },
      {
        q: "Ali lahko nadgradim obstoječo inštalacijo?",
        a: "Da. Z brezžičnimi moduli v obstoječih dozah lahko postopoma dodajate upravljanje luči, senčil in vtičnic.",
      },
      {
        q: "Koliko stane pametna inštalacija?",
        a: "Odvisno od sistema in obsega. Upravljanje nekaj luči in senčil je majhen strošek, celovit žični sistem za hišo pa večja investicija. Ponudbo pripravimo po pogovoru o željah.",
      },
    ],
    contactTitle: { before: "Pametna hiša v ", accent: "Mariboru", after: " ali okolici?" },
  },
  {
    slug: "vticnice-stikala-varovalke",
    formLabel: "Montaža vtičnic, stikal in varovalk",
    name: "Montaža vtičnic, stikal in varovalk",
    short: "Vtičnice, stikala in varovalke",
    teaser:
      "Montaža, menjava in ureditev osnovnih elektro elementov za varno in praktično uporabo.",
    related: ["hisne-instalacije", "elektro-omarice", "prenova-elektroinstalacij"],
    title: "Montaža vtičnic, stikal in varovalk Maribor",
    description:
      "Menjava in montaža vtičnic, stikal in varovalk v Mariboru in okolici. Manjša elektro dela, priklop štedilnika in bojlerja ter iskanje napak, ko varovalka izpada.",
    h1: { before: "Menjava vtičnic in ", accent: "stikal", after: " v Mariboru" },
    heroText:
      "Manjša elektro dela v Mariboru in okolici: menjava vtičnic, stikal in varovalk, nove vtičnice, priklop naprav in iskanje napak, ko varovalka izpada.",
    heroAlt: "Električar z izvijačem priklaplja inštalacijski odklopnik",
    statement:
      "Manjša elektro dela ljudje najpogosteje poskusijo narediti sami. Zamenjava vtičnice je videti preprosta, a napačno priklopljen zaščitni vodnik ali zrahljan spoj se pokaže šele, ko je prepozno.",
    photos: [
      {
        src: "/generated/services/vticnice.jpg",
        alt: "Hrbtna stran vtičnice s priključki za fazni in nevtralni vodnik",
        subject: "back of a socket module with N and L terminals",
        source: "illustration",
      },
      {
        src: PHOTOS.socket,
        alt: "Stenska vtičnica pred menjavo",
        subject: "wall socket",
      },
    ],
    when: {
      title: { before: "Kdaj nas ", accent: "pokličete", after: "?" },
      lead: "Tudi za eno vtičnico. Več manjših del združimo v en obisk.",
      items: [
        {
          naslov: "Poškodovana ali ohlapna vtičnica",
          tekst: "Vtikač ne drži, ohišje je počeno ali vtičnica izpada iz stene.",
          icon: "plug",
        },
        {
          naslov: "Nova stikala ob prenovi",
          tekst: "Ob pleskanju ali prenovi zamenjamo stikala in vtičnice v enotno serijo.",
          icon: "toggle",
        },
        {
          naslov: "Varovalka izpada",
          tekst: "Poiščemo vzrok: preobremenitev, okvarjena naprava ali poškodovan kabel.",
          icon: "alert",
        },
        {
          naslov: "Priklop naprave",
          tekst: "Štedilnik, pečica, bojler, napa ali svetilo, ki ga ne želite priklapljati sami.",
          icon: "zap",
        },
      ],
    },
    includes: {
      title: { before: "Kaj ", accent: "uredimo", after: "?" },
      lead: "Pri vsakem obisku preverimo tudi, ali je element pravilno priklopljen na zaščitni vodnik.",
      items: [
        "Menjava vtičnic in stikal",
        "Nove vtičnice iz obstoječih doz",
        "Dvojne vtičnice, vtičnice z USB in zunanje vtičnice",
        "Menjava varovalk in odklopnikov",
        "Iskanje napake, ko varovalka ali FID izpada",
        "Priklop štedilnika, pečice, bojlerja in nape",
        "Montaža svetil in zvoncev",
      ],
    },
    steps: [
      {
        naslov: "Pokličete ali pišete",
        tekst: "Na kratko opišete, kaj je treba urediti.",
      },
      {
        naslov: "Termin",
        tekst: "Dogovorimo se za čas obiska.",
      },
      {
        naslov: "Material",
        tekst: "Prinesemo material ali uporabimo vašega, če ga že imate.",
      },
      {
        naslov: "Izvedba",
        tekst: "Zamenjamo ali namestimo elemente in priklopimo naprave.",
      },
      {
        naslov: "Preverjanje",
        tekst: "Preverimo priklop, zaščitni vodnik in delovanje.",
      },
    ],
    prep: {
      title: "Kaj pripravite pred povpraševanjem",
      items: [
        "Seznam vseh manjših del, da jih uredimo v enem obisku",
        "Fotografijo vtičnice ali stikala, ki ga menjamo",
        "Izbrano serijo stikal, če želite določen dizajn",
        "Podatke o napravi, ki jo priklapljamo",
      ],
    },
    faq: [
      {
        q: "Ali pridete tudi samo za eno vtičnico?",
        a: "Da. Uredimo tudi manjša dela. Če imate več drobnih stvari, jih zapišite na seznam, da jih opravimo v enem obisku.",
      },
      {
        q: "Zakaj mi izpada varovalka?",
        a: "Najpogosteje zaradi preobremenitve, ko je na istem tokokrogu preveč naprav, zaradi okvarjene naprave ali poškodovanega kabla. Če izpada FID stikalo, gre pogosto za vlago ali okvaro v eni od naprav.",
      },
      {
        q: "Vtičnica je topla. Je to nevarno?",
        a: "Da. Topla vtičnica pomeni slab stik ali preobremenitev. Napravo izklopite, vtičnice ne uporabljajte in nas pokličite.",
      },
      {
        q: "Ali lahko priklopite štedilnik ali bojler?",
        a: "Da. Preverimo, ali je priključno mesto ustrezno zaščiteno, in napravo priklopimo po navodilih proizvajalca.",
      },
    ],
    contactTitle: { before: "Manjše elektro delo v ", accent: "Mariboru", after: " ali okolici?" },
  },
  {
    slug: "elektro-vzdrzevanje",
    formLabel: "Elektro vzdrževanje",
    name: "Elektro vzdrževanje za podjetja",
    short: "Elektro vzdrževanje",
    teaser:
      "Redno in občasno elektro vzdrževanje za podjetja, poslovne prostore in večje objekte.",
    related: ["meritve", "industrijske-instalacije", "razsvetljava"],
    title: "Elektro vzdrževanje za podjetja Maribor",
    description:
      "Redno in občasno elektro vzdrževanje za podjetja, poslovne prostore in večstanovanjske stavbe v Mariboru in okolici. Pregledi, periodične meritve in odprava napak.",
    h1: { before: "Elektro ", accent: "vzdrževanje", after: " v Mariboru" },
    heroText:
      "Redno in občasno vzdrževanje elektroinštalacij za podjetja, poslovne prostore in večstanovanjske stavbe v Mariboru in okolici. Pregledi, meritve, odprava napak in evidenca del.",
    heroAlt: "Električar pregleduje stikališče v poslovnem objektu",
    statement:
      "Pri vzdrževanju je cilj, da se napaka odkrije na pregledu, ne takrat, ko obstane proizvodnja ali ugasne blagajna. Redni pregledi so cenejši od nujnih posredovanj.",
    photos: [
      {
        src: "/generated/services/vzdrzevanje.jpg",
        alt: "Električar med vzdrževanjem na dvižni ploščadi ob objektu",
        subject: "electrician working from a lift on a building",
        source: "illustration",
      },
      {
        src: PHOTOS.liftWork,
        alt: "Vzdrževalna dela na električni napeljavi na višini",
        subject: "electrician working from a lift",
      },
    ],
    when: {
      title: { before: "Za koga je ", accent: "vzdrževanje", after: "?" },
      lead: "Za vse, ki elektrike ne smejo prepustiti naključju in nimajo lastnega električarja.",
      items: [
        {
          naslov: "Pisarne in poslovni prostori",
          tekst: "Razsvetljava, vtičnice, omarice in zasilna razsvetljava.",
          icon: "building",
        },
        {
          naslov: "Proizvodnja in delavnice",
          tekst: "Stroji, priključna mesta in omarice, ki morajo delovati vsak dan.",
          icon: "factory",
        },
        {
          naslov: "Večstanovanjske stavbe",
          tekst: "Skupni prostori, stopnišča, kleti in garaže, v dogovoru z upravnikom.",
          icon: "layers",
        },
        {
          naslov: "Trgovine in lokali",
          tekst: "Kjer izpad pomeni zaprta vrata in izgubljen promet.",
          icon: "key",
        },
      ],
    },
    includes: {
      title: { before: "Kaj ", accent: "vključuje", after: "?" },
      lead: "Obseg in pogostost obiskov prilagodimo objektu in zahtevam vaše dejavnosti.",
      items: [
        "Redni pregledi omaric, spojev in priključnih mest",
        "Preizkus FID stikal in zasilne razsvetljave",
        "Periodične meritve elektroinštalacij",
        "Menjava svetil, vtičnic, stikal in odklopnikov",
        "Odprava napak in manjše predelave",
        "Priklop nove opreme",
        "Evidenca opravljenih del in priporočila",
      ],
    },
    steps: [
      {
        naslov: "Ogled objekta",
        tekst: "Pregledamo inštalacijo in zberemo obstoječo dokumentacijo.",
      },
      {
        naslov: "Plan vzdrževanja",
        tekst: "Predlagamo pogostost pregledov in obseg del.",
      },
      {
        naslov: "Redni obiski",
        tekst: "Pregledi in meritve po dogovorjenem urniku.",
      },
      {
        naslov: "Posredovanje ob napakah",
        tekst: "Odzivni čas za nujne primere določimo v dogovoru.",
      },
      {
        naslov: "Evidenca",
        tekst: "Po vsakem obisku zapišemo opravljeno delo in priporočila.",
      },
    ],
    prep: {
      title: "Kaj pripravite pred povpraševanjem",
      items: [
        "Vrsto in velikost objekta",
        "Obstoječa poročila o meritvah in sheme omaric",
        "Seznam znanih težav",
        "Kontaktno osebo za dostop do objekta",
      ],
    },
    faq: [
      {
        q: "Ali je treba skleniti pogodbo o vzdrževanju?",
        a: "Ne nujno. Lahko se dogovorimo za redne obiske po urniku ali nas pokličete po potrebi. Pri rednem vzdrževanju objekt poznamo in napake odpravimo hitreje.",
      },
      {
        q: "Ali posredujete tudi ob nujnih napakah?",
        a: "Da. Za stranke z dogovorom o vzdrževanju vnaprej določimo odzivni čas in kontakt za nujne primere.",
      },
      {
        q: "Ali vzdržujete tudi večstanovanjske stavbe?",
        a: "Da. Skupne prostore, stopnišča, kleti in garaže vzdržujemo v dogovoru z upravnikom stavbe.",
      },
      {
        q: "Kaj dobimo po obisku?",
        a: "Zapis opravljenih del, ugotovljenih pomanjkljivosti in priporočil. Po periodičnih meritvah prejmete tudi poročilo o meritvah.",
      },
    ],
    contactTitle: { before: "Iščete vzdrževalca v ", accent: "Mariboru", after: " ali okolici?" },
  },
];

export const getService = (slug: string) =>
  SERVICES.find((s) => s.slug === slug);

