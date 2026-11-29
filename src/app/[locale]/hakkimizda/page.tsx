import type { Metadata } from 'next'
import { unstable_setRequestLocale } from 'next-intl/server'
import CTASection from '@/components/sections/CTASection'
import { Link } from '@/i18n/routing'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { AppLocale, getCompanyInfo, normalizeLocale } from '@/data/dekaData'
import { buildBreadcrumbSchema, buildPageMetadata, ROUTE_PATHS } from '@/lib/seo'

const MAPS_SEARCH_URL = 'https://www.google.com/maps?q=40.859458,29.372152'

interface AboutPageContent {
  metaTitle: string
  metaDesc: string
  pageTitle: string
  pageSubtitle: string
  navAria: string
  navItems: { href: string; label: string }[]
  s01Title: string
  s01RoleWord: string
  s01Para1End: string
  s01Para2: string
  s02Title: string
  s02Sub: string
  applicationLabel: string
  inspectBtn: string
  systemMatrix: { name: string; spec: string; application: string; anchor: string }[]
  s03Title: string
  s03Intro: string
  stepPrefix: string
  deliverables: { title: string; detail: string }[]
  s03LinkProcess: string
  s03LinkRisk: string
  s04Title: string
  s04Intro: string
  standards: { code: string; desc: string }[]
  s05Title: string
  s05Intro: string
  maintenanceProtocol: string[]
  s05LinkMaint: string
  s06Title: string
  sectors: { name: string; detail: string }[]
  s06LinkRefs: string
  s06LinkPhotos: string
  s07Title: string
  labelLegalName: string
  labelDistributorship: string
  labelAddress: string
  openInMaps: string
  labelHotlines: string
  whatsappLine: string
  labelEmail: string
}

const CONTENT: Record<AppLocale, AboutPageContent> = {
  tr: {
    metaTitle: 'Hakkımızda | Teknik & Kurumsal Profil',
    metaDesc:
      'Deka Teknik Mekanik ve Elektronik Sistemleri Taahhüt Tic. ve San. Ltd. Şti. — Tyco/Fire&Security TOTAL WALTHER (Almanya) Türkiye Distribütörü teknik kapasite, sistem parametreleri ve standartlar.',
    pageTitle: 'Hakkımızda',
    pageSubtitle: 'Kurumsal Mühendislik Kapasitemiz, Sistem Parametrelerimiz ve Uygulama Standartlarımız.',
    navAria: 'Sayfa içi bölümler',
    navItems: [
      { href: '#kurumsal-yapi', label: '01 Kurumsal Yapı' },
      { href: '#sistem-matrisi', label: '02 Sistem Matrisi' },
      { href: '#muhendislik-ciktilari', label: '03 Proje Çıktıları' },
      { href: '#standartlar', label: '04 Standartlar' },
      { href: '#bakim-protokolu', label: '05 Bakım Protokolü' },
      { href: '#kunye', label: '07 Kurumsal Künye' },
    ],
    s01Title: 'Kurumsal Mühendislik Yapısı',
    s01RoleWord: 'olarak',
    s01Para1End:
      'yüksek tehlike sınıfındaki endüstriyel tesisler için özel mühendislik gerektiren sabit yangın söndürme ve algılama sistemleri kurmaktadır.',
    s01Para2:
      'Tüm özellikli projelerimiz Almanya’daki TOTAL WALTHER yangın ve sistem mühendisleriyle ortak çalışılarak dizayn edilir. 25 yılı aşkın saha tecrübemizle risk analizinden hidrolik hesaba, orijinal ekipman tedarikinden saha süpervizyonu ve periyodik bakıma kadar uçtan uca teknik sorumluluk üstleniyoruz.',
    s02Title: 'Sistem Seçim & Teknik Parametre Matrisi',
    s02Sub: 'Tesisinizdeki tehlike sınıfına uygun sistemin teknik çalışma değerleri.',
    applicationLabel: 'Uygulama:',
    inspectBtn: 'İncele',
    systemMatrix: [
      {
        name: 'KOTIKA® Düşük Basınçlı CO2',
        spec: '18 – 21 bar / -20°C soğutmalı tank (2 – 60+ ton kapasite)',
        application: 'Çok zonlu boyahaneler, haddehaneler, büyük baskı tesisleri',
        anchor: 'co2-gazli',
      },
      {
        name: 'Yüksek Basınçlı Tüplü CO2',
        spec: '55 – 60 bar dikişsiz çelik tüp bataryası (Ana + Yedek kollektör)',
        application: 'Boya depoları, baskı makinesi üniteleri, türbin ve trafo odaları',
        anchor: 'co2-gazli',
      },
      {
        name: 'Micro Drop® Yüksek Basınçlı Su Sisi',
        spec: '80 – 200 bar paslanmaz hat / <100 µm mikron damlacık çapı',
        application: 'Makine holleri, kablo galerileri, jeneratör ve türbin kabinleri',
        anchor: 'su-sisi',
      },
      {
        name: 'INERGEN® (IG-541) Temiz Gaz',
        spec: '200 / 300 bar (%52 N2, %40 Ar, %8 CO2) — Sıfır kalıntı & ODP=0',
        application: 'İnsan bulunan veri merkezleri, sistem, pano ve kontrol odaları',
        anchor: 'inergen',
      },
      {
        name: 'Sprinkler / Baskın (Deluge) / Preaction',
        spec: 'Hidrolik hesaplı ıslak, kuru, ön aksiyonlu ve açık nozullu sulu hatlar',
        application: 'Üretim tesisleri, yüksek raflı lojistik depolar, açık trafo sahaları',
        anchor: 'sulu-sistemler',
      },
      {
        name: 'Yüksek & Düşük Genleşmeli Köpük / KKT',
        spec: 'Buhar kesici köpük konsantre oranlayıcılar & azot tahrikli kuru toz',
        application: 'Kimyasal tank sahaları, solvent depoları, hangarlar, dolum rampaları',
        anchor: 'kopuk-sistemleri',
      },
    ],
    s03Title: 'Mühendislik Metodolojisi & Proje Çıktıları',
    s03Intro:
      'Her taahhüt projemizde saha imalatına geçilmeden önce aşağıdaki teknik mühendislik dokümanları üretilir ve devreye alma sonunda eksiksiz teslim edilir:',
    stepPrefix: 'ADIM 0',
    deliverables: [
      {
        title: 'Yerinde Yangın Risk Analizi Raporu',
        detail:
          'Yanıcı madde sınıfı (A, B, C, Elektrik), parlama noktası, havalandırma debisi ve sızdırmazlık parametrelerinin saha ölçümü.',
      },
      {
        title: 'Bilgisayar Destekli Gaz / Su Hidrolik Hesabı',
        detail:
          'TOTAL WALTHER (Almanya) yazılım altyapısı ile iki fazlı CO2 akışı, hat basınç düşümü, boru et kalınlığı ve nozul orifis çapı doğrulaması.',
      },
      {
        title: 'Elektrik, Otomasyon & Mekanik Uygulama Projeleri',
        detail:
          '2D/3D borulama izometrileri, yönlendirme vanası istasyon detayları, çapraz zon (cross-zone) algılama ve proses durdurma (interlock) matrisi.',
      },
      {
        title: 'Devreye Alma, Test Tutanakları & As-Built Dosyası',
        detail:
          'Pnömatik/hidrostatik basınç testleri, VP-2 mekanik geciktirme doğrulaması, fonksiyon simülasyon tutanakları ve işletme bakım kılavuzları.',
      },
    ],
    s03LinkProcess: '10 adımlı saha uygulama sürecimizi inceleyin',
    s03LinkRisk: 'Sahada risk analizi talep edin',
    s04Title: 'Tasarım Normları & Standartlar',
    s04Intro:
      'Endüstriyel tesis sigortaları, bağımsız denetim kuruluşları ve yasal mevzuat denetimlerinde tam geçerlilik sağlayan mühendislik normlarını esas alıyoruz:',
    standards: [
      {
        code: 'TS EN 15004 & ISO 14520',
        desc: 'Gazlı yangın söndürme sistemleri tasarım, hesaplama, montaj ve periyodik test normları.',
      },
      {
        code: 'VdS 2093 / VdS 2380 (Almanya)',
        desc: 'Yüksek ve düşük basınçlı CO2 ile inert gazlı söndürme sistemleri Alman mühendislik kuralları.',
      },
      {
        code: 'NFPA 12 / NFPA 2001 / NFPA 750',
        desc: 'Karbondioksit, temiz gazlı ajanlar ve su sisi sistemleri uluslararası tasarım standartları.',
      },
      {
        code: 'TS EN 54 & Ulusal Yangın Yönetmeliği',
        desc: 'Otomatik yangın algılama-ihbar standartları, BYKHY ve İş Sağlığı Güvenliği mevzuatı.',
      },
    ],
    s05Title: 'Periyodik Bakım Protokolü & Eğitim',
    s05Intro:
      'Sabit söndürme sistemlerinin acil bir yangın anında tam sızdırmazlık ve doğru konsantrasyonla boşalabilmesi için 3/6 aylık ve yıllık kontratlı bakım kapsamında uyguladığımız başlıca teknik kontroller:',
    maintenanceProtocol: [
      'Yüksek basınçlı tüp bataryalarında ultrasonik seviye / hassas tartım kontrolü ve kaçak denetimi',
      'Düşük basınçlı KOTIKA® tanklarında soğutma grubu, basınç şalteri ve seviye transmiteri kalibrasyonu',
      'Pnömatik yönlendirme vanaları, pilot hatlar ve VP-2 geciktirme ünitelerinin gerçek zamanlı fonksiyon testi',
      'Adresli duman/ısı/alev dedektörleri, siren-flaşör ve acil durdurma (HVAC/makine interlock) senaryo testi',
      'Tesis bakım ve İSG personeline sahada uygulamalı ve senaryolu tatbikat eğitimi verilmesi',
    ],
    s05LinkMaint: 'Kontratlı periyodik bakım & test teklifi alın',
    s06Title: 'Korunan Endüstriyel Prosesler',
    sectors: [
      {
        name: 'Otomotiv & Boyahane Tesisleri',
        detail: 'Robotik boya kabinleri, kurutma fırınları, boya hazırlama ve solvent depoları',
      },
      {
        name: 'Esnek Ambalaj & Baskı Endüstrisi',
        detail: 'Rotogravür ve flekso baskı makineleri, merdane/açma üniteleri ve mürekkep depoları',
      },
      {
        name: 'Alüminyum & Metal Sanayi',
        detail: 'Sıcak/soğuk haddehaneler, yüksek basınçlı hidrolik yağ odaları ve filtre üniteleri',
      },
      {
        name: 'Kimya & Yanıcı Sıvı Depoları',
        detail: 'Endüstriyel tank sahaları, dolum tesisleri ve yüksek raflı tehlikeli madde depoları',
      },
      {
        name: 'Enerji, Türbin & Veri Merkezleri',
        detail: 'Gaz/buhar türbinleri, jeneratör grupları, şalt sahaları ve kritik sistem odaları',
      },
      {
        name: 'Beyaz Eşya & Entegre Üretim',
        detail: 'Seri üretim bantları, lojistik depolar, endüstriyel mutfaklar ve sosyal tesisler',
      },
    ],
    s06LinkRefs: '31 kurumsal tesis referansımız',
    s06LinkPhotos: 'Saha uygulama fotoğrafları',
    s07Title: 'Kurumsal Künye & Erişim',
    labelLegalName: 'Ticari Unvan',
    labelDistributorship: 'Distribütörlük',
    labelAddress: 'Merkez Adres',
    openInMaps: 'Haritada Aç',
    labelHotlines: 'Proje & Keşif Hatları',
    whatsappLine: 'WhatsApp Hattı',
    labelEmail: 'Kurumsal E-posta',
  },
  en: {
    metaTitle: 'About Us | Technical & Corporate Profile',
    metaDesc:
      'Deka Teknik Mekanik ve Elektronik Sistemleri Taahhüt Tic. ve San. Ltd. Şti. — Official Turkey Distributor of Tyco/Fire&Security TOTAL WALTHER (Germany): engineering scope, system parameters, and design codes.',
    pageTitle: 'About Us',
    pageSubtitle: 'Corporate Engineering Capability, Technical System Parameters & Design Codes.',
    navAria: 'On-page sections',
    navItems: [
      { href: '#kurumsal-yapi', label: '01 Corporate Structure' },
      { href: '#sistem-matrisi', label: '02 System Matrix' },
      { href: '#muhendislik-ciktilari', label: '03 Deliverables' },
      { href: '#standartlar', label: '04 Design Codes' },
      { href: '#bakim-protokolu', label: '05 Maintenance Protocol' },
      { href: '#kunye', label: '07 Corporate Directory' },
    ],
    s01Title: 'Corporate Engineering Structure',
    s01RoleWord: 'engineers and installs',
    s01Para1End:
      'custom-designed fixed fire suppression and detection systems for high-hazard industrial manufacturing facilities.',
    s01Para2:
      'All specialized suppression systems are co-engineered directly alongside TOTAL WALTHER fire and system engineers in Germany. With over 25 years of industrial field execution, we assume full turnkey accountability—from risk survey and two-phase hydraulic calculations to OEM equipment supply, site supervision, and contracted periodic maintenance.',
    s02Title: 'System Selection & Technical Parameter Matrix',
    s02Sub: 'Operating pressures, agents, and primary industrial hazard applications.',
    applicationLabel: 'Application:',
    inspectBtn: 'View',
    systemMatrix: [
      {
        name: 'KOTIKA® Low-Pressure Refrigerated CO2',
        spec: '18 – 21 bar / -20°C insulated refrigerated vessel (2 – 60+ metric tons)',
        application: 'Multi-zone paint shops, rolling mills, large packaging press halls',
        anchor: 'co2-gazli',
      },
      {
        name: 'High-Pressure Cylinder CO2 Banks',
        spec: '55 – 60 bar seamless steel cylinder battery (Main + 100% Reserve manifold)',
        application: 'Paint & solvent stores, printing press hoods, turbine & transformer rooms',
        anchor: 'co2-gazli',
      },
      {
        name: 'Micro Drop® High-Pressure Water Mist',
        spec: '80 – 200 bar stainless steel network / <100 µm micron droplet spectrum',
        application: 'Machinery halls, cable galleries, generator & gas turbine enclosures',
        anchor: 'su-sisi',
      },
      {
        name: 'INERGEN® (IG-541) Clean Agent Gas',
        spec: '200 / 300 bar (52% N2, 40% Ar, 8% CO2) — Zero residue & ODP=0',
        application: 'Occupied data centers, server rooms, switchgear & control rooms',
        anchor: 'inergen',
      },
      {
        name: 'Sprinkler / Deluge / Preaction Networks',
        spec: 'Hydraulically calculated wet, dry, preaction & open deluge water systems',
        application: 'Manufacturing plants, high-bay logistics warehouses, outdoor transformers',
        anchor: 'sulu-sistemler',
      },
      {
        name: 'High & Low-Expansion Foam / Dry Chemical',
        spec: 'Vapor-sealing foam proportioning skids & nitrogen-propelled dry powder',
        application: 'Chemical tank farms, solvent warehouses, aircraft hangars, loading racks',
        anchor: 'kopuk-sistemleri',
      },
    ],
    s03Title: 'Engineering Methodology & Deliverables',
    s03Intro:
      'Prior to field fabrication on every turnkey contract, our engineering department produces and verifies the following technical documentation package:',
    stepPrefix: 'STEP 0',
    deliverables: [
      {
        title: 'On-Site Fire Risk Assessment Report',
        detail:
          'Field measurement of fire class (A, B, C, Electrical), solvent flashpoints, ventilation rates, and room integrity parameters.',
      },
      {
        title: 'Computer-Aided Gas & Water Hydraulic Calculation',
        detail:
          'TOTAL WALTHER (Germany) software verification of two-phase CO2 flow, line pressure drop, pipe schedule, and nozzle orifice sizing.',
      },
      {
        title: 'Electrical, Automation & Mechanical Fabrication Drawings',
        detail:
          '2D/3D isometric piping layouts, selector valve station schematics, cross-zone detection logic, and process shutdown (interlock) matrices.',
      },
      {
        title: 'Commissioning Protocols & As-Built Dossier',
        detail:
          'Pneumatic/hydrostatic pressure certificates, VP-2 mechanical delay verification, live function simulation logs, and O&M manuals.',
      },
    ],
    s03LinkProcess: 'Explore our 10-step turnkey workflow',
    s03LinkRisk: 'Request an on-site fire risk survey',
    s04Title: 'Design Codes & International Standards',
    s04Intro:
      'We engineer every installation in strict accordance with international standards recognized by industrial property insurers, third-party auditors, and regulatory authorities:',
    standards: [
      {
        code: 'EN 15004 & ISO 14520',
        desc: 'Design, calculation, installation, and periodic testing standards for gaseous fire-extinguishing systems.',
      },
      {
        code: 'VdS 2093 / VdS 2380 (Germany)',
        desc: 'German VdS engineering guidelines for high/low-pressure CO2 and inert gas extinguishing systems.',
      },
      {
        code: 'NFPA 12 / NFPA 2001 / NFPA 750',
        desc: 'International design codes for Carbon Dioxide, Clean Agent Fire Extinguishing, and Water Mist systems.',
      },
      {
        code: 'EN 54 & National Fire Protection Regulations',
        desc: 'Automatic fire detection and alarm system standards, national fire codes, and occupational safety directives.',
      },
    ],
    s05Title: 'Periodic Maintenance Protocol & Drill Training',
    s05Intro:
      'To guarantee tight containment and exact design concentration during an emergency, our quarterly, semi-annual, and annual maintenance contracts cover:',
    maintenanceProtocol: [
      'Ultrasonic liquid-level measurement / precision load-cell weighing and leak inspection on high-pressure cylinder banks',
      'Calibration of refrigeration units, pressure switches, and level transmitters on low-pressure KOTIKA® bulk tanks',
      'Live actuation testing of pneumatic selector valves, pilot loops, and VP-2 mechanical time-delay units',
      'End-to-end scenario testing of addressable smoke/heat/flame detectors, sounders, and HVAC/machinery shutdown interlocks',
      'On-site practical emergency response and live drill training for plant maintenance and HSE personnel',
    ],
    s05LinkMaint: 'Request a contracted maintenance & testing proposal',
    s06Title: 'Protected Industrial Processes',
    sectors: [
      {
        name: 'Automotive & Paint Shop Facilities',
        detail: 'Robotic spray booths, curing ovens, paint mixing rooms, and solvent stores',
      },
      {
        name: 'Flexible Packaging & Printing Industry',
        detail: 'Rotogravure and flexo printing presses, unwind/roller stations, and ink stores',
      },
      {
        name: 'Aluminum & Metal Rolling Mills',
        detail: 'Hot/cold rolling mills, high-pressure hydraulic oil cellars, and fume filtration units',
      },
      {
        name: 'Chemical & Flammable Liquid Storage',
        detail: 'Bulk tank farms, drum filling stations, and high-bay hazardous material warehouses',
      },
      {
        name: 'Power Generation, Turbines & Data Centers',
        detail: 'Gas/steam turbines, generator enclosures, HV switchgear halls, and server rooms',
      },
      {
        name: 'Home Appliances & Integrated Manufacturing',
        detail: 'Automated assembly lines, logistics hubs, commercial kitchens, and plant facilities',
      },
    ],
    s06LinkRefs: 'View our 31 corporate industrial references',
    s06LinkPhotos: 'Browse field installation photos',
    s07Title: 'Corporate Directory & Direct Access',
    labelLegalName: 'Legal Entity Name',
    labelDistributorship: 'Authorized Distributorship',
    labelAddress: 'Headquarters Address',
    openInMaps: 'Open in Maps',
    labelHotlines: 'Project & Survey Hotlines',
    whatsappLine: 'WhatsApp Line',
    labelEmail: 'Corporate Email',
  },
  de: {
    metaTitle: 'Über uns | Technisches & Unternehmensprofil',
    metaDesc:
      'Deka Teknik Mekanik ve Elektronik Sistemleri Taahhüt Tic. ve San. Ltd. Şti. — Offizieller Türkei-Distributor von Tyco/Fire&Security TOTAL WALTHER (Deutschland): Engineering-Kompetenz, Systemparameter und Normen.',
    pageTitle: 'Über uns',
    pageSubtitle: 'Unsere Engineering-Kompetenz, Technische Systemparameter und Auslegungsnormen.',
    navAria: 'Seitenabschnitte',
    navItems: [
      { href: '#kurumsal-yapi', label: '01 Unternehmensstruktur' },
      { href: '#sistem-matrisi', label: '02 Systemmatrix' },
      { href: '#muhendislik-ciktilari', label: '03 Projektdokumentation' },
      { href: '#standartlar', label: '04 Normen & Richtlinien' },
      { href: '#bakim-protokolu', label: '05 Wartungsprotokoll' },
      { href: '#kunye', label: '07 Unternehmensdaten' },
    ],
    s01Title: 'Ingenieurtechnische Unternehmensstruktur',
    s01RoleWord: 'projektiert und errichtet als',
    s01Para1End:
      'maßgeschneiderte stationäre Brandbekämpfungs- und Brandmeldeanlagen für Industriebetriebe mit hohem Gefährdungspotenzial.',
    s01Para2:
      'Sämtliche Speziallöschanlagen werden in direkter Zusammenarbeit mit den Brandschutz- und Systemingenieuren von TOTAL WALTHER in Deutschland ausgelegt. Mit über 25 Jahren Praxiserfahrung übernehmen wir die volle technische Verantwortung – von der Risikoanalyse und Hydraulikberechnung über die Lieferung von Originalkomponenten bis zur Bauüberwachung und vertraglichen Wartung.',
    s02Title: 'Systemauswahl & Technische Parametermatrix',
    s02Sub: 'Betriebsdrücke, Löschmittel und typische industrielle Schutzbereiche.',
    applicationLabel: 'Einsatzbereich:',
    inspectBtn: 'Details',
    systemMatrix: [
      {
        name: 'KOTIKA® Niederdruck-CO2-Tanklöschanlagen',
        spec: '18 – 21 bar / -20 °C gekühlter Isolierbehälter (2 – 60+ Tonnen Kapazität)',
        application: 'Mehrbereichs-Lackierereien, Walzwerke, großvolumige Druckereien',
        anchor: 'co2-gazli',
      },
      {
        name: 'Hochdruck-CO2-Flaschenbatterieanlagen',
        spec: '55 – 60 bar nahtlose Stahlflaschenbatterie (Haupt- + Reservebatterie)',
        application: 'Farb- & Lösemittellager, Druckmaschinenmodule, Turbinen- & Traforäume',
        anchor: 'co2-gazli',
      },
      {
        name: 'Micro Drop® Hochdruck-Wassernebel',
        spec: '80 – 200 bar Edelstahlrohrnetz / <100 µm Mikrotropfenspektrum',
        application: 'Maschinenhallen, Kabelkanäle, Generator- und Gasturbinenkapseln',
        anchor: 'su-sisi',
      },
      {
        name: 'INERGEN® (IG-541) Inertgas-Löschanlagen',
        spec: '200 / 300 bar (52 % N2, 40 % Ar, 8 % CO2) — Rückstandsfrei & ODP=0',
        application: 'Besetzte Rechenzentren, Server-, Schalt- und Leitwartenräume',
        anchor: 'inergen',
      },
      {
        name: 'Sprinkler / Sprühwasser (Deluge) / Preaction',
        spec: 'Hydraulisch berechnete Nass-, Trocken-, Preaction- & Sprühwasseranlagen',
        application: 'Produktionswerke, Hochregallager, Freiluft-Transformatoren',
        anchor: 'sulu-sistemler',
      },
      {
        name: 'Leicht- & Schwerschaum / Pulverlöschanlagen',
        spec: 'Dampfsperrende Schaumzumischsysteme & stickstoffgetriebene Pulveranlagen',
        application: 'Chemietanklager, Lösemittellager, Hangars, Abfüll- und Verladerampen',
        anchor: 'kopuk-sistemleri',
      },
    ],
    s03Title: 'Engineering-Methodik & Projektdokumentation',
    s03Intro:
      'Vor Fertigungs- und Montagebeginn erstellt und prüft unsere Engineering-Abteilung bei jedem Projekt folgende technische Unterlagen:',
    stepPrefix: 'SCHRITT 0',
    deliverables: [
      {
        title: 'Vor-Ort-Brandrisikoanalyse & Schutzkonzept',
        detail:
          'Erfassung von Brandklassen (A, B, C, Elektrik), Flammpunkten, Luftwechselraten und Raumdichtheitsparametern.',
      },
      {
        title: 'EDV-gestützte Gas- & Wasser-Hydraulikberechnung',
        detail:
          'Nachweis von Zweiphasen-CO2-Strömung, Druckverlusten, Rohrwandstärken und Düsenbohrungen mit TOTAL WALTHER-Berechnungssoftware.',
      },
      {
        title: 'Elektro-, Steuerungs- & Mechanik-Ausführungspläne',
        detail:
          '2D/3D-Rohrleitungsisometrien, Bereichsventilstationen, Zweimelder-Abhängigkeiten und Prozessabschaltmatrizen (Interlock).',
      },
      {
        title: 'Inbetriebnahmeprotokolle & Bestandsdokumentation (As-Built)',
        detail:
          'Druck-/Dichtheitsprüfzeugnisse, VP-2-Verzögerungsnachweise, Funktionsprüfprotokolle sowie Betriebs- und Wartungshandbücher.',
      },
    ],
    s03LinkProcess: 'Unseren 10-stufigen Projektablauf ansehen',
    s03LinkRisk: 'Vor-Ort-Brandrisikoanalyse anfragen',
    s04Title: 'Auslegungsnormen & Technische Regelwerke',
    s04Intro:
      'Unsere Anlagen erfüllen die maßgeblichen internationalen Regelwerke für Industrieversicherer, Sachverständige und Aufsichtsbehörden:',
    standards: [
      {
        code: 'DIN EN 15004 & ISO 14520',
        desc: 'Planungs-, Berechnungs-, Montage- und Prüfnormen für ortsfeste Gaslöschanlagen.',
      },
      {
        code: 'VdS 2093 / VdS 2380 (Deutschland)',
        desc: 'Deutsche VdS-Richtlinien für CO2-Hochdruck-/Niederdruck- sowie Inertgas-Löschanlagen.',
      },
      {
        code: 'NFPA 12 / NFPA 2001 / NFPA 750',
        desc: 'Internationale Auslegungsstandards für Kohlendioxid-, Clean-Agent- und Wassernebel-Löschanlagen.',
      },
      {
        code: 'DIN EN 54 & Nationale Brandschutzvorschriften',
        desc: 'Normenreihe für automatische Brandmeldeanlagen sowie gesetzliche Arbeitsschutz- und Bauvorschriften.',
      },
    ],
    s05Title: 'Periodisches Wartungsprotokoll & Schulung',
    s05Intro:
      'Um im Ernstfall volle Funktionssicherheit und exakte Löschmittelkonzentrationen sicherzustellen, umfassen unsere viertel-, halb- und ganzjährigen Wartungsverträge insbesondere:',
    maintenanceProtocol: [
      'Ultraschall-Füllstandsmessung bzw. Präzisionsverwiegung und Dichtheitskontrolle an Hochdruck-Flaschenbatterien',
      'Kalibrierung von Kälteaggregaten, Druckwächtern und Füllstandstransmittern an gekühlten KOTIKA®-Niederdrucktanks',
      'Reale Funktionsprüfung pneumatischer Bereichsventile, Steuerleitungen und mechanischer Verzögerungseinheiten (VP-2)',
      'Szenariotests adressierbarer Rauch-/Wärme-/Flammenmelder, Signalgeber sowie RLT- und Maschinenabschaltungen',
      'Praxisorientierte Unterweisung und reale Löschübungen für Instandhaltungs- und Arbeitsschutzpersonal vor Ort',
    ],
    s05LinkMaint: 'Wartungs- & Prüfangebot anfordern',
    s06Title: 'Geschützte Industrieprozesse',
    sectors: [
      {
        name: 'Automobilindustrie & Lackierereien',
        detail: 'Roboter-Lackierkabinen, Trockner, Farbmischräume und Lösemittellager',
      },
      {
        name: 'Flexible Verpackungs- & Druckindustrie',
        detail: 'Tiefdruck- und Flexodruckmaschinen, Walzen-/Abwickelstationen und Farblager',
      },
      {
        name: 'Aluminium- & Metallindustrie',
        detail: 'Warm-/Kaltwalzwerke, Hochdruck-Hydraulikölkeller und Filteranlagen',
      },
      {
        name: 'Chemie- & Gefahrstofflager',
        detail: 'Tanklager, Abfüllstationen und Hochregallager für brennbare Flüssigkeiten',
      },
      {
        name: 'Energie, Turbinen & Rechenzentren',
        detail: 'Gas-/Dampfturbinen, Generatorräume, Schaltanlagen und kritische IT-Räume',
      },
      {
        name: 'Hausgeräte- & Serienfertigung',
        detail: 'Fertigungsstraßen, Logistikzentren, Werkskantinen und Sozialgebäude',
      },
    ],
    s06LinkRefs: 'Unsere 31 Industriekunden-Referenzen',
    s06LinkPhotos: 'Fotos ausgeführter Anlagen',
    s07Title: 'Unternehmensdaten & Direktkontakt',
    labelLegalName: 'Firmenwortlaut',
    labelDistributorship: 'Vertriebspartnerschaft',
    labelAddress: 'Hauptsitz',
    openInMaps: 'In Google Maps öffnen',
    labelHotlines: 'Projekt- & Beratungshotlines',
    whatsappLine: 'WhatsApp-Direktkontakt',
    labelEmail: 'Unternehmens-E-Mail',
  },
}

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const c = CONTENT[normalizeLocale(locale)]
  return buildPageMetadata({
    locale,
    route: 'about',
    title: c.metaTitle,
    description: c.metaDesc,
  })
}

export default async function AboutPage({ params: { locale: rawLocale } }: Props) {
  unstable_setRequestLocale(rawLocale)
  const locale = normalizeLocale(rawLocale)
  const c = CONTENT[locale]
  const companyInfo = getCompanyInfo(locale)

  const breadcrumbSchema = buildBreadcrumbSchema(locale, [
    { name: c.pageTitle, path: ROUTE_PATHS.about[locale] },
  ])

  return (
    <div className="bg-white pt-[75px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="py-14 md:py-[4.5rem] md:pb-24 bg-white">
        <div className="container-custom">
          {/* Sayfa Başlığı */}
          <div className="flex flex-col items-center text-center mb-10 md:mb-14 px-4">
            <h1 className="text-[1.9rem] md:text-[2.5rem] font-extrabold font-display uppercase tracking-[-0.03em] text-brand-600 leading-[1.15]">
              {c.pageTitle}
            </h1>
            <div
              className="w-[60px] h-[4px] bg-industrial-950 rounded-[2px] mt-[1.1rem]"
              aria-hidden="true"
            />
            <p className="text-[#666666] max-w-[680px] mx-auto mt-4 text-base md:text-[1.05rem] leading-relaxed">
              {c.pageSubtitle}
            </p>

            {/* Hızlı Bölüm Geçiş Çubuğu — Mobilde Yatay Kaydırılabilir */}
            <nav
              aria-label={c.navAria}
              className="mt-7 w-full max-w-full overflow-x-auto scrollbar-hide flex sm:flex-wrap justify-start sm:justify-center gap-2 px-1 py-1"
            >
              {c.navItems.map((nav) => (
                <a
                  key={nav.href}
                  href={nav.href}
                  className="flex-shrink-0 inline-flex items-center text-xs font-semibold text-industrial-800 bg-industrial-50 hover:bg-brand-600 hover:text-white border border-gray-200 hover:border-brand-600 px-3.5 py-2 rounded-full transition-colors whitespace-nowrap"
                >
                  {nav.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Numaralı Teknik & Kurumsal Bölümler */}
          <div className="max-w-[1080px] mx-auto border-t border-[#ececec]">
            {/* 01 — Kurumsal Yapı */}
            <section
              id="kurumsal-yapi"
              className="scroll-mt-24 border-b border-[#ececec] py-10 md:py-12 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 lg:gap-12"
            >
              <div className="self-start lg:sticky lg:top-24">
                <span className="block text-brand-600 text-[0.85rem] font-bold tracking-[1px] mb-2.5">
                  01
                </span>
                <h2 className="text-industrial-950 text-[1.35rem] md:text-[1.6rem] font-bold font-display leading-[1.25] tracking-[-0.01em]">
                  {c.s01Title}
                </h2>
              </div>

              <div className="max-w-[46rem] space-y-5">
                <p className="text-[#4a4a4a] text-base md:text-[1.05rem] leading-[1.8]">
                  {locale === 'tr' ? (
                    <>
                      <strong className="text-industrial-950 font-semibold">
                        {companyInfo.fullName}
                      </strong>
                      ;{' '}
                      <strong className="text-industrial-950 font-semibold">
                        {companyInfo.distributor}
                      </strong>{' '}
                      {c.s01RoleWord} {c.s01Para1End}
                    </>
                  ) : locale === 'de' ? (
                    <>
                      <strong className="text-industrial-950 font-semibold">
                        {companyInfo.fullName}
                      </strong>{' '}
                      {c.s01RoleWord}{' '}
                      <strong className="text-industrial-950 font-semibold">
                        {companyInfo.distributor}
                      </strong>{' '}
                      {c.s01Para1End}
                    </>
                  ) : (
                    <>
                      <strong className="text-industrial-950 font-semibold">
                        {companyInfo.fullName}
                      </strong>
                      , as the{' '}
                      <strong className="text-industrial-950 font-semibold">
                        {companyInfo.distributor}
                      </strong>
                      , {c.s01RoleWord} {c.s01Para1End}
                    </>
                  )}
                </p>
                <p className="text-[#4a4a4a] text-base md:text-[1.05rem] leading-[1.8]">
                  {c.s01Para2}
                </p>
                <blockquote className="pt-2 pl-4 border-l-[3px] border-brand-600">
                  <p className="font-display text-base md:text-lg font-bold text-industrial-950">
                    &ldquo;{companyInfo.motto}&rdquo;
                  </p>
                </blockquote>
              </div>
            </section>

            {/* 02 — Teknik Sistem Seçim Matrisi */}
            <section
              id="sistem-matrisi"
              className="scroll-mt-24 border-b border-[#ececec] py-10 md:py-12 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 lg:gap-12"
            >
              <div className="self-start lg:sticky lg:top-24">
                <span className="block text-brand-600 text-[0.85rem] font-bold tracking-[1px] mb-2.5">
                  02
                </span>
                <h2 className="text-industrial-950 text-[1.35rem] md:text-[1.6rem] font-bold font-display leading-[1.25] tracking-[-0.01em]">
                  {c.s02Title}
                </h2>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                  {c.s02Sub}
                </p>
              </div>

              <div className="max-w-[46rem]">
                <div className="border border-[#ececec] rounded-xl overflow-hidden divide-y divide-[#ececec]">
                  {c.systemMatrix.map((row) => (
                    <div
                      key={row.name}
                      className="p-4 sm:p-5 hover:bg-industrial-50/60 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="text-sm md:text-[0.98rem] font-bold text-industrial-950">
                          {row.name}
                        </div>
                        <div className="text-xs sm:text-sm font-medium text-brand-700">
                          {row.spec}
                        </div>
                        <div className="text-xs sm:text-sm text-[#555555]">
                          <span className="font-semibold text-gray-600">{c.applicationLabel}</span>{' '}
                          {row.application}
                        </div>
                      </div>

                      <Link
                        href={{ pathname: '/sistemler', hash: row.anchor }}
                        className="self-start sm:self-center inline-flex items-center gap-1 text-xs font-semibold text-industrial-900 hover:text-brand-600 border border-[#e5e5e5] hover:border-brand-600 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors"
                      >
                        <span>{c.inspectBtn}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 03 — Mühendislik Hesaplama & Proje Teslimat Çıktıları */}
            <section
              id="muhendislik-ciktilari"
              className="scroll-mt-24 border-b border-[#ececec] py-10 md:py-12 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 lg:gap-12"
            >
              <div className="self-start lg:sticky lg:top-24">
                <span className="block text-brand-600 text-[0.85rem] font-bold tracking-[1px] mb-2.5">
                  03
                </span>
                <h2 className="text-industrial-950 text-[1.35rem] md:text-[1.6rem] font-bold font-display leading-[1.25] tracking-[-0.01em]">
                  {c.s03Title}
                </h2>
              </div>

              <div className="max-w-[46rem] space-y-6">
                <p className="text-[#4a4a4a] text-base md:text-[1.05rem] leading-[1.8]">
                  {c.s03Intro}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {c.deliverables.map((item, idx) => (
                    <div
                      key={item.title}
                      className="p-5 rounded-xl border border-[#ececec] bg-industrial-50/40"
                    >
                      <span className="text-[11px] font-bold font-mono text-brand-600">
                        {c.stepPrefix}
                        {idx + 1}
                      </span>
                      <h3 className="text-sm md:text-[0.95rem] font-bold text-industrial-950 mt-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mt-1.5">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Link
                    href="/hizmetler"
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    <span>{c.s03LinkProcess}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <span className="text-gray-300" aria-hidden="true">|</span>
                  <Link
                    href={{ pathname: '/iletisim', query: { type: 'risk' }, hash: 'teklif-formu' }}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-industrial-900 hover:text-brand-600"
                  >
                    <span>{c.s03LinkRisk}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </section>

            {/* 04 — Tasarım Normları & Standart Uyumluluğu */}
            <section
              id="standartlar"
              className="scroll-mt-24 border-b border-[#ececec] py-10 md:py-12 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 lg:gap-12"
            >
              <div className="self-start lg:sticky lg:top-24">
                <span className="block text-brand-600 text-[0.85rem] font-bold tracking-[1px] mb-2.5">
                  04
                </span>
                <h2 className="text-industrial-950 text-[1.35rem] md:text-[1.6rem] font-bold font-display leading-[1.25] tracking-[-0.01em]">
                  {c.s04Title}
                </h2>
              </div>

              <div className="max-w-[46rem] space-y-5">
                <p className="text-[#4a4a4a] text-base md:text-[1.05rem] leading-[1.8]">
                  {c.s04Intro}
                </p>

                <div className="divide-y divide-[#ececec] border-y border-[#ececec]">
                  {c.standards.map((item) => (
                    <div
                      key={item.code}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-[225px_1fr] gap-1 sm:gap-6"
                    >
                      <span className="text-sm font-bold text-industrial-950">{item.code}</span>
                      <span className="text-sm text-[#4a4a4a] leading-relaxed">{item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 05 — Periyodik Bakım Protokolü & Tatbikatlı Eğitim */}
            <section
              id="bakim-protokolu"
              className="scroll-mt-24 border-b border-[#ececec] py-10 md:py-12 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 lg:gap-12"
            >
              <div className="self-start lg:sticky lg:top-24">
                <span className="block text-brand-600 text-[0.85rem] font-bold tracking-[1px] mb-2.5">
                  05
                </span>
                <h2 className="text-industrial-950 text-[1.35rem] md:text-[1.6rem] font-bold font-display leading-[1.25] tracking-[-0.01em]">
                  {c.s05Title}
                </h2>
              </div>

              <div className="max-w-[46rem] space-y-5">
                <p className="text-[#4a4a4a] text-base md:text-[1.05rem] leading-[1.8]">
                  {c.s05Intro}
                </p>

                <ul className="space-y-2.5">
                  {c.maintenanceProtocol.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm md:text-[0.96rem] text-[#333333] leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-brand-600 flex-shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href={{ pathname: '/iletisim', query: { type: 'bakim' }, hash: 'teklif-formu' }}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    <span>{c.s05LinkMaint}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </section>

            {/* 06 — Korunan Endüstriyel Prosesler */}
            <section className="border-b border-[#ececec] py-10 md:py-12 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 lg:gap-12">
              <div className="self-start lg:sticky lg:top-24">
                <span className="block text-brand-600 text-[0.85rem] font-bold tracking-[1px] mb-2.5">
                  06
                </span>
                <h2 className="text-industrial-950 text-[1.35rem] md:text-[1.6rem] font-bold font-display leading-[1.25] tracking-[-0.01em]">
                  {c.s06Title}
                </h2>
              </div>

              <div className="max-w-[46rem]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                  {c.sectors.map((sector) => (
                    <div key={sector.name} className="border-l-2 border-gray-200 pl-4">
                      <h3 className="text-sm md:text-[0.95rem] font-bold text-industrial-950">
                        {sector.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mt-1">
                        {sector.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-7">
                  <Link
                    href="/referanslar"
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    <span>{c.s06LinkRefs}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <span className="text-gray-300" aria-hidden="true">|</span>
                  <Link
                    href="/projeler"
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-industrial-900 hover:text-brand-600"
                  >
                    <span>{c.s06LinkPhotos}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </section>

            {/* 07 — Kurumsal Künye & Doğrudan Erişim */}
            <section
              id="kunye"
              className="scroll-mt-24 border-b border-[#ececec] py-10 md:py-12 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 lg:gap-12"
            >
              <div className="self-start lg:sticky lg:top-24">
                <span className="block text-brand-600 text-[0.85rem] font-bold tracking-[1px] mb-2.5">
                  07
                </span>
                <h2 className="text-industrial-950 text-[1.35rem] md:text-[1.6rem] font-bold font-display leading-[1.25] tracking-[-0.01em]">
                  {c.s07Title}
                </h2>
              </div>

              <dl className="max-w-[46rem] divide-y divide-[#ececec] text-base">
                <div className="py-3.5 first:pt-0 grid grid-cols-1 sm:grid-cols-[185px_1fr] gap-1 sm:gap-6">
                  <dt className="text-sm font-semibold text-gray-500">{c.labelLegalName}</dt>
                  <dd className="text-[#222222] font-medium leading-relaxed">
                    {companyInfo.fullName}
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[185px_1fr] gap-1 sm:gap-6">
                  <dt className="text-sm font-semibold text-gray-500">{c.labelDistributorship}</dt>
                  <dd className="text-[#222222] font-medium leading-relaxed">
                    {companyInfo.distributor}
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[185px_1fr] gap-1 sm:gap-6 items-center">
                  <dt className="text-sm font-semibold text-gray-500">{c.labelAddress}</dt>
                  <dd className="text-[#4a4a4a] leading-relaxed flex flex-wrap items-center justify-between gap-2">
                    <span>{companyInfo.address}</span>
                    <a
                      href={MAPS_SEARCH_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
                    >
                      <span>{c.openInMaps}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[185px_1fr] gap-1 sm:gap-6">
                  <dt className="text-sm font-semibold text-gray-500">{c.labelHotlines}</dt>
                  <dd className="text-[#4a4a4a] leading-relaxed flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href={companyInfo.gsm1Href}
                      className="font-semibold text-industrial-950 hover:text-brand-600 transition-colors"
                    >
                      {companyInfo.gsm1}
                    </a>
                    <a
                      href={companyInfo.gsm2Href}
                      className="font-semibold text-industrial-950 hover:text-brand-600 transition-colors"
                    >
                      {companyInfo.gsm2}
                    </a>
                    <a
                      href="https://wa.me/905336582401"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
                    >
                      <span>{c.whatsappLine}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </dd>
                </div>
                <div className="py-3.5 last:pb-0 grid grid-cols-1 sm:grid-cols-[185px_1fr] gap-1 sm:gap-6">
                  <dt className="text-sm font-semibold text-gray-500">{c.labelEmail}</dt>
                  <dd className="text-[#4a4a4a] leading-relaxed">
                    <a
                      href={companyInfo.emailHref}
                      className="font-semibold text-industrial-950 hover:text-brand-600 transition-colors"
                    >
                      {companyInfo.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
