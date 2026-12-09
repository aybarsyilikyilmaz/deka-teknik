export type AppLocale = 'tr' | 'en' | 'de'

export function normalizeLocale(locale?: string): AppLocale {
  if (locale === 'en' || locale === 'de') return locale
  return 'tr'
}

export interface CompanyInfo {
  shortName: string
  fullName: string
  address: string
  gsm1: string
  gsm1Href: string
  gsm2: string
  gsm2Href: string
  email: string
  emailHref: string
  distributor: string
  motto: string
  experienceYears: string
  domain: string
}

const COMPANY_INFO_BY_LOCALE: Record<AppLocale, CompanyInfo> = {
  tr: {
    shortName: 'DEKA Teknik',
    fullName: 'Deka Teknik Mekanik ve Elektronik Sistemleri Taahhüt Tic. ve San. Ltd. Şti.',
    address: 'Cumhuriyet Mah. Gümüş Sk. 5/24 Çayırova – Kocaeli',
    gsm1: '0533 658 24 01',
    gsm1Href: 'tel:+905336582401',
    gsm2: '0532 572 12 61',
    gsm2Href: 'tel:+905325721261',
    email: 'deka@dekateknik.com',
    emailHref: 'mailto:deka@dekateknik.com',
    distributor: 'Johnson Controls / Tyco Fire & Security – TOTAL WALTHER (Almanya) Türkiye Distribütörü',
    motto: 'Müşteri memnuniyeti ve üretime katkı esastır.',
    experienceYears: '25+',
    domain: 'https://dekateknik.com',
  },
  en: {
    shortName: 'DEKA Teknik',
    fullName: 'Deka Teknik Mekanik ve Elektronik Sistemleri Taahhüt Tic. ve San. Ltd. Şti.',
    address: 'Cumhuriyet Mah. Gümüş Sk. 5/24 Çayırova – Kocaeli, Turkey',
    gsm1: '+90 533 658 24 01',
    gsm1Href: 'tel:+905336582401',
    gsm2: '+90 532 572 12 61',
    gsm2Href: 'tel:+905325721261',
    email: 'deka@dekateknik.com',
    emailHref: 'mailto:deka@dekateknik.com',
    distributor: 'Johnson Controls / Tyco Fire & Security – TOTAL WALTHER (Germany) Official Turkey Distributor',
    motto: 'Customer satisfaction and contribution to uninterrupted production are paramount.',
    experienceYears: '25+',
    domain: 'https://dekateknik.com',
  },
  de: {
    shortName: 'DEKA Teknik',
    fullName: 'Deka Teknik Mekanik ve Elektronik Sistemleri Taahhüt Tic. ve San. Ltd. Şti.',
    address: 'Cumhuriyet Mah. Gümüş Sk. 5/24 Çayırova – Kocaeli, Türkei',
    gsm1: '+90 533 658 24 01',
    gsm1Href: 'tel:+905336582401',
    gsm2: '+90 532 572 12 61',
    gsm2Href: 'tel:+905325721261',
    email: 'deka@dekateknik.com',
    emailHref: 'mailto:deka@dekateknik.com',
    distributor: 'Johnson Controls / Tyco Fire & Security – TOTAL WALTHER (Deutschland) Offizieller Türkei-Distributor',
    motto: 'Kundenzufriedenheit und der Beitrag zu einer unterbrechungsfreien Produktion stehen an erster Stelle.',
    experienceYears: '25+',
    domain: 'https://dekateknik.com',
  },
}

export const COMPANY_INFO = COMPANY_INFO_BY_LOCALE.tr

export function getCompanyInfo(locale?: string): CompanyInfo {
  return COMPANY_INFO_BY_LOCALE[normalizeLocale(locale)]
}

export interface FireSystemItem {
  id: string
  title: string
  summary: string
  subItems?: string[]
  tag: string
}

const FIRE_SYSTEMS_BY_LOCALE: Record<AppLocale, FireSystemItem[]> = {
  tr: [
    {
      id: 'co2-gazli',
      tag: 'Gazlı Söndürme',
      title: 'CO2 Gazlı Yangın Söndürme Sistemleri',
      summary:
        'Endüstriyel boya kabinleri, baskı hatları, türbinler ve kritik elektrik/mekanik hacimler için hızlı ve kalıntısız söndürme çözümleri.',
      subItems: [
        'Düşük basınçlı tanklı KOTIKA® CO2 sistemleri',
        'Yüksek basınçlı tüplü CO2 sistemleri',
      ],
    },
    {
      id: 'su-sisi',
      tag: 'Su Sisi Teknolojisi',
      title: 'Su Sisi (Micro Drop®) Sistemleri',
      summary:
        'Minimum su tüketimi ile maksimum soğutma ve oksijen seyreltme etkisi sağlayan düşük basınçlı su sisi söndürme teknolojisi.',
    },
    {
      id: 'inergen',
      tag: 'Temiz Gazlı Sistem',
      title: 'INERGEN® Gazlı Yangın Söndürme Sistemleri',
      summary:
        'İnsan bulunan hacimlerde güvenle kullanılabilen, ozon tabakasına zarar vermeyen doğal gaz karışımlı temiz söndürme sistemleri.',
    },
    {
      id: 'sulu-sistemler',
      tag: 'Sulu Söndürme',
      title: 'Sulu Sistemler',
      summary:
        'Üretim tesisleri, depolar ve endüstriyel yapılar için uluslararası standartlara uygun otomatik sulu yangın söndürme hatları.',
      subItems: [
        'Sprinkler sistemleri',
        'Baskın / Deluge sistemleri',
        'Ön aksiyonlu / Preaction sistemler',
      ],
    },
    {
      id: 'kopuk-sistemleri',
      tag: 'Köpüklü Söndürme',
      title: 'Köpük Sistemleri',
      summary:
        'Yanıcı sıvı depoları, kimya tesisleri ve hangarlar için hızlı yayılım ve buhar kesme performansına sahip köpük çözümleri.',
      subItems: [
        'Yüksek genleşmeli köpük sistemleri',
        'Düşük genleşmeli köpük sistemleri',
        'Köpük karışımlı sprinkler sistemleri',
      ],
    },
    {
      id: 'kuru-kimyevi-toz',
      tag: 'Tozlu Söndürme',
      title: 'Kuru Kimyevi Tozlu Söndürme Sistemleri',
      summary:
        'A, B ve C sınıfı yüksek riskli endüstriyel yangınlara anında müdahale eden sabit kuru kimyevi tozlu sistemler.',
    },
  ],
  en: [
    {
      id: 'co2-gazli',
      tag: 'Gas Suppression',
      title: 'CO2 Gas Fire Suppression Systems',
      summary:
        'Rapid, residue-free suppression engineered for industrial paint booths, printing lines, turbines, and critical electrical/mechanical enclosures.',
      subItems: [
        'Low-pressure refrigerated KOTIKA® CO2 tank systems',
        'High-pressure CO2 cylinder battery systems',
      ],
    },
    {
      id: 'su-sisi',
      tag: 'Water Mist',
      title: 'Water Mist (Micro Drop®) Systems',
      summary:
        'Low-pressure fine water mist technology delivering maximum heat absorption and local oxygen displacement with minimal water usage.',
    },
    {
      id: 'inergen',
      tag: 'Clean Agent Gas',
      title: 'INERGEN® Clean Agent Suppression Systems',
      summary:
        'Zero ozone-depletion natural inert gas blend safe for occupied spaces, server rooms, control centers, and sensitive electronics.',
    },
    {
      id: 'sulu-sistemler',
      tag: 'Water-Based',
      title: 'Water-Based Fire Suppression Systems',
      summary:
        'Automatic hydraulically calculated water suppression networks compliant with international standards for factories, warehouses, and industrial plants.',
      subItems: [
        'Automatic wet & dry sprinkler systems',
        'Deluge water spray systems',
        'Preaction sprinkler systems',
      ],
    },
    {
      id: 'kopuk-sistemleri',
      tag: 'Foam Suppression',
      title: 'Foam Fire Suppression Systems',
      summary:
        'High-performance vapor-blanketing foam suppression solutions for flammable liquid storage, chemical plants, and aircraft hangars.',
      subItems: [
        'High-expansion foam systems',
        'Low-expansion foam systems',
        'Foam-water sprinkler systems',
      ],
    },
    {
      id: 'kuru-kimyevi-toz',
      tag: 'Dry Chemical',
      title: 'Dry Chemical Powder Suppression Systems',
      summary:
        'Fixed dry chemical suppression systems providing instantaneous knockdown for high-risk Class A, B, and C industrial fires.',
    },
  ],
  de: [
    {
      id: 'co2-gazli',
      tag: 'Gaslöschtechnik',
      title: 'CO2-Gaslöschanlagen',
      summary:
        'Schnelle, rückstandsfreie Brandbekämpfung für industrielle Lackierkabinen, Druckmaschinen, Turbinen sowie kritische Elektro- und Technikräume.',
      subItems: [
        'Niederdruck-Tanklöschanlagen KOTIKA® CO2',
        'Hochdruck-CO2-Flaschenbatterieanlagen',
      ],
    },
    {
      id: 'su-sisi',
      tag: 'Wassernebel',
      title: 'Wassernebel-Löschanlagen (Micro Drop®)',
      summary:
        'Niederdruck-Feinsprüh- und Wassernebeltechnik für maximale Kühlwirkung und lokale Sauerstoffverdrängung bei minimalem Wassereinsatz.',
    },
    {
      id: 'inergen',
      tag: 'Inertgas-System',
      title: 'INERGEN®-Gaslöschanlagen',
      summary:
        'Umweltneutrales Inertgasgemisch ohne Ozonabbaupotenzial für personengefährdete Räume, Rechenzentren, Leitwarten und empfindliche Elektronik.',
    },
    {
      id: 'sulu-sistemler',
      tag: 'Wasserlöschtechnik',
      title: 'Wasserlöschanlagen',
      summary:
        'Hydraulisch berechnete automatische Wasserlöschanlagen nach internationalen Normen für Produktionswerke, Logistiklager und Industriebauten.',
      subItems: [
        'Sprinkleranlagen (Nass- und Trockensysteme)',
        'Sprühwasser-Löschanlagen (Deluge)',
        'Vorgesteuerte Sprinkleranlagen (Preaction)',
      ],
    },
    {
      id: 'kopuk-sistemleri',
      tag: 'Schaumlöschtechnik',
      title: 'Schaumlöschanlagen',
      summary:
        'Leistungsstarke Schaumlöschsysteme mit schneller Ausbreitung und zuverlässiger Dampfsperre für Gefahrstofflager, Chemieanlagen und Hangars.',
      subItems: [
        'Leichtschaum-Löschanlagen',
        'Schwerschaum-Löschanlagen',
        'Schaum-Wasser-Sprinkleranlagen',
      ],
    },
    {
      id: 'kuru-kimyevi-toz',
      tag: 'Pulverlöschtechnik',
      title: 'Pulverlöschanlagen',
      summary:
        'Stationäre Pulverlöschanlagen zur schlagartigen Brandbekämpfung bei hochgefährlichen Industriebränden der Brandklassen A, B und C.',
    },
  ],
}

export const FIRE_SYSTEMS: FireSystemItem[] = FIRE_SYSTEMS_BY_LOCALE.tr

export function getFireSystems(locale?: string): FireSystemItem[] {
  return FIRE_SYSTEMS_BY_LOCALE[normalizeLocale(locale)]
}

export interface ServiceStepItem {
  step: string
  title: string
  description: string
}

const SERVICE_STEPS_BY_LOCALE: Record<AppLocale, ServiceStepItem[]> = {
  tr: [
    {
      step: '01',
      title: 'Sahada Yangın Risk Analizi',
      description: 'Tesisinizdeki yanıcı yük, proses riskleri ve yapısal koşulların yerinde teknik incelenmesi.',
    },
    {
      step: '02',
      title: 'Standartlara Uygun Sistem Dizaynı ve Anahtar Teslim Kurulum',
      description: 'Müşteri odaklı, ulusal ve uluslararası standartlara uygun mühendislik tasarımı ve uçtan uca kurulum.',
    },
    {
      step: '03',
      title: 'Gaz / Su Hidrolik Hesap ve Analizi',
      description: 'TOTAL WALTHER mühendislik normları doğrultusunda bilgisayar destekli hidrolik akış ve basınç hesaplamaları.',
    },
    {
      step: '04',
      title: 'Elektrik / Mekanik Projelendirme',
      description: 'Uygulamaya esas mekanik borulama, vana istasyonu ve elektrik/algılama otomasyon projelerinin hazırlanması.',
    },
    {
      step: '05',
      title: 'Malzeme ve Yedek Parça Temini',
      description: 'Johnson Controls / Tyco – TOTAL WALTHER onaylı sistem ekipmanları ve orijinal yedek parça tedariki.',
    },
    {
      step: '06',
      title: 'Elektrik / Mekanik Montaj',
      description: 'Uzman saha ekiplerimizle proses duruşlarını minimize ederek güvenli ve standartlara uygun montaj.',
    },
    {
      step: '07',
      title: 'Elektrik / Mekanik Montaj Süpervizyonu',
      description: 'Saha uygulamalarının mühendislik şartnamelerine ve proje detaylarına birebir uygunluğunun denetlenmesi.',
    },
    {
      step: '08',
      title: 'İşletmeye Alma ve Sistem Eğitimi',
      description: 'Tüm senaryo testleri tamamlanarak sistemin devreye alınması ve teknik personele kapsamlı kullanım eğitimi.',
    },
    {
      step: '09',
      title: 'Kontratlı Periyodik Bakım, Fonksiyon Testleri ve Tatbikatlı Eğitim',
      description: 'Düzenli bakım sözleşmeleri, gerçekçi fonksiyon testleri ve kullanıcılara yönelik uygulamalı tatbikat eğitimleri.',
    },
    {
      step: '10',
      title: 'Satış Sonrası Servis',
      description: 'Kesintisiz teknik destek, acil müdahale, orijinal yedek parça ve uzun ömürlü sistem güvencesi.',
    },
  ],
  en: [
    {
      step: '01',
      title: 'On-Site Fire Risk Analysis',
      description: 'Detailed field inspection of fire load, process hazards, ventilation, and structural enclosure conditions.',
    },
    {
      step: '02',
      title: 'Code-Compliant System Design & Turnkey Execution',
      description: 'Tailored engineering design and end-to-end turnkey delivery aligned with EN, VdS, NFPA, and national codes.',
    },
    {
      step: '03',
      title: 'Gas & Water Hydraulic Calculation & Flow Analysis',
      description: 'Software-verified two-phase gas and water flow, pressure drop, and nozzle orifice calculations per TOTAL WALTHER standards.',
    },
    {
      step: '04',
      title: 'Electrical & Mechanical Engineering Drawings',
      description: 'Detailed isometric piping, selector valve manifolds, cross-zone detection, and process interlock schematics.',
    },
    {
      step: '05',
      title: 'Certified Equipment & OEM Spare Parts Supply',
      description: 'Supply of genuine Johnson Controls / Tyco – TOTAL WALTHER approved valves, tanks, nozzles, and OEM spare parts.',
    },
    {
      step: '06',
      title: 'Electrical & Mechanical Field Installation',
      description: 'Safe, standard-compliant installation by experienced field crews scheduled to minimize production downtime.',
    },
    {
      step: '07',
      title: 'Electrical & Mechanical Installation Supervision',
      description: 'Strict quality auditing to verify every weld, support, and detector loop matches engineering specifications.',
    },
    {
      step: '08',
      title: 'Commissioning & Operator System Training',
      description: 'Full scenario and interlock testing, formal commissioning, and comprehensive hands-on training for technical staff.',
    },
    {
      step: '09',
      title: 'Contracted Periodic Maintenance, Function Tests & Drill Training',
      description: 'Scheduled maintenance contracts, live function tests, and practical emergency drill training for plant personnel.',
    },
    {
      step: '10',
      title: '24/7 After-Sales Technical Service',
      description: 'Continuous technical support, rapid emergency response, genuine OEM spare parts, and long-term system lifecycle assurance.',
    },
  ],
  de: [
    {
      step: '01',
      title: 'Vor-Ort-Brandrisikoanalyse',
      description: 'Technische Bestandsaufnahme von Brandlasten, Prozessrisiken, Lüftungsparametern und baulichen Gegebenheiten vor Ort.',
    },
    {
      step: '02',
      title: 'Normgerechte Anlagenplanung & Schlüsselfertige Errichtung',
      description: 'Kundenorientierte Auslegung und schlüsselfertige Umsetzung gemäß EN-, VdS-, NFPA- und nationalen Vorschriften.',
    },
    {
      step: '03',
      title: 'Hydraulische Berechnung für Gas- und Wasserlöschanlagen',
      description: 'EDV-gestützte Strömungs-, Druckverlust- und Düsenberechnungen nach den Engineering-Richtlinien von TOTAL WALTHER.',
    },
    {
      step: '04',
      title: 'Elektro- und Mechanik-Ausführungsplanung',
      description: 'Erstellung von Rohrleitungsisometrien, Bereichsventilstationen, Meldelinienplänen und Prozessabschaltmatrizen (Interlock).',
    },
    {
      step: '05',
      title: 'Lieferung von Originalkomponenten & Ersatzteilen',
      description: 'Beschaffung zertifizierter Johnson Controls / Tyco – TOTAL WALTHER Systembauteile sowie originaler Ersatzteile.',
    },
    {
      step: '06',
      title: 'Elektro- und Mechanikmontage',
      description: 'Fachgerechte Montage durch spezialisierte Montageteams bei minimaler Beeinträchtigung des laufenden Produktionsbetriebs.',
    },
    {
      step: '07',
      title: 'Montageüberwachung (Supervision)',
      description: 'Lückenlose Überprüfung aller Montageleistungen auf exakte Übereinstimmung mit Spezifikationen und Ausführungsplänen.',
    },
    {
      step: '08',
      title: 'Inbetriebnahme & Betreiberschulung',
      description: 'Durchführung sämtlicher Funktions- und Steuerungstests sowie fundierte Einweisung des technischen Betriebspersonals.',
    },
    {
      step: '09',
      title: 'Vertragliche Wartung, Funktionsprüfungen & Löschübungen',
      description: 'Regelmäßige Wartungsverträge, realitätsnahe Funktionsprüfungen und praxisorientierte Brandschutzübungen vor Ort.',
    },
    {
      step: '10',
      title: 'Technischer Kundendienst & After-Sales-Service',
      description: 'Zuverlässiger technischer Support, Störungsdienst, Original-Ersatzteile und langfristige Betriebssicherheit.',
    },
  ],
}

export const SERVICE_STEPS = SERVICE_STEPS_BY_LOCALE.tr

export function getServiceSteps(locale?: string): ServiceStepItem[] {
  return SERVICE_STEPS_BY_LOCALE[normalizeLocale(locale)]
}

export interface ReferenceItem {
  company: string
  location: string
  sector: string
}

const SECTOR_TRANSLATIONS: Record<string, { en: string; de: string }> = {
  Otomotiv: { en: 'Automotive', de: 'Automobilindustrie' },
  'Otomotiv & Boyahane': { en: 'Automotive & Paint Shop', de: 'Automobil & Lackiererei' },
  'Otomotiv Yan Sanayi': { en: 'Automotive Tier Supplier', de: 'Automobilzulieferer' },
  'Alüminyum & Metal': { en: 'Aluminum & Metal', de: 'Aluminium & Metall' },
  Metal: { en: 'Metal Industry', de: 'Metallindustrie' },
  'Ambalaj & Baskı': { en: 'Flexible Packaging & Printing', de: 'Verpackung & Druck' },
  'Plastik & Enerji': { en: 'Plastics & Energy', de: 'Kunststoff & Energie' },
  'Ambalaj & Plastik': { en: 'Packaging & Plastics', de: 'Verpackung & Kunststoff' },
  'Beyaz Eşya': { en: 'Home Appliances', de: 'Haushaltsgeräte' },
  'Elektrik & Elektronik': { en: 'Electrical & Electronics', de: 'Elektrotechnik & Elektronik' },
  'Yapı Gereçleri': { en: 'Building Products', de: 'Bauprodukte & Sanitär' },
  'Sağlık & Gıda': { en: 'Healthcare & Food', de: 'Gesundheit & Lebensmittel' },
}

export const REFERENCES: ReferenceItem[] = [
  { company: 'Mercedes-Benz Türk A.Ş.', location: 'Hoşdere / İstanbul', sector: 'Otomotiv' },
  { company: 'Dürr AG / Mercedes-Benz Türk A.Ş.', location: 'Hoşdere / İstanbul', sector: 'Otomotiv & Boyahane' },
  { company: 'Mercedes-Benz Türk A.Ş.', location: 'Aksaray', sector: 'Otomotiv' },
  { company: 'Dürr AG / Mercedes-Benz Türk A.Ş.', location: 'Aksaray', sector: 'Otomotiv & Boyahane' },
  { company: 'Sturm Gruppe / Mercedes-Benz Türk A.Ş.', location: 'Aksaray', sector: 'Otomotiv' },
  { company: 'Mercedes-Benz Türk A.Ş.', location: 'Davutpaşa / İstanbul', sector: 'Otomotiv' },
  { company: 'Ford Otosan A.Ş.', location: 'Gölcük / Kocaeli', sector: 'Otomotiv' },
  { company: 'Eisenmann Masch. KG / Ford Otosan A.Ş.', location: 'Gölcük / Kocaeli', sector: 'Otomotiv & Boyahane' },
  { company: 'MAN Türkiye A.Ş.', location: 'Akyurt / Ankara', sector: 'Otomotiv' },
  { company: 'Jantsa Jant San. A.Ş.', location: 'Umurlu / Aydın', sector: 'Otomotiv Yan Sanayi' },
  { company: 'Assan Alüminyum A.Ş.', location: 'Tuzla / İstanbul', sector: 'Alüminyum & Metal' },
  { company: 'Panda Alüminyum A.Ş.', location: 'Düzce', sector: 'Alüminyum & Metal' },
  { company: 'Panda Alüminyum A.Ş.', location: 'Kazan / Ankara', sector: 'Alüminyum & Metal' },
  { company: 'Pamukkale Alüminyum', location: 'Denizli', sector: 'Alüminyum & Metal' },
  { company: 'Teknik Alüminyum San. A.Ş.', location: 'Çorlu', sector: 'Alüminyum & Metal' },
  { company: 'Cihan Metal Endüstri A.Ş.', location: 'Şekerpınar / Gebze', sector: 'Metal' },
  { company: 'Asaş Alüminyum A.Ş.', location: 'Akyazı / Sakarya', sector: 'Alüminyum & Metal' },
  { company: 'PMS Metal Profil Alüminyum A.Ş.', location: 'Bursa', sector: 'Alüminyum & Metal' },
  { company: 'İspak Esnek Ambalaj San. A.Ş.', location: 'Tuzla / İstanbul', sector: 'Ambalaj & Baskı' },
  { company: 'Naksan Plastik ve Enerji A.Ş.', location: 'Gaziantep', sector: 'Plastik & Enerji' },
  { company: 'Rotopak Matbaacılık A.Ş.', location: 'Tepeören / İstanbul', sector: 'Ambalaj & Baskı' },
  { company: 'Ecoplast Plastik Ambalaj A.Ş.', location: 'Gaziantep', sector: 'Ambalaj & Plastik' },
  { company: 'BSH Ev Aletleri A.Ş.', location: 'Çerkezköy / Tekirdağ', sector: 'Beyaz Eşya' },
  { company: 'Bufer-Legrand Elektrik A.Ş.', location: 'Gebze / Kocaeli', sector: 'Elektrik & Elektronik' },
  { company: 'Eczacıbaşı Yapı Gereçleri / Vitra Küvet', location: 'Şekerpınar / Gebze', sector: 'Yapı Gereçleri' },
  { company: 'İspak Esnek Ambalaj San. A.Ş.', location: 'İzmit', sector: 'Ambalaj & Baskı' },
  { company: 'Assan Alüminyum A.Ş.', location: 'Dilovası / Gebze', sector: 'Alüminyum & Metal' },
  { company: 'Lidersan Ambalaj (Lider Flexible)', location: 'Gaziantep', sector: 'Ambalaj & Baskı' },
  { company: 'Almesan Alüminyum A.Ş.', location: 'Kartepe / İzmit', sector: 'Alüminyum & Metal' },
  { company: 'Ecoplast Plastik Ambalaj A.Ş.', location: 'Mustafakemalpaşa / Bursa', sector: 'Ambalaj & Plastik' },
  { company: 'Saray Alüminyum A.Ş.', location: 'Çerkezköy / Tekirdağ', sector: 'Alüminyum & Metal' },
]

export function getReferences(locale?: string): ReferenceItem[] {
  const loc = normalizeLocale(locale)
  if (loc === 'tr') return REFERENCES
  return REFERENCES.map((item) => ({
    ...item,
    sector: SECTOR_TRANSLATIONS[item.sector]?.[loc] ?? item.sector,
  }))
}

export interface ProjectGalleryItem {
  id: string
  title: string
  category: string
  description: string
  slotName: string
}

const PROJECT_GALLERY_BY_LOCALE: Record<AppLocale, ProjectGalleryItem[]> = {
  tr: [
    {
      id: 'kotika-tanki',
      title: 'Düşük Basınçlı CO2 KOTIKA® Tankı ve Yönlendirme Vana İstasyonu',
      category: 'KOTIKA® Sistemi',
      description: 'Büyük hacimli endüstriyel tesisler için soğutmalı düşük basınçlı KOTIKA® CO2 depolama tankı ve vana istasyonu kurulumu.',
      slotName: 'project-kotika-tank',
    },
    {
      id: 'kotika-vanalar-vp2',
      title: 'Düşük Basınçlı CO2 Yönlendirme Vanaları ve VP-2 Mekanik Geciktirme Ünitesi',
      category: 'Kontrol & Vana Grubu',
      description: 'Çoklu koruma zonları için pnömatik yönlendirme vanaları, test grubu ve VP-2 mekanik geciktirme ünitesi.',
      slotName: 'project-kotika-vanalar-vp2',
    },
    {
      id: 'fast2000-hadde',
      title: 'Folyo Hadde Tesisi Tyco FAST 2000® CO2 Yangın Kontrol Kabini',
      category: 'Söndürme Otomasyonu',
      description: 'Alüminyum folyo hadde hattı çoklu zon CO2 boşaltma ve algılama otomasyonunu yöneten Tyco FAST 2000® kontrol panosu.',
      slotName: 'project-fast2000-hadde',
    },
    {
      id: 'co2-johnson-controls',
      title: 'Johnson Controls / TOTAL WALTHER Yüksek Basınçlı CO2 Tüp Bataryası',
      category: 'Yüksek Basınçlı CO2',
      description: 'Endüstriyel proses koruması için ana ve yedek kolektörlü yüksek basınçlı CO2 tüp bataryası.',
      slotName: 'project-co2-johnson-controls',
    },
    {
      id: 'tyco-deluge-vana',
      title: 'Çoklu Zon Tyco Deluge (Baskın) Vana ve Basınç Kontrol İstasyonu',
      category: 'Sulu & Deluge Sistemler',
      description: 'Yüksek riskli endüstriyel proses alanları için manometreli ve manuel tetiklemeli Tyco deluge vana grubu.',
      slotName: 'project-tyco-deluge',
    },
    {
      id: 'pompa-kolektor-hatti',
      title: 'Yüksek Basınçlı Söndürme Pompası ve 5 Zonlu Manifold Hattı',
      category: 'Pompa & Manifold',
      description: 'Çoklu koruma zonlarını besleyen yüksek basınçlı pompa ünitesi ve paralel galvanizli dağıtım kolektörleri.',
      slotName: 'project-pump-manifold',
    },
    {
      id: 'fast2000-boya',
      title: 'Boya Tesisi & Hazırlama Odası Tyco FAST 2000® Kontrol Paneli',
      category: 'Boyahane Otomasyonu',
      description: 'Boya tesisi ve solvent hazırlama odası CO2 söndürme sistemini yöneten Tyco FAST 2000® kontrol paneli.',
      slotName: 'project-fast2000-boya',
    },
    {
      id: 'exper-pac-baski',
      title: 'EXPER-PAC Baskı Makinası CO2 Gaz Boşaltma Ana Hatları',
      category: 'Baskı & Ambalaj',
      description: 'Yüksek hızlı rotogravür ve flekso baskı hatlarına özel lokal ve kabin içi CO2 boşaltma manifoldları.',
      slotName: 'project-exper-pac-co2',
    },
    {
      id: 'co2-bataryasi-26',
      title: '26 Ana / 26 Yedek Tüplü CO2 Bataryası',
      category: 'Yüksek Basınçlı CO2',
      description: 'Kesintisiz koruma sağlayan ana ve yedek manifoldlu yüksek basınçlı CO2 tüp bataryası istasyonu.',
      slotName: 'project-co2-batarya-26',
    },
  ],
  en: [
    {
      id: 'kotika-tanki',
      title: 'Low-Pressure Refrigerated KOTIKA® CO2 Storage Tank & Valve Skid',
      category: 'KOTIKA® System',
      description: 'Refrigerated low-pressure KOTIKA® bulk CO2 storage tank and pneumatic selector valve installation for large industrial plants.',
      slotName: 'project-kotika-tank',
    },
    {
      id: 'kotika-vanalar-vp2',
      title: 'Low-Pressure CO2 Selector Valves & VP-2 Mechanical Delay Unit',
      category: 'Control & Valve Station',
      description: 'Pneumatic multi-zone selector valves, control/test valve assembly, and VP-2 mechanical time-delay unit.',
      slotName: 'project-kotika-vanalar-vp2',
    },
    {
      id: 'fast2000-hadde',
      title: 'Aluminum Foil Mill Tyco FAST 2000® CO2 Extinguishing Control Cabinet',
      category: 'Release Automation',
      description: 'Tyco FAST 2000® control cabinet managing multi-zone CO2 discharge and detection interlocks for a rolling mill line.',
      slotName: 'project-fast2000-hadde',
    },
    {
      id: 'co2-johnson-controls',
      title: 'Johnson Controls / TOTAL WALTHER High-Pressure CO2 Cylinder Bank',
      category: 'High-Pressure CO2',
      description: 'High-pressure CO2 cylinder manifold bank with isolation switches engineered for continuous industrial protection.',
      slotName: 'project-co2-johnson-controls',
    },
    {
      id: 'tyco-deluge-vana',
      title: 'Multi-Zone Tyco Deluge Valve & Pressure Control Station',
      category: 'Water & Deluge Systems',
      description: 'Tyco deluge valve assembly with pressure gauges and manual pull-down release boxes for high-hazard zones.',
      slotName: 'project-tyco-deluge',
    },
    {
      id: 'pompa-kolektor-hatti',
      title: 'High-Pressure Suppression Pump & 5-Zone Distribution Manifold',
      category: 'Pump & Manifold',
      description: 'Heavy-duty high-pressure pump skid feeding five parallel galvanized zone risers and deluge control valves.',
      slotName: 'project-pump-manifold',
    },
    {
      id: 'fast2000-boya',
      title: 'Paint Shop & Mixing Room Tyco FAST 2000® Control Panel',
      category: 'Paint Shop Automation',
      description: 'Tyco FAST 2000® fire extinguishing control panel protecting paint booths and flammable solvent mixing rooms.',
      slotName: 'project-fast2000-boya',
    },
    {
      id: 'exper-pac-baski',
      title: 'EXPER-PAC Printing Press Main CO2 Discharge Piping',
      category: 'Printing & Packaging',
      description: 'Custom local-application and in-hood CO2 discharge manifolds engineered for high-speed rotogravure and flexographic presses.',
      slotName: 'project-exper-pac-co2',
    },
    {
      id: 'co2-bataryasi-26',
      title: '26 Main / 26 Reserve Cylinder High-Pressure CO2 Battery',
      category: 'High-Pressure CO2',
      description: 'High-pressure CO2 cylinder bank station with main and 100% reserve manifold for uninterrupted plant protection.',
      slotName: 'project-co2-batarya-26',
    },
  ],
  de: [
    {
      id: 'kotika-tanki',
      title: 'KOTIKA®-Niederdruck-CO2-Lagerbehälter & Ventilstation',
      category: 'KOTIKA®-System',
      description: 'Gekühlter Niederdruck-CO2-Tankbehälter vom Typ KOTIKA® mit pneumatischer Bereichsventilstation für Großanlagen.',
      slotName: 'project-kotika-tank',
    },
    {
      id: 'kotika-vanalar-vp2',
      title: 'Niederdruck-CO2-Bereichsventile & Mechanische Verzögerungseinheit VP-2',
      category: 'Steuer- & Ventilstation',
      description: 'Pneumatische Bereichsventile für den Mehrbereichsschutz mit Prüfgruppe und mechanischer Verzögerungseinheit VP-2.',
      slotName: 'project-kotika-vanalar-vp2',
    },
    {
      id: 'fast2000-hadde',
      title: 'Folienwalzwerk Tyco FAST 2000® CO2-Löschsteuerschrank',
      category: 'Löschsteuerung',
      description: 'Tyco FAST 2000® Schaltschrank zur Mehrbereichs-CO2-Ansteuerung und Branddetektion einer Aluminium-Walzlinie.',
      slotName: 'project-fast2000-hadde',
    },
    {
      id: 'co2-johnson-controls',
      title: 'Johnson Controls / TOTAL WALTHER Hochdruck-CO2-Flaschenbatterie',
      category: 'Hochdruck-CO2',
      description: 'Hochdruck-CO2-Flaschenbatterieanlage mit überwachten Absperrventilen für den zuverlässigen Industrieschutz.',
      slotName: 'project-co2-johnson-controls',
    },
    {
      id: 'tyco-deluge-vana',
      title: 'Mehrbereichs-Tyco-Sprühwasser-(Deluge)-Ventilstation',
      category: 'Wasser- & Deluge-Technik',
      description: 'Tyco-Deluge-Ventilgruppe mit Manometern und Handauslösekästen zur Überwachung kritischer Schutzzonen.',
      slotName: 'project-tyco-deluge',
    },
    {
      id: 'pompa-kolektor-hatti',
      title: 'Hochdruck-Löschpumpe & 5-Zonen-Verteilermanifold',
      category: 'Pumpen & Verteiler',
      description: 'Hochdruck-Pumpenaggregat zur Versorgung von fünf parallelen verzinkten Steigleitungen und Bereichsventilen.',
      slotName: 'project-pump-manifold',
    },
    {
      id: 'fast2000-boya',
      title: 'Lackieranlage & Mischraum Tyco FAST 2000® Löschsteuerzentrale',
      category: 'Lackieranlagen-Steuerung',
      description: 'Tyco FAST 2000® Brandmelde- und Löschsteuerzentrale zum Schutz von Lackierkabinen und Lösemittelräumen.',
      slotName: 'project-fast2000-boya',
    },
    {
      id: 'exper-pac-baski',
      title: 'CO2-Hauptlöschleitungen an einer EXPER-PAC Druckmaschine',
      category: 'Druck & Verpackung',
      description: 'Spezifisch ausgelegte Lokal- und Kabinen-CO2-Verteilerleitungen für schnelllaufende Tiefdruck- und Flexodruckanlagen.',
      slotName: 'project-exper-pac-co2',
    },
    {
      id: 'co2-bataryasi-26',
      title: 'CO2-Flaschenbatterie mit 26 Haupt- und 26 Reserveflaschen',
      category: 'Hochdruck-CO2',
      description: 'Hochdruck-CO2-Flaschenbatterieanlage mit Haupt- und Reservebatterie für unterbrechungsfreien Brandschutz.',
      slotName: 'project-co2-batarya-26',
    },
  ],
}

export const PROJECT_GALLERY: ProjectGalleryItem[] = PROJECT_GALLERY_BY_LOCALE.tr

export function getProjectGallery(locale?: string): ProjectGalleryItem[] {
  return PROJECT_GALLERY_BY_LOCALE[normalizeLocale(locale)]
}
