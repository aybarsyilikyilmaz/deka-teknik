import type { Metadata } from 'next'
import Image from 'next/image'
import { preload } from 'react-dom'
import { unstable_setRequestLocale } from 'next-intl/server'
import CTASection from '@/components/sections/CTASection'
import { Link } from '@/i18n/routing'
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react'
import { AppLocale, getCompanyInfo, normalizeLocale } from '@/data/dekaData'
import { buildBreadcrumbSchema, buildPageMetadata, ROUTE_PATHS } from '@/lib/seo'

interface SystemDetail {
  id: string
  title: string
  image: string
  imageAlt: string
  description: string
  features: string[]
  areas: string[]
}

interface SystemsPageContent {
  metaTitle: string
  metaDesc: string
  heroImgAlt: string
  heroTitlePrefix: string
  heroTitleHighlight: string
  heroSubtitle: string
  heroCta: string
  introTitlePrefix: string
  introTitleHighlight: string
  introTitleSuffix: string
  introSubtitle: string
  cardDetails: string
  areasHeading: string
  systemQuoteCta: string
  systems: SystemDetail[]
}

const CONTENT: Record<AppLocale, SystemsPageContent> = {
  tr: {
    metaTitle: 'Endüstriyel Yangın Söndürme ve Algılama Sistemleri — CO2, KOTIKA, Su Sisi & INERGEN',
    metaDesc:
      'TOTAL WALTHER (Almanya) Türkiye Distribütörü DEKA Teknik: düşük basınçlı KOTIKA CO2, tüplü CO2, Micro Drop su sisi, INERGEN, sprinkler, deluge, köpük ve yangın alarm sistemleri.',
    heroImgAlt: 'Endüstriyel tesiste yangın söndürme sistemi',
    heroTitlePrefix: 'Her Risk için Doğru',
    heroTitleHighlight: 'Söndürme Sistemi',
    heroSubtitle:
      'TOTAL WALTHER (Almanya) Türkiye distribütörü olarak gazlı, sulu, köpüklü ve tozlu söndürme sistemlerinden yangın algılamaya kadar 8 ana sistem grubunda çözüm sunuyoruz.',
    heroCta: 'Sistem Teklifi İste',
    introTitlePrefix: 'Endüstriyel Yangın Söndürme ve',
    introTitleHighlight: 'Algılama',
    introTitleSuffix: 'Çözümleri',
    introSubtitle:
      'Tesisinizdeki riskin türüne, hacmine ve insan bulunma durumuna göre en uygun sistemi seçiyor; projelendirme, montaj ve bakımını tek elden yürütüyoruz.',
    cardDetails: 'Detaylar',
    areasHeading: 'Uygulama Alanları',
    systemQuoteCta: 'Bu sistem için teklif alın',
    systems: [
      {
        id: 'co2-gazli',
        title: 'CO2 Gazlı Yangın Söndürme Sistemleri',
        image: '/images/systems/co2.jpg?v=2',
        imageAlt: 'Yüksek basınçlı CO2 tüp bataryası ve kırmızı dağıtım kolektörü',
        description:
          'Karbondioksit, ortamdaki oksijeni hızla seyrelterek yangını saniyeler içinde söndüren, iletken olmayan ve arkasında hiçbir kalıntı bırakmayan bir söndürme ajanıdır. Boya kabinleri, baskı makineleri, türbinler ve elektrik/mekanik hacimler için en etkili çözümlerden biridir.',
        features: [
          'Düşük basınçlı, soğutmalı KOTIKA® CO2 tank sistemleri',
          'Yüksek basınçlı tüplü CO2 bataryaları (ana + yedek)',
          'Tam hacim ve lokal uygulama (makine içi) koruma',
          'Çok zonlu yönlendirme vanaları ve mekanik geciktirme',
        ],
        areas: ['Boya Kabinleri', 'Baskı Hatları', 'Türbinler', 'Elektrik Odaları'],
      },
      {
        id: 'su-sisi',
        title: 'Su Sisi (Micro Drop®) Sistemleri',
        image: '/images/systems/water-mist.jpg',
        imageAlt: 'Endüstriyel makine holünde yüksek basınçlı su sisi deşarjı',
        description:
          'Yüksek basınçla mikron seviyesinde damlacıklara ayrılan su, geniş yüzey alanı sayesinde ısıyı çok hızlı emer ve alevin çevresindeki oksijeni seyreltir. Klasik sistemlere göre çok daha az su kullanarak ekipmana ve binaya verilen su hasarını en aza indirir.',
        features: [
          'Minimum su tüketimi ile maksimum soğutma etkisi',
          'İnsanlı hacimlerde güvenle kullanılabilir',
          'Paslanmaz çelik ince çaplı borulama',
          'Hızlı devreye alma ve düşük yeniden kurulum maliyeti',
        ],
        areas: ['Makine Holleri', 'Jeneratör Odaları', 'Kablo Galerileri', 'Tarihi Yapılar'],
      },
      {
        id: 'inergen',
        title: 'INERGEN® Gazlı Yangın Söndürme Sistemleri',
        image: '/images/systems/inergen.jpg',
        imageAlt: 'Veri merkezi yanında INERGEN temiz gaz tüp bataryası',
        description:
          'Azot, argon ve az miktarda CO2 karışımından oluşan INERGEN®, doğada zaten bulunan gazlardan meydana gelir. Ozon tabakasına zarar vermez, kalıntı bırakmaz ve insanların bulunduğu hacimlerde güvenle kullanılabilir.',
        features: [
          'Çevre dostu, sıfır ozon tüketim potansiyeli',
          'İnsan bulunan hacimlerde güvenli konsantrasyon',
          'Elektronik ekipmana zarar vermeyen temiz ajan',
          'Uzun mesafeli borulama ve çoklu hacim koruması',
        ],
        areas: ['Veri Merkezleri', 'Kontrol Odaları', 'Arşivler', 'Telekom Odaları'],
      },
      {
        id: 'sulu-sistemler',
        title: 'Sulu Sistemler',
        image: '/images/systems/sprinkler.jpg?v=2',
        imageAlt: 'Isıya duyarlı cam ampullü otomatik yangın sprinkler başlığı',
        description:
          'Üretim tesisleri, depolar ve endüstriyel yapılar için uluslararası standartlara uygun otomatik sulu söndürme hatları kuruyoruz. Riskin türüne göre ıslak borulu, baskın (deluge) veya ön aksiyonlu sistemleri hidrolik hesaplarla projelendiriyoruz.',
        features: [
          'Sprinkler sistemleri',
          'Baskın / Deluge sistemleri',
          'Ön aksiyonlu / Preaction sistemler',
          'Hidrolik hesaplı pompa ve vana istasyonları',
        ],
        areas: ['Depolar', 'Üretim Holleri', 'Lojistik Merkezleri', 'Ofis Binaları'],
      },
      {
        id: 'kopuk-sistemleri',
        title: 'Köpük Sistemleri',
        image: '/images/systems/foam.jpg?v=2',
        imageAlt: 'Endüstriyel hangarda tavan tipi yüksek genleşmeli köpük söndürme sistemi deşarjı',
        description:
          'Yanıcı sıvı yangınlarında köpük, sıvının yüzeyini örterek yanıcı buharın çıkışını keser ve yangını boğar. Kimya tesisleri, solvent depoları ve hangarlar için hızlı yayılan, yüksek performanslı köpük çözümleri sunuyoruz.',
        features: [
          'Yüksek genleşmeli köpük sistemleri',
          'Düşük genleşmeli köpük sistemleri',
          'Köpük karışımlı sprinkler sistemleri',
          'Köpük konsantre tankları ve oranlayıcılar',
        ],
        areas: ['Tank Sahaları', 'Kimya Tesisleri', 'Hangarlar', 'Solvent Depoları'],
      },
      {
        id: 'kuru-kimyevi-toz',
        title: 'Kuru Kimyevi Tozlu Söndürme Sistemleri',
        image: '/images/systems/dry-chemical.jpg',
        imageAlt: 'Endüstriyel tesiste sabit kuru kimyevi toz söndürme tankları',
        description:
          'A, B ve C sınıfı yüksek riskli endüstriyel yangınlara anında müdahale eden sabit kuru kimyevi tozlu sistemler, yanma zincirini kimyasal olarak keserek çok hızlı söndürme sağlar.',
        features: [
          'Azot tahrikli basınçlı toz tankları',
          'Otomatik ve manuel tetikleme seçenekleri',
          'Yanıcı sıvı ve gaz yangınlarına hızlı müdahale',
          'Dış ortam ve zorlu saha koşullarına uygun yapı',
        ],
        areas: ['Petrokimya', 'Dolum Tesisleri', 'Yükleme Rampaları', 'Proses Alanları'],
      },
      {
        id: 'mutfak-davlumbaz',
        title: 'Mutfak Davlumbaz Söndürme Sistemleri',
        image: '/images/systems/kitchen-hood.jpg?v=2',
        imageAlt: 'Endüstriyel paslanmaz çelik mutfak davlumbazı ve yağ tutucu filtre modülleri',
        description:
          'Endüstriyel mutfaklarda yağ kaynaklı yangınlar çok hızlı büyür. Davlumbaz, baca kanalı ve pişirme ekipmanlarını koruyan otomatik sistemler, yangını algılar algılamaz gaz/enerji beslemesini keser ve ıslak kimyasal ajanla söndürür.',
        features: [
          'Davlumbaz, filtre ve baca kanalı koruması',
          'Otomatik gaz kesme vanası entegrasyonu',
          'Islak kimyasal ajan ile yeniden tutuşma önleme',
          'Mekanik veya elektrikli algılama',
        ],
        areas: ['Oteller', 'Yemekhaneler', 'Restoranlar', 'Hastaneler'],
      },
      {
        id: 'yangin-alarm',
        title: 'Yangın Alarm ve İhbar Sistemleri',
        image: '/images/systems/fire-alarm.jpg?v=2',
        imageAlt: 'Adresli yangın algılama panelleri ve optik duman dedektörleri',
        description:
          'Erken algılama, her yangın güvenliği sisteminin temelidir. Adresli ve konvansiyonel algılama panelleri, endüstriyel dedektörler ve söndürme sistemleriyle tam entegre erken uyarı altyapısı kuruyoruz.',
        features: [
          'Adresli ve konvansiyonel yangın alarm panelleri',
          'Duman, ısı, alev ve hat tipi dedektörler',
          'Söndürme sistemleriyle çapraz zon entegrasyonu',
          'Siren, flaşör ve acil anons altyapısı',
        ],
        areas: ['Fabrikalar', 'Depolar', 'Ticari Binalar', 'Enerji Tesisleri'],
      },
    ],
  },
  en: {
    metaTitle: 'Industrial Fire Suppression & Detection Systems — CO2, KOTIKA, Water Mist & INERGEN',
    metaDesc:
      'Official Turkey Distributor of TOTAL WALTHER (Germany): low-pressure KOTIKA CO2, cylinder CO2, Micro Drop water mist, INERGEN, sprinkler, deluge, foam, and fire alarm systems.',
    heroImgAlt: 'Industrial fire suppression system installation',
    heroTitlePrefix: 'The Right',
    heroTitleHighlight: 'Suppression System',
    heroSubtitle:
      'As the official Turkey distributor of TOTAL WALTHER (Germany), we engineer 8 core fire protection system groups—from gaseous, water, foam, and dry chemical suppression to addressable fire detection.',
    heroCta: 'Request System Quote',
    introTitlePrefix: 'Industrial Fire Suppression &',
    introTitleHighlight: 'Detection',
    introTitleSuffix: 'Solutions',
    introSubtitle:
      'We select the optimal extinguishing agent for your hazard class, room volume, and occupancy profile—managing design, installation, and maintenance under one roof.',
    cardDetails: 'Details',
    areasHeading: 'Typical Applications',
    systemQuoteCta: 'Request a quote for this system',
    systems: [
      {
        id: 'co2-gazli',
        title: 'CO2 Gas Fire Suppression Systems',
        image: '/images/systems/co2.jpg?v=2',
        imageAlt: 'High-pressure CO2 cylinder bank and crimson discharge manifold',
        description:
          'Carbon dioxide rapidly displaces oxygen to extinguish fires within seconds—non-conductive and completely residue-free. It is one of the most effective solutions for paint booths, printing presses, turbines, and electrical/mechanical enclosures.',
        features: [
          'Low-pressure refrigerated KOTIKA® CO2 bulk tank systems',
          'High-pressure CO2 cylinder banks (main + 100% reserve)',
          'Total-flooding and local-application (in-machine) protection',
          'Multi-zone selector valves & VP-2 mechanical delay units',
        ],
        areas: ['Paint Booths', 'Printing Presses', 'Turbines', 'Switchgear Rooms'],
      },
      {
        id: 'su-sisi',
        title: 'Water Mist (Micro Drop®) Systems',
        image: '/images/systems/water-mist.jpg',
        imageAlt: 'High-pressure water mist discharge inside an industrial machinery hall',
        description:
          'Atomized at high pressure into micron-scale droplets, Micro Drop® water mist maximizes heat-absorbing surface area and locally displaces oxygen at the flame front—minimizing collateral water damage compared with conventional sprinklers.',
        features: [
          'Maximum cooling efficiency with minimal water consumption',
          'Safe for occupied machinery and technical spaces',
          'Small-bore corrosion-resistant stainless steel piping',
          'Rapid reset and minimal post-discharge downtime',
        ],
        areas: ['Machinery Halls', 'Generator Rooms', 'Cable Tunnels', 'Heritage Buildings'],
      },
      {
        id: 'inergen',
        title: 'INERGEN® Clean Agent Suppression Systems',
        image: '/images/systems/inergen.jpg',
        imageAlt: 'INERGEN clean agent cylinder battery protecting a data center',
        description:
          'Composed of naturally occurring nitrogen, argon, and a controlled fraction of CO2, INERGEN® has zero ozone depletion potential, leaves zero residue, and protects occupied spaces safely.',
        features: [
          'Environmentally neutral (ODP = 0, GWP = 0)',
          'Safe design concentration for occupied enclosures',
          'Non-conductive clean agent safe for live electronics',
          'Long-distance manifold routing for multi-room protection',
        ],
        areas: ['Data Centers', 'Control Rooms', 'Archives', 'Telecom Hubs'],
      },
      {
        id: 'sulu-sistemler',
        title: 'Water-Based Fire Suppression Systems',
        image: '/images/systems/sprinkler.jpg?v=2',
        imageAlt: 'Automatic fire sprinkler head with heat-sensitive glass bulb',
        description:
          'We design and install automatic water suppression networks compliant with EN, VdS, and NFPA standards—selecting wet-pipe, dry-pipe, deluge, or preaction configurations backed by full hydraulic calculations.',
        features: [
          'Automatic wet & dry sprinkler systems',
          'High-velocity deluge water spray systems',
          'Single & double-interlock preaction systems',
          'Hydraulically calculated fire pump & valve stations',
        ],
        areas: ['Warehouses', 'Production Halls', 'Logistics Centers', 'Commercial Facilities'],
      },
      {
        id: 'kopuk-sistemleri',
        title: 'Foam Fire Suppression Systems',
        image: '/images/systems/foam.jpg?v=2',
        imageAlt: 'Overhead high-expansion foam suppression discharge in an industrial hangar',
        description:
          'On flammable liquid fires, foam blankets the fuel surface to seal off flammable vapors, cool the liquid, and prevent reignition—ideal for chemical plants, solvent stores, tank farms, and hangars.',
        features: [
          'High-expansion foam total-flooding systems',
          'Low-expansion tank & bund foam systems',
          'Foam-water sprinkler & deluge networks',
          'Bladder tanks & precision foam proportioners',
        ],
        areas: ['Tank Farms', 'Chemical Plants', 'Aircraft Hangars', 'Solvent Warehouses'],
      },
      {
        id: 'kuru-kimyevi-toz',
        title: 'Dry Chemical Powder Suppression Systems',
        image: '/images/systems/dry-chemical.jpg',
        imageAlt: 'Fixed dry chemical powder suppression skids in an industrial plant',
        description:
          'Engineered for rapid flame knockdown across severe Class A, B, and C industrial hazards, fixed dry chemical systems chemically interrupt the combustion chain reaction in seconds.',
        features: [
          'Nitrogen-propelled pressurized powder vessels',
          'Automatic flame/heat release & manual actuation',
          'Instant knockdown on flammable liquid & gas fires',
          'Ruggedized construction for outdoor & harsh environments',
        ],
        areas: ['Petrochemical', 'Tanker Loading Racks', 'Transfer Stations', 'Process Skids'],
      },
      {
        id: 'mutfak-davlumbaz',
        title: 'Kitchen Hood Suppression Systems',
        image: '/images/systems/kitchen-hood.jpg?v=2',
        imageAlt: 'Commercial stainless steel kitchen exhaust hood and grease baffle filters',
        description:
          'High-temperature cooking oil fires escalate rapidly. Automatic wet-chemical hood systems detect fire immediately, shut off gas/electric fuel supplies, and saponify grease to prevent re-flash.',
        features: [
          'Simultaneous hood, plenum, duct & appliance protection',
          'Automatic mechanical/electrical gas shut-off interlock',
          'Saponifying wet-chemical agent prevents reignition',
          'Fusible-link or electronic linear thermal detection',
        ],
        areas: ['Hotels', 'Plant Cafeterias', 'Commercial Kitchens', 'Hospitals'],
      },
      {
        id: 'yangin-alarm',
        title: 'Fire Detection & Alarm Systems',
        image: '/images/systems/fire-alarm.jpg?v=2',
        imageAlt: 'Addressable fire alarm control panels and optical smoke detectors',
        description:
          'Early, false-alarm-resistant detection is the foundation of industrial fire protection. We integrate EN 54 addressable panels, specialized industrial detectors, and automatic suppression release matrices.',
        features: [
          'Addressable & conventional fire alarm control panels',
          'Optical smoke, thermal, IR/UV flame & linear heat detectors',
          'Cross-zone extinguishing release & HVAC/process interlocks',
          'Industrial sounders, beacons & emergency voice evacuation',
        ],
        areas: ['Manufacturing Plants', 'Warehouses', 'Commercial Complexes', 'Power Plants'],
      },
    ],
  },
  de: {
    metaTitle: 'Industrielle Brandbekämpfungs- & Brandmeldeanlagen — CO2, KOTIKA, Wassernebel & INERGEN',
    metaDesc:
      'Offizieller Türkei-Distributor von TOTAL WALTHER (Deutschland): KOTIKA-Niederdruck-CO2, Micro Drop Wassernebel, INERGEN, Sprinkler, Deluge, Schaum und Brandmeldeanlagen.',
    heroImgAlt: 'Industrielle Brandbekämpfungsanlage im Werkseinsatz',
    heroTitlePrefix: 'Das optimale',
    heroTitleHighlight: 'Löschsystem',
    heroSubtitle:
      'Als offizieller Türkei-Distributor von TOTAL WALTHER (Deutschland) bieten wir Lösungen in 8 zentralen Systemgruppen – von Gas-, Wasser-, Schaum- und Pulverlöschanlagen bis zur Brandmeldetechnik.',
    heroCta: 'Systemangebot anfordern',
    introTitlePrefix: 'Industrielle Brandbekämpfungs- &',
    introTitleHighlight: 'Brandmelde-',
    introTitleSuffix: 'Lösungen',
    introSubtitle:
      'Abgestimmt auf Brandlast, Raumvolumen und Personenbelegung wählen wir das optimale Löschverfahren und übernehmen Projektierung, Montage sowie Wartung aus einer Hand.',
    cardDetails: 'Details',
    areasHeading: 'Typische Einsatzbereiche',
    systemQuoteCta: 'Angebot für dieses System anfordern',
    systems: [
      {
        id: 'co2-gazli',
        title: 'CO2-Gaslöschanlagen',
        image: '/images/systems/co2.jpg?v=2',
        imageAlt: 'Hochdruck-CO2-Flaschenbatterie mit rotem Sammelrohr',
        description:
          'Kohlendioxid verdrängt den Luftsauerstoff in Sekundenschnelle, ist elektrisch nicht leitend und löscht völlig rückstandsfrei – ideal für Lackierkabinen, Druckmaschinen, Turbinen sowie Elektro- und Technikräume.',
        features: [
          'Gekühlte Niederdruck-Tanklöschanlagen KOTIKA® CO2',
          'Hochdruck-CO2-Flaschenbatterien (Haupt- & Reservebatterie)',
          'Raumschutz- und gezielte Einrichtungsschutz-Konzepte',
          'Mehrbereichs-Steuerventile & mechanische Verzögerung VP-2',
        ],
        areas: ['Lackierkabinen', 'Drucklinien', 'Turbinen', 'Elektroräume'],
      },
      {
        id: 'su-sisi',
        title: 'Wassernebel-Löschanlagen (Micro Drop®)',
        image: '/images/systems/water-mist.jpg',
        imageAlt: 'Hochdruck-Wassernebelflutung in einer Industriemaschinenhalle',
        description:
          'Unter Hochdruck feinst zerstäubte Mikrotropfen entziehen der Flamme durch ihre große Oberfläche schlagartig Wärme und verdrängen lokal den Sauerstoff – bei minimalem Löschwassereinsatz.',
        features: [
          'Maximale Kühlwirkung bei minimalem Wasserverbrauch',
          'Sicher einsetzbar in personengefährdeten Bereichen',
          'Korrosionsbeständiges Edelstahl-Rohrleitungsnetz',
          'Kurze Betriebsunterbrechung nach einer Auslösung',
        ],
        areas: ['Maschinenhallen', 'Generatorräume', 'Kabelkanäle', 'Denkmalbauten'],
      },
      {
        id: 'inergen',
        title: 'INERGEN®-Gaslöschanlagen',
        image: '/images/systems/inergen.jpg',
        imageAlt: 'INERGEN-Inertgas-Flaschenbatterie neben einem Rechenzentrum',
        description:
          'Als Gemisch aus Stickstoff, Argon und einem geringen Anteil CO2 besteht INERGEN® ausschließlich aus natürlichen Atmosphärengasen – rückstandsfrei, umweltneutral und sicher für besetzte Räume.',
        features: [
          'Umweltneutral (ODP = 0, GWP = 0)',
          'Personensichere Auslegungskonzentration',
          ' Rückstandsfreier Schutz empfindlicher Elektronik',
          'Mehrbereichsschutz über weite Rohrleitungsdistanzen',
        ],
        areas: ['Rechenzentren', 'Leitwarten', 'Archive', 'Telekommunikation'],
      },
      {
        id: 'sulu-sistemler',
        title: 'Wasserlöschanlagen',
        image: '/images/systems/sprinkler.jpg?v=2',
        imageAlt: 'Automatischer Sprinklerkopf mit wärmeempfindlichem Glasfass',
        description:
          'Für Produktionswerke, Logistiklager und Industriebauten errichten wir normgerechte automatische Wasserlöschanlagen – hydraulisch berechnet als Nass-, Trocken-, Sprühwasser- (Deluge) oder Preaction-System.',
        features: [
          'Automatische Nass- und Trockensprinkleranlagen',
          'Sprühwasser-Löschanlagen (Deluge)',
          'Vorgesteuerte Sprinkleranlagen (Preaction)',
          'Hydraulisch ausgelegte Pumpen- und Ventilstationen',
        ],
        areas: ['Logistiklager', 'Fertigungshallen', 'Distributionszentren', 'Verwaltungsbauten'],
      },
      {
        id: 'kopuk-sistemleri',
        title: 'Schaumlöschanlagen',
        image: '/images/systems/foam.jpg',
        imageAlt: 'Leichtschaum-Flutung in einem Industriehangar',
        description:
          'Bei Flüssigkeitsbränden bildet Löschschaum eine geschlossene Decke, unterbindet das Ausgasen brennbarer Dämpfe und erstickt den Brand – optimal für Chemieanlagen, Gefahrstofflager und Hangars.',
        features: [
          'Leichtschaum-Löschanlagen für Großräume',
          'Schwer- und Mittelschaumsysteme für Tanklager',
          'Schaum-Wasser-Sprinkleranlagen',
          'Schaummitteltanks und präzise Zumischeinrichtungen',
        ],
        areas: ['Tanklager', 'Chemieanlagen', 'Flugzeughangars', 'Lösemittellager'],
      },
      {
        id: 'kuru-kimyevi-toz',
        title: 'Pulverlöschanlagen',
        image: '/images/systems/dry-chemical.jpg',
        imageAlt: 'Stationäre Pulverlöschbehälter in einer Industrieanlage',
        description:
          'Stationäre Pulverlöschanlagen greifen über den antikatalytischen Löscheffekt unmittelbar in die Verbrennungsreaktion ein und löschen hochgefährliche Brände der Klassen A, B und C schlagartig.',
        features: [
          'Stickstoffgetriebene Löschpulverbehälter',
          'Automatische und manuelle Auslöseoptionen',
          'Schlagartige Löschwirkung bei Flüssigkeits- & Gasbränden',
          'Robuste Ausführung für Außenbereiche & raue Umgebungen',
        ],
        areas: ['Petrochemie', 'Abfüllanlagen', 'Verladerampen', 'Prozessanlagen'],
      },
      {
        id: 'mutfak-davlumbaz',
        title: 'Küchenhauben-Löschanlagen',
        image: '/images/systems/kitchen-hood.jpg?v=2',
        imageAlt: 'Edelstahl-Großküchenabzugshaube mit Fettabscheiderfiltern',
        description:
          'Fettbrände in Großküchen breiten sich extrem schnell aus. Automatische Küchenschutzsysteme detektieren den Brand sofort, unterbrechen Gas-/Stromzufuhr und verhindern durch Verseifung zuverlässig Rückzündungen.',
        features: [
          'Schutz von Dunstabzugshaube, Filtern, Abluftkanal & Geräten',
          'Automatische Gas- und Energieabschaltung',
          'Spezial-Nasslöschmittel gegen Rückzündung',
          'Mechanische oder elektronische Auslösung',
        ],
        areas: ['Hotels', 'Werkskantinen', 'Gastronomie', 'Krankenhäuser'],
      },
      {
        id: 'yangin-alarm',
        title: 'Brandmelde- und Alarmierungsanlagen',
        image: '/images/systems/fire-alarm.jpg?v=2',
        imageAlt: 'Adressierbare Brandmeldezentralen und optische Rauchmelder',
        description:
          'Früheste Detektion ist das Fundament jedes Brandschutzkonzepts. Wir realisieren adressierbare und konventionelle Brandmeldeanlagen nach EN 54 mit direkter Ansteuerung der Löschanlagen.',
        features: [
          'Adressierbare & konventionelle Brandmeldezentralen',
          'Rauch-, Wärme-, Flammen- und Linienwärmemelder',
          'Zweimelder-Abhängigkeit & Löschsteuerzentralen',
          'Optische/akustische Signalgeber & Sprachalarmierung',
        ],
        areas: ['Produktionswerke', 'Lagerhallen', 'Gewerbebauten', 'Kraftwerke'],
      },
    ],
  },
}

// Keep foam.jpg?v=2 consistent across all locales
CONTENT.de.systems[4].image = '/images/systems/foam.jpg?v=2'

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const c = CONTENT[normalizeLocale(locale)]
  return buildPageMetadata({
    locale,
    route: 'systems',
    title: c.metaTitle,
    description: c.metaDesc,
  })
}

export default async function SystemsPage({ params: { locale: rawLocale } }: Props) {
  unstable_setRequestLocale(rawLocale)
  preload('/images/systems/systems-hero.webp', { as: 'image', fetchPriority: 'high' })
  const locale = normalizeLocale(rawLocale)
  const c = CONTENT[locale]
  const companyInfo = getCompanyInfo(locale)
  const pagePath = ROUTE_PATHS.systems[locale]

  const breadcrumbSchema = buildBreadcrumbSchema(locale, [
    { name: c.metaTitle, path: pagePath },
  ])

  const systemsListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: c.metaTitle,
    itemListElement: c.systems.map((sys, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: sys.title,
        description: sys.description,
        url: `https://dekateknik.com${pagePath}#${sys.id}`,
        provider: {
          '@type': 'Organization',
          name: companyInfo.fullName,
        },
      },
    })),
  }

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(systemsListSchema) }}
      />
      {/* Photographic Hero */}
      <section className="relative min-h-[420px] sm:min-h-[460px] lg:min-h-[520px] flex items-end pt-28 sm:pt-32 pb-12 sm:pb-16 md:pb-20 overflow-hidden bg-industrial-950 text-white">
        <Image
          src="/images/systems/systems-hero.webp"
          alt={c.heroImgAlt}
          fill
          unoptimized
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-industrial-950/95 via-industrial-950/75 to-industrial-950/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-industrial-950/90 via-transparent to-black/40"
          aria-hidden="true"
        />

        <div className="container-custom relative z-10 w-full">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-extrabold font-display leading-[1.1] tracking-tight">
              {c.heroTitlePrefix}{' '}
              <span className="text-brand-500">{c.heroTitleHighlight}</span>
            </h1>
            <p className="text-base md:text-lg text-gray-200 mt-5 max-w-2xl leading-relaxed">
              {c.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 mt-7 sm:mt-8">
              <Link
                href="/iletisim"
                className="group min-h-[48px] inline-flex items-center justify-between sm:justify-center gap-3 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm pl-6 pr-2.5 py-2.5 rounded-full shadow-lg shadow-brand-600/25 transition-colors duration-200"
              >
                <span>{c.heroCta}</span>
                <span className="w-8 h-8 rounded-full bg-white text-brand-600 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
              <a
                href={companyInfo.gsm1Href}
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm px-5 py-3.5 rounded-full transition-colors duration-200"
              >
                <Phone className="w-4 h-4 text-brand-400" aria-hidden="true" />
                <span>{companyInfo.gsm1}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro + photo grid overview */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-display text-industrial-950 leading-[1.12] tracking-tight">
              {c.introTitlePrefix}{' '}
              <span className="text-brand-600">{c.introTitleHighlight}</span>{' '}
              {c.introTitleSuffix}
            </h2>
            <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
              {c.introSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {c.systems.map((sys) => (
              <a
                key={sys.id}
                href={`#${sys.id}`}
                className="group relative block aspect-[16/10] sm:aspect-[4/5] rounded-2xl overflow-hidden bg-industrial-100 shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <Image
                  src={sys.image.split('?')[0].replace(/\.jpg$/, '.webp')}
                  alt={sys.imageAlt}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-industrial-950/90 via-industrial-950/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <h3 className="text-white font-bold font-display text-sm md:text-base leading-snug">
                    {sys.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-300 mt-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    {c.cardDetails} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed alternating system blocks */}
      <section className="py-20 md:py-28 bg-industrial-50">
        <div className="container-custom space-y-20 md:space-y-28">
          {c.systems.map((sys, index) => {
            const isReversed = index % 2 === 1
            return (
              <article
                key={sys.id}
                id={sys.id}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="group rounded-3xl overflow-hidden bg-industrial-100 shadow-xl shadow-industrial-950/10 border border-gray-200/80">
                    <div className="relative aspect-[3/2] w-full overflow-hidden">
                      <Image
                        src={sys.image.split('?')[0].replace(/\.jpg$/, '.webp')}
                        alt={sys.imageAlt}
                        fill
                        unoptimized
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-industrial-950 leading-tight tracking-tight">
                    {sys.title}
                  </h3>
                  <p className="text-gray-600 text-base leading-relaxed mt-4">{sys.description}</p>

                  <ul className="mt-6 space-y-3">
                    {sys.features.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-sm sm:text-[15px] text-industrial-900 font-medium leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 pt-6 border-t border-gray-200">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                      {c.areasHeading}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {sys.areas.map((area) => (
                        <span
                          key={area}
                          className="text-xs font-semibold text-industrial-700 bg-white border border-gray-200 px-3 py-1.5 rounded-full"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={{ pathname: '/iletisim', query: { system: sys.id }, hash: 'teklif-formu' }}
                    className="group inline-flex items-center gap-2 mt-7 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    <span>{c.systemQuoteCta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <CTASection />
    </div>
  )
}
