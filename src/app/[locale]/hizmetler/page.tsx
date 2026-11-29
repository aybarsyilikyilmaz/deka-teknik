import type { Metadata } from 'next'
import Image from 'next/image'
import { preload } from 'react-dom'
import { unstable_setRequestLocale } from 'next-intl/server'
import ServicesSection from '@/components/sections/ServicesSection'
import CTASection from '@/components/sections/CTASection'
import { Link } from '@/i18n/routing'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  Wrench,
  Activity,
  Phone,
  type LucideIcon,
} from 'lucide-react'
import { AppLocale, getCompanyInfo, normalizeLocale } from '@/data/dekaData'
import { buildBreadcrumbSchema, buildPageMetadata, ROUTE_PATHS } from '@/lib/seo'

interface ServicePillar {
  number: string
  imageBadge: string
  title: string
  description: string
  image: string
  imageAlt: string
  icon: LucideIcon
  deliverables: string[]
  standards: string[]
}

interface ServicesPageContent {
  metaTitle: string
  metaDesc: string
  heroImgAlt: string
  heroTitlePrefix: string
  heroTitleHighlight: string
  heroTitleSuffix: string
  heroSubtitle: string
  heroCta: string
  introTitlePrefix: string
  introTitleHighlight: string
  introTitleSuffix: string
  introSubtitle: string
  pillars: ServicePillar[]
}

const CONTENT: Record<AppLocale, ServicesPageContent> = {
  tr: {
    metaTitle: 'Hizmetlerimiz | Mühendislik, Montaj & Periyodik Bakım',
    metaDesc:
      'Sahada yangın risk analizi, gaz/su hidrolik hesap, elektrik/mekanik projelendirme, montaj, süpervizyon, işletmeye alma, kontratlı periyodik bakım ve tatbikatlı eğitim.',
    heroImgAlt: 'Endüstriyel tesiste aktif su sisi ve yangın söndürme sistemi tatbikatı',
    heroTitlePrefix: 'Tesisinizin Güvenliği için',
    heroTitleHighlight: 'Uçtan Uca',
    heroTitleSuffix: 'Yangın Söndürme Hizmetleri',
    heroSubtitle:
      '25 yılı aşkın saha deneyimimiz ve TOTAL WALTHER (Almanya) Türkiye distribütörlüğümüzle; risk analizinden hidrolik hesaba, montajdan kontratlı periyodik bakıma kadar tüm süreçleri tek merkezden yönetiyoruz.',
    heroCta: 'Ücretsiz Keşif & Teklif Al',
    introTitlePrefix: 'Üretiminizi Kesintiye Uğratmayan',
    introTitleHighlight: 'Bütüncül Mühendislik',
    introTitleSuffix: 'Hizmetleri',
    introSubtitle:
      'Otomotiv boyahanelerinden esnek ambalaj ve rotogravür baskı tesislerine, alüminyum haddehanelerden kimya depolarına kadar yüksek riskli endüstriyel alanlarda uçtan uca teknik sorumluluk üstleniyoruz.',
    pillars: [
      {
        number: '01',
        imageBadge: 'Saha Keşfi & Hidrolik Hesap',
        title: 'Sahada Yangın Risk Analizi, Hidrolik Hesap ve Projelendirme',
        description:
          'Her endüstriyel tesisin yanıcı yükü, üretim hızı ve mimari hacmi birbirinden farklıdır. Mühendislik ekibimiz sahada yerinde risk analizi gerçekleştirerek boya kabinleri, baskı hatları, haddehaneler, solvent depoları ve elektrik odaları için en doğru söndürme ajanını belirler; TOTAL WALTHER (Almanya) normlarında bilgisayar destekli gaz/su hidrolik hesaplarını ve uygulama projelerini hazırlar.',
        image: '/images/services/service-risk-engineering.jpg?v=3',
        imageAlt:
          'Endüstriyel elektrik ve otomasyon odasında üstten kırmızı yangın söndürme borulaması, vana istasyonları ve hidrolik şema ekranları',
        icon: ClipboardCheck,
        deliverables: [
          'Yanıcı yük, parlama noktası ve proses tehlike sınıfı tespiti',
          'Bilgisayar destekli CO2, INERGEN® ve su/köpük hidrolik akış-basınç analizi',
          'Uygulamaya esas 2D/3D mekanik borulama ve izometrik vana istasyonu projeleri',
          'Adresli algılama, acil durdurma (interlock) ve elektrik otomasyon senaryoları',
        ],
        standards: ['TS EN 15004', 'NFPA 12 / 2001', 'VdS Normları', 'Yangın Yönetmeliği'],
      },
      {
        number: '02',
        imageBadge: 'Elektrik & Mekanik Montaj',
        title: 'Orijinal Ekipman Temini ve Anahtar Teslim Mekanik / Elektrik Montaj',
        description:
          'Tyco/Fire&Security – TOTAL WALTHER Türkiye distribütörü olarak düşük basınçlı KOTIKA® CO2 tanklarından yüksek basınçlı tüp bataryalarına, Micro Drop® su sisi ünitelerinden özel boşaltma nozullarına kadar tüm sistem bileşenlerini orijinal sertifikalarıyla temin ediyoruz. Uzman saha ekiplerimiz, fabrikanızın üretim takvimini ve vardiya düzenini aksatmadan güvenli montaj gerçekleştirir.',
        image: '/images/services/service-installation.jpg',
        imageAlt:
          'Endüstriyel tesis tavanında kırmızı yangın söndürme borulaması ve elektrik kablo tavası montajı',
        icon: Wrench,
        deliverables: [
          'Tyco / TOTAL WALTHER onaylı vana grupları, nozullar, tank ve tüp bataryası tedariki',
          'Yüksek basınca dayanıklı dikişsiz çelik borulama, kolektör ve askılama imalatı',
          'Ex-proof / endüstriyel saha dedektörleri, siren-flaşör ve söndürme paneli montajı',
          'Üretim duruşlarını minimize eden planlı ve İSG mevzuatına tam uyumlu çalışma',
        ],
        standards: ['Orijinal Yedek Parça', 'Yüksek Basınçlı Borulama', 'Ex-Proof Algılama', 'Anahtar Teslim Taahhüt'],
      },
      {
        number: '03',
        imageBadge: 'Çok Zonlu Vana & Otomasyon Testi',
        title: 'Montaj Süpervizyonu, Fonksiyon Testleri ve İşletmeye Alma',
        description:
          'Kurulumu tamamlanan her sistem, devreye alınmadan önce sıkı mühendislik ve sızdırmazlık testlerinden geçirilir. Çoklu koruma zonlarındaki yönlendirme vanaları, pnömatik kontrol hatları, mekanik geciktirme üniteleri (VP-2) ve havalandırma/makine durdurma otomasyonu adım adım doğrulanarak sistem eksiksiz şekilde işletmeye alınır.',
        image: '/images/services/service-commissioning.jpg',
        imageAlt:
          'Numaralandırılmış çok zonlu kırmızı yönlendirme vanaları ve pnömatik kontrol kolektörü',
        icon: Activity,
        deliverables: [
          'Saha imalatlarının proje, hidrolik hesap ve şartnamelere birebir uygunluk denetimi',
          'Boru hatları pnömatik/hidrostatik basınç ve sızdırmazlık testlerinin raporlanması',
          'Algılama-söndürme çapraz zon (cross-zone) ve acil duruş otomasyon simülasyonları',
          'As-built (yapıldı) projelerinin, sertifika dosyalarının ve işletme kılavuzlarının teslimi',
        ],
        standards: ['Süpervizyon Denetimi', 'Sızdırmazlık & Basınç Testi', 'VP-2 Geciktirme Doğrulaması', 'As-Built Dokümantasyon'],
      },
      {
        number: '04',
        imageBadge: 'Periyodik Bakım & Tatbikat Eğitimi',
        title: 'Kontratlı Periyodik Bakım, Tatbikatlı Eğitim ve 7/24 Satış Sonrası Servis',
        description:
          'Yangın söndürme sistemlerinin kritik bir anda saniyeler içinde görev yapabilmesi, düzenli ve yetkin bakıma bağlıdır. Kontratlı periyodik bakım anlaşmalarımızla tüp tartım/seviye kontrollerini, dedektör-panel fonksiyon testlerini ve vana bakımlarını yürütüyor; tesis personelinize gerçekçi senaryolarla uygulamalı tatbikat eğitimleri veriyoruz.',
        image: '/images/services/service-maintenance.jpg',
        imageAlt:
          'Yangın algılama ve söndürme kontrol panelinde ölçüm cihazıyla periyodik bakım yapan uzman teknisyen',
        icon: ShieldCheck,
        deliverables: [
          'Yıllık ve 3/6 aylık kontratlı periyodik bakım, kalibrasyon ve resmi test raporlaması',
          'İşletme ve İSG ekiplerine yönelik teorik sistem eğitimi ve sahada tatbikatlı eğitim',
          'Boşalan sistemler için hızlı CO2 / INERGEN® gaz dolumu ve orijinal yedek parça desteği',
          'Arıza ve acil durumlarda deneyimli mühendis kadromuzla hızlı saha servisi',
        ],
        standards: ['Kontratlı Periyodik Bakım', 'Tatbikatlı Personel Eğitimi', 'Hızlı Gaz Dolumu', '7/24 Teknik Destek'],
      },
    ],
  },
  en: {
    metaTitle: 'Services | Fire Engineering, Installation & Maintenance',
    metaDesc:
      'On-site fire risk analysis, gas/water hydraulic calculation, electrical/mechanical CAD engineering, turnkey installation, supervision, commissioning, periodic maintenance, and live drill training.',
    heroImgAlt: 'Active industrial fire suppression and water mist test inside a facility',
    heroTitlePrefix: 'End-to-End',
    heroTitleHighlight: 'Fire Engineering',
    heroTitleSuffix: 'Services for Your Facility',
    heroSubtitle:
      'With over 25 years of industrial field experience and our official TOTAL WALTHER (Germany) Turkey distributorship, we manage risk analysis, hydraulic calculation, turnkey installation, and periodic maintenance from a single hub.',
    heroCta: 'Request Free Survey & Quote',
    introTitlePrefix: 'Integrated Engineering Services Built for',
    introTitleHighlight: 'Zero Unplanned Downtime',
    introTitleSuffix: '',
    introSubtitle:
      'From automotive paint shops and rotogravure packaging presses to aluminum rolling mills and chemical tank farms, we assume full technical responsibility across high-hazard industrial operations.',
    pillars: [
      {
        number: '01',
        imageBadge: 'Site Survey & Hydraulic Modeling',
        title: 'On-Site Fire Risk Analysis, Hydraulic Calculation & CAD Design',
        description:
          'Every industrial plant presents unique fire loads, web speeds, and enclosure geometries. Our engineers inspect hazards on-site across paint booths, printing lines, rolling mills, solvent stores, and switchgear rooms—selecting the optimal agent and producing TOTAL WALTHER computer-aided hydraulic models and fabrication drawings.',
        image: '/images/services/service-risk-engineering.jpg?v=3',
        imageAlt:
          'Industrial electrical and automation room with overhead red fire suppression piping and hydraulic schematics',
        icon: ClipboardCheck,
        deliverables: [
          'Fire load, flashpoint, ventilation, and hazard classification survey',
          'Computer-aided two-phase CO2, INERGEN®, water mist & foam flow calculations',
          '2D/3D isometric piping layouts and multi-zone selector valve station drawings',
          'Addressable detection, cross-zone logic & emergency process interlock matrices',
        ],
        standards: ['EN 15004', 'NFPA 12 / 2001', 'VdS Guidelines', 'National Fire Code'],
      },
      {
        number: '02',
        imageBadge: 'Electrical & Mechanical Installation',
        title: 'Certified OEM Equipment Supply & Turnkey Field Installation',
        description:
          'As the official Turkey distributor of Tyco/Fire&Security – TOTAL WALTHER, we supply refrigerated KOTIKA® CO2 tanks, high-pressure cylinder batteries, Micro Drop® water mist skids, and calibrated discharge nozzles with full factory certificates—installed safely around your production schedule.',
        image: '/images/services/service-installation.jpg',
        imageAlt:
          'Overhead red fire suppression piping and electrical cable tray installation in an industrial plant',
        icon: Wrench,
        deliverables: [
          'Genuine Tyco / TOTAL WALTHER valves, nozzles, bulk tanks & cylinder batteries',
          'High-pressure seamless steel piping, manifolds & seismic/industrial supports',
          'Ex-proof industrial flame/smoke detectors, sounder-beacons & release panels',
          'Shift-aligned execution strictly compliant with plant HSE regulations',
        ],
        standards: ['Genuine OEM Components', 'High-Pressure Piping', 'Ex-Proof Detection', 'Turnkey Contracting'],
      },
      {
        number: '03',
        imageBadge: 'Multi-Zone Valve & Interlock Testing',
        title: 'Installation Supervision, Function Testing & Commissioning',
        description:
          'Prior to handover, every system undergoes rigorous engineering inspection and pneumatic/hydrostatic pressure testing. Multi-zone selector valves, pilot control lines, VP-2 mechanical delay units, and HVAC/machinery shutdown interlocks are verified step by step.',
        image: '/images/services/service-commissioning.jpg',
        imageAlt:
          'Numbered red multi-zone selector valves and pneumatic control manifold',
        icon: Activity,
        deliverables: [
          'Supervision audit against hydraulic calculations and project specifications',
          'Documented pneumatic/hydrostatic pressure and integrity test protocols',
          'Full cross-zone detection-to-release and emergency interlock simulations',
          'Complete handover of as-built drawings, certificates & O&M manuals',
        ],
        standards: ['Engineering Supervision', 'Pressure & Leak Testing', 'VP-2 Delay Verification', 'As-Built Documentation'],
      },
      {
        number: '04',
        imageBadge: 'Periodic Maintenance & Drill Training',
        title: 'Contracted Periodic Maintenance, Live Drill Training & 24/7 Service',
        description:
          'Split-second emergency readiness depends on disciplined preventive maintenance. Under contracted quarterly/semi-annual and annual schedules, we perform ultrasonic/load-cell cylinder checks, detector calibration, and selector valve servicing—paired with hands-on emergency drills for plant staff.',
        image: '/images/services/service-maintenance.jpg',
        imageAlt:
          'Specialist technician performing periodic maintenance on a fire detection and suppression panel',
        icon: ShieldCheck,
        deliverables: [
          'Quarterly, semi-annual & annual contracted maintenance and certified test reports',
          'Theoretical operator training and live scenario fire drills for HSE & plant teams',
          'Rapid CO2 / INERGEN® gas refilling and genuine OEM spare parts stock',
          '24/7 rapid field troubleshooting and emergency engineering support',
        ],
        standards: ['Contracted Maintenance', 'Live Staff Drill Training', 'Rapid Gas Refilling', '24/7 Technical Support'],
      },
    ],
  },
  de: {
    metaTitle: 'Leistungen | Engineering, Montage & Periodische Wartung',
    metaDesc:
      'Vor-Ort-Brandrisikoanalyse, Gas-/Wasser-Hydraulikberechnung, Elektro-/Mechanik-Projektierung, Montage, Bauüberwachung, Inbetriebnahme, Wartung und Löschübungen.',
    heroImgAlt: 'Aktive Wassernebel- und Brandschutzübung in einer Industrieanlage',
    heroTitlePrefix: 'Ganzheitliche',
    heroTitleHighlight: 'Brandschutz-Leistungen',
    heroTitleSuffix: 'für Ihr Werk',
    heroSubtitle:
      'Mit über 25 Jahren Praxiserfahrung und als offizieller Türkei-Distributor von TOTAL WALTHER (Deutschland) steuern wir Risikoanalyse, Hydraulikberechnung, Montage und vertragliche Wartung zentral aus einer Hand.',
    heroCta: 'Kostenlose Begehung & Angebot',
    introTitlePrefix: 'Durchgängiges Engineering ohne',
    introTitleHighlight: 'ungeplante Produktionsstillstände',
    introTitleSuffix: '',
    introSubtitle:
      'Von Automobillackierereien und Tiefdruck-Verpackungswerken über Aluminiumwalzwerke bis hin zu Gefahrstofflagern übernehmen wir die volle technische Gesamtverantwortung.',
    pillars: [
      {
        number: '01',
        imageBadge: 'Vor-Ort-Aufnahme & Hydraulikberechnung',
        title: 'Vor-Ort-Brandrisikoanalyse, Hydraulikberechnung & Projektierung',
        description:
          'Jeder Industriebetrieb weist spezifische Brandlasten, Prozessgeschwindigkeiten und Raumgeometrien auf. Unser Ingenieurteam analysiert Lackierkabinen, Drucklinien, Walzwerke, Lösemittellager und Schalträume vor Ort und erstellt EDV-gestützte Gas-/Wasser-Hydraulikberechnungen sowie Ausführungspläne nach TOTAL WALTHER-Standards.',
        image: '/images/services/service-risk-engineering.jpg?v=3',
        imageAlt:
          'Industrieller Elektro- und Steuerungsraum mit roter Löschverrohrung und Hydraulikschemata',
        icon: ClipboardCheck,
        deliverables: [
          'Bestimmung von Brandlast, Flammpunkt, Lüftung und Gefährdungsklasse',
          'EDV-gestützte Zweiphasen-Hydraulikberechnungen für CO2, INERGEN®, Wasser & Schaum',
          '2D/3D-Rohrleitungsisometrien und Detailpläne für Bereichsventilstationen',
          'Adressierbare Brandmeldekonzepte, Zweimelder-Logik & Prozessabschaltungen (Interlock)',
        ],
        standards: ['DIN EN 15004', 'NFPA 12 / 2001', 'VdS-Richtlinien', 'Brandschutzvorschriften'],
      },
      {
        number: '02',
        imageBadge: 'Elektro- & Mechanikmontage',
        title: 'Lieferung von Originalkomponenten & Schlüsselfertige Montage',
        description:
          'Als offizieller Türkei-Distributor von Tyco/Fire&Security – TOTAL WALTHER liefern wir gekühlte KOTIKA®-CO2-Tanks, Hochdruck-Flaschenbatterien, Micro Drop®-Wassernebelaggregate und Spezialdüsen mit Werkszeugnissen und montieren diese abgestimmt auf Ihren Schichtbetrieb.',
        image: '/images/services/service-installation.jpg',
        imageAlt:
          'Montage von roten Löschrohrleitungen und Kabeltrassen in einer Industriehalle',
        icon: Wrench,
        deliverables: [
          'Zertifizierte Tyco / TOTAL WALTHER Ventilgruppen, Düsen, Tanks & Flaschenbatterien',
          'Hochdruckfeste nahtlose Stahlrohrleitungen, Sammler und Rohrbefestigungen',
          'Ex-geschützte Industriemelder, Signalgeber und elektronische Löschsteuerzentralen',
          'Tamingerechte Baustellenabwicklung unter strenger Einhaltung aller Arbeitsschutzregeln',
        ],
        standards: ['Original-Ersatzteile', 'Hochdruckverrohrung', 'Ex-Schutz-Detektion', 'Schlüsselfertiger Anlagenbau'],
      },
      {
        number: '03',
        imageBadge: 'Bereichsventil- & Steuerungstest',
        title: 'Montageüberwachung, Funktionsprüfungen & Inbetriebnahme',
        description:
          'Vor der Übergabe durchläuft jede Anlage strenge Druck-, Dichtheits- und Funktionsprüfungen. Bereichsventile, pneumatische Steuerleitungen, mechanische Verzögerungseinheiten (VP-2) sowie Lüftungs- und Maschinenabschaltungen werden lückenlos protokolliert.',
        image: '/images/services/service-commissioning.jpg',
        imageAlt:
          'Nummerierte rote Bereichsventile und pneumatische Steuerverteilerstation',
        icon: Activity,
        deliverables: [
          'Überprüfung sämtlicher Montageleistungen auf Übereinstimmung mit Planung & Hydraulik',
          'Protokollierte pneumatische und hydrostatische Druck- und Dichtheitsprüfungen',
          'Simulation von Zweimelder-Abhängigkeiten und Not-Aus-/Klima-Abschaltungen',
          'Übergabe vollständiger Bestandspläne (As-Built), Prüfbücher & Betriebsanleitungen',
        ],
        standards: ['Supervision', 'Druck- & Dichtheitsprüfung', 'VP-2-Funktionsnachweis', 'As-Built-Dokumentation'],
      },
      {
        number: '04',
        imageBadge: 'Periodische Wartung & Löschübung',
        title: 'Vertragliche Periodische Wartung, Löschübungen & 24/7-Kundendienst',
        description:
          'Die sekundenschnelle Einsatzbereitschaft im Brandfall setzt fachkundige Instandhaltung voraus. Im Rahmen unserer Wartungsverträge übernehmen wir Füllstands-/Gewichtskontrollen, Melder- und Ventilprüfungen sowie praxisnahe Löschübungen für Ihr Betriebspersonal.',
        image: '/images/services/service-maintenance.jpg',
        imageAlt:
          'Servicetechniker bei der periodischen Prüfung einer Brandmelde- und Löschsteuerzentrale',
        icon: ShieldCheck,
        deliverables: [
          'Viertel-, halb- und ganzjährige Wartung inkl. Kalibrierung & Prüfprotokollen',
          'Theoretische Einweisung und praktische Löschübungen für Betriebs- & HSE-Teams',
          'Schnelle CO2- / INERGEN®-Wiederbefüllung sowie Original-Ersatzteilhaltung',
          '24/7-Störungsdienst und kurzfristiger Vor-Ort-Einsatz durch erfahrene Ingenieure',
        ],
        standards: ['Wartungsverträge', 'Praxisschulungen', 'Schnelle Gasfüllung', '24/7-Techniksupport'],
      },
    ],
  },
}

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const c = CONTENT[normalizeLocale(locale)]
  return buildPageMetadata({
    locale,
    route: 'services',
    title: c.metaTitle,
    description: c.metaDesc,
  })
}

export default async function ServicesPage({ params: { locale: rawLocale } }: Props) {
  unstable_setRequestLocale(rawLocale)
  preload('/images/services/services-hero.webp', { as: 'image', fetchPriority: 'high' })
  const locale = normalizeLocale(rawLocale)
  const c = CONTENT[locale]
  const companyInfo = getCompanyInfo(locale)
  const pagePath = ROUTE_PATHS.services[locale]

  const breadcrumbSchema = buildBreadcrumbSchema(locale, [
    { name: c.metaTitle, path: pagePath },
  ])

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: c.metaTitle,
    itemListElement: c.pillars.map((pillar, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: pillar.title,
        description: pillar.description,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      {/* Full-Bleed Photographic Hero */}
      <section className="relative min-h-[420px] sm:min-h-[460px] lg:min-h-[520px] flex items-end pt-28 sm:pt-32 pb-12 sm:pb-16 md:pb-20 overflow-hidden bg-industrial-950 text-white">
        <Image
          src="/images/services/services-hero.webp"
          alt={c.heroImgAlt}
          fill
          unoptimized
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-industrial-950/95 via-industrial-950/80 to-industrial-950/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-industrial-950 via-industrial-950/30 to-black/40"
          aria-hidden="true"
        />

        <div className="container-custom relative z-10 w-full">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-extrabold font-display leading-[1.1] tracking-tight text-white">
              {c.heroTitlePrefix}{' '}
              <span className="text-brand-500">{c.heroTitleHighlight}</span>{' '}
              {c.heroTitleSuffix}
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

      {/* Rich Photographic Service Pillars */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-display text-industrial-950 leading-[1.12] tracking-tight">
              {c.introTitlePrefix}{' '}
              <span className="text-brand-600">{c.introTitleHighlight}</span>{' '}
              {c.introTitleSuffix}
            </h2>
            <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
              {c.introSubtitle}
            </p>
          </div>

          <div className="space-y-20 md:space-y-28">
            {c.pillars.map((pillar, index) => {
              const Icon = pillar.icon
              const isReversed = index % 2 === 1

              return (
                <article
                  key={pillar.number}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="group relative rounded-3xl overflow-hidden bg-industrial-100 shadow-xl shadow-industrial-950/8 border border-gray-200/80">
                      <div className="relative aspect-[3/2] w-full overflow-hidden">
                        <Image
                          src={pillar.image.split('?')[0].replace(/\.jpg$/, '.webp')}
                          alt={pillar.imageAlt}
                          fill
                          unoptimized
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>

                      <div
                        className="absolute inset-0 bg-gradient-to-t from-industrial-950/65 via-transparent to-transparent pointer-events-none"
                        aria-hidden="true"
                      />

                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md text-industrial-950 text-xs font-bold px-3.5 py-2 rounded-full shadow-md">
                          <Icon className="w-3.5 h-3.5 text-brand-600" aria-hidden="true" />
                          <span>{pillar.imageBadge}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-industrial-950 leading-tight tracking-tight">
                      {pillar.title}
                    </h3>

                    <p className="text-gray-600 text-base leading-relaxed mt-4">
                      {pillar.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {pillar.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2
                            className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="text-sm sm:text-[15px] text-industrial-900 font-medium leading-snug">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-2 mt-7 pt-6 border-t border-gray-100">
                      {pillar.standards.map((std) => (
                        <span
                          key={std}
                          className="text-xs font-semibold text-industrial-700 bg-industrial-50 border border-gray-200/90 px-3 py-1.5 rounded-full"
                        >
                          {std}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 10-Step Turnkey Process Timeline on Muted Background */}
      <ServicesSection variant="muted" />

      {/* Direct Engineering Consultation CTA */}
      <CTASection />
    </div>
  )
}
