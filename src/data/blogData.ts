import { AppLocale, normalizeLocale } from './dekaData'

export interface BlogPostSection {
  heading: string
  paragraphs: string[]
}

export interface BlogPost {
  slug: string
  number: string
  category: string
  title: string
  excerpt: string
  metaTitle: string
  metaDesc: string
  publishedAt: string
  dateLabel: string
  readTime: string
  image: string
  iconKey: 'flame' | 'droplets' | 'shield'
  keyTakeaways: string[]
  sections: BlogPostSection[]
}

const BLOG_POSTS_BY_LOCALE: Record<AppLocale, BlogPost[]> = {
  tr: [
    {
      slug: 'dusuk-basincli-co2-kotika-ve-yuksek-basincli-tuplu-co2-sistemleri',
      metaTitle: 'KOTIKA CO2 Tankı mı, Tüplü CO2 Bataryası mı?',
      metaDesc:
        '2.000 kg üzeri CO2 ihtiyacında soğutmalı KOTIKA tankı ile yüksek basınçlı tüp bataryası arasındaki mühendislik, alan ve işletme farkları.',
      number: '01',
      category: 'CO2 Mühendisliği',
      title: 'Düşük Basınçlı KOTIKA® Tankı mı, Yüksek Basınçlı Tüplü CO2 Bataryası mı?',
      excerpt:
        'Endüstriyel tesislerde 2.000 kg üzeri kapasite ihtiyaçlarında soğutmalı KOTIKA® tankı ile yüksek basınçlı tüp bataryaları arasındaki mühendislik, alan ve işletme farkları.',
      publishedAt: '2026-11-15',
      dateLabel: '15 Kasım 2026',
      readTime: '5 dk okuma',
      image: '/images/blog/kotika-vs-tuplu-co2.jpg',
      iconKey: 'flame',
      keyTakeaways: [
        '2.000 kg ve üzeri CO2 ihtiyacında düşük basınçlı KOTIKA® tankları ciddi yer ve yeniden dolum maliyeti avantajı sağlar.',
        'KOTIKA® sistemleri sıvı CO2’yi -20°C sıcaklıkta yaklaşık 20 bar basınçta muhafaza eder; yüksek basınçlı tüplerde ise çalışma basıncı ~58 bar seviyesindedir.',
        'Çoklu koruma zonları tek bir tanktan pnömatik yönlendirme vanaları ve VP-2 mekanik geciktirme üniteleriyle güvenle beslenir.',
      ],
      sections: [
        {
          heading: 'Kapasite Eşiği ve Depolama Prensibi',
          paragraphs: [
            'Karbondioksit (CO2) gazlı söndürme sistemleri; yanıcı sıvı depoları, boya kabinleri, baskı hatları, türbinler ve kritik elektrik/mekanik hacimlerde kalıntı bırakmadan hızlı söndürme sağlar. Proje aşamasında ilk kritik mühendislik kararı, sistemin yüksek basınçlı tüp bataryası ile mi yoksa düşük basınçlı tanklı KOTIKA® (Kohlensäure Tiefkalt) sistemi ile mi kurulacağıdır.',
            'Yüksek basınçlı sistemlerde CO2 oda sıcaklığında yaklaşık 58 bar basınç altında 50 kg veya 67 litrelik çelik tüplerde depolanır. Korunacak hacim büyüdüğünde veya birden fazla zon korunduğunda gereken tüp sayısı onlarca adede çıkar. Buna karşılık TOTAL WALTHER KOTIKA® sistemleri, yalıtımlı ve soğutmalı basınçlı tanklarda CO2’yi -20°C sıcaklıkta yaklaşık 20 bar basınçta depolar.',
          ],
        },
        {
          heading: 'Alan Verimliliği ve Çoklu Zon Yönetimi',
          paragraphs: [
            'Büyük ölçekli alüminyum haddehaneleri, otomotiv boyahaneleri ve çok hatlı ambalaj baskı tesislerinde 2.000 kg ve üzerindeki gaz ihtiyaçları için tüp bataryaları ciddi kat alanı ve taşıyıcı konstrüksiyon gerektirir. 12,5 ton ve üzeri kapasitelere çıkabilen tek bir KOTIKA® tankı, aynı hacimdeki yüzlerce tüpün kapladığı alanı tek bir üniteye indirir.',
            'Düşük basınçlı sistemlerde tank çıkışından sonra konumlandırılan pnömatik yönlendirme vanaları, kontrol ve test vana grupları ile mekanik geciktirme üniteleri (VP-2) sayesinde farklı büyüklükteki birden fazla risk bölgesi tek merkezden, yalnızca ilgili zonda gereken miktarda gaz boşaltılarak korunur.',
          ],
        },
        {
          heading: 'İşletme Sürekliliği ve Periyodik Dolum',
          paragraphs: [
            'Yüksek basınçlı sistemlerde bir boşaltma sonrasında tüplerin sökülüp dolum tesisine gönderilmesi ve yeniden montajı proses duruş süresini uzatabilir. KOTIKA® tanklarında ise standart sıvı CO2 tankerleriyle sahada doğrudan dolum yapılabilir; entegre tartım ve seviye kontrol elektroniği gaz miktarının anlık olarak izlenmesine olanak tanır.',
            'DEKA Teknik olarak sahada yaptığımız yangın risk analizi ve NFPA 12 / VdS normlarına uygun bilgisayar destekli hidrolik hesaplarla her tesis için en ekonomik ve güvenilir depolama mimarisini belirliyoruz.',
          ],
        },
      ],
    },
    {
      slug: 'micro-drop-su-sisi-ve-inergen-temiz-gaz-sistemleri-karsilastirmasi',
      metaTitle: 'Micro Drop Su Sisi mi, INERGEN mi?',
      metaDesc:
        'İnsan bulunan hacimler ve su hassasiyeti olan ekipmanlar için sıfır çevresel etkili INERGEN ile minimum su tüketimli Micro Drop karşılaştırması.',
      number: '02',
      category: 'Sistem Tasarımı',
      title: 'Micro Drop® Düşük Basınçlı Su Sisi ve INERGEN® Temiz Gaz Sistemleri Nerelerde Kullanılır?',
      excerpt:
        'İnsan bulunan hacimler ve su hassasiyeti taşıyan kritik ekipmanlar için sıfır çevresel etkili INERGEN® ile minimum su tüketimli Micro Drop® teknolojisinin karşılaştırması.',
      publishedAt: '2026-11-08',
      dateLabel: '8 Kasım 2026',
      readTime: '6 dk okuma',
      image: '/images/blog/micro-drop-inergen.jpg',
      iconKey: 'droplets',
      keyTakeaways: [
        'INERGEN® (%52 Azot, %40 Argon, %8 CO2), ozon tüketme (ODP=0) ve küresel ısınma (GWP=0) potansiyeli sıfır olan, insan bulunan hacimlerde güvenle kullanılabilen doğal gaz karışımıdır.',
        'Micro Drop® düşük basınçlı su sisi sistemleri suyu özel nozullarla ince damlacıklara ayırarak geleneksel sprinklerlere kıyasla çok daha az suyla yüksek soğutma ve oksijen seyreltme etkisi üretir.',
        'Hacim sızdırmazlığı yüksek veri merkezleri ve elektrik odaları için INERGEN®, açık veya yarı açık makina daireleri ve kablo galerileri için Micro Drop® öne çıkar.',
      ],
      sections: [
        {
          heading: 'INERGEN® Doğal Temiz Gazlı Söndürme Prensibi',
          paragraphs: [
            'Veri merkezleri, kontrol odaları, arşivler ve kesintisiz çalışması gereken yüksek gerilim/otomasyon panolarında hem yangını hızla bastıran hem de elektronik kartlara zarar vermeyen bir söndürme ajanına ihtiyaç duyulur. INERGEN®, atmosferde doğal olarak bulunan %52 Azot (N2), %40 Argon (Ar) ve %8 Karbondioksit (CO2) gazlarından oluşan temiz bir karışımdır.',
            'Boşaltma anında ortamdaki oksijen oranını yanmayı sürdüremeyecek seviye olan yaklaşık %12–13 bandına çekerken, içeriğindeki CO2 bileşeni solunum hızını doğal olarak düzenleyerek personelin tahliye süresince güvenli oksijen alımını destekler. Tamamen kalıntısızdır ve EN 15004 ile NFPA 2001 standartlarına tam uyumludur.',
          ],
        },
        {
          heading: 'Micro Drop® Düşük Basınçlı Su Sisi Teknolojisi',
          paragraphs: [
            'Klasik sulu sprinkler sistemlerinin aşırı su hasarı riski oluşturduğu veya yeterli su rezervinin bulunmadığı tesislerde TOTAL WALTHER Micro Drop® düşük basınçlı su sisi teknolojisi devreye girer. Su düşük basınç altında özel nozullardan ince damlacıklar halinde püskürtülerek toplam yüzey alanı katlanarak artırılır.',
            'Bu çok ince damlacıklar alev bölgesindeki ısıyı anında emerek buharlaşır; hem hızlı bir soğutma sağlar hem de oluşan su buharı yangın kaynağındaki oksijeni lokal olarak seyreltir. NFPA 750 normları doğrultusunda türbin muhafazaları, trafo odaları, kablo tünelleri ve üretim hatları çok küçük çaplı paslanmaz borular ve düşük su tüketimiyle korunabilir.',
          ],
        },
        {
          heading: 'Doğru Sistemi Seçerken Mühendislik Kriterleri',
          paragraphs: [
            'Sızdırmazlığın sağlanabildiği kapalı hacimlerde ve nem hassasiyeti bulunan sunucu/arşiv alanlarında INERGEN® tercih edilirken; kapı/pencere açıklıkları bulunan veya sürekli lokal soğutma gerektiren mekanik hacimlerde Micro Drop® sistemleri üstün esneklik sunar.',
            'TOTAL WALTHER (Almanya) mühendislik ekibiyle ortak yürüttüğümüz projelendirmede, her mahal için hacim sızdırmazlık testi, deşarj süresi ve hidrolik akış analizlerini tamamlayarak en doğru çözümü anahtar teslim kuruyoruz.',
          ],
        },
      ],
    },
    {
      slug: 'baski-ve-boya-hatlarinda-yangin-risk-analizi-ve-periyodik-bakim',
      metaTitle: 'Baskı ve Boya Hatlarında Yangın Koruması',
      metaDesc:
        'Solvent buharı ve statik elektrik kaynaklı parlama riskine karşı lokal koruma nozulları, bilgisayar destekli hidrolik analiz ve periyodik bakım.',
      number: '03',
      category: 'Bakım & Standartlar',
      title: 'Baskı ve Boya Hatlarında Yangın Risk Analizi, Hidrolik Hesap ve Periyodik Bakım',
      excerpt:
        'Solvent buharı ve statik elektrik kaynaklı parlama riskine karşı lokal koruma nozulları, bilgisayar destekli hidrolik analiz ve 7/24 periyodik bakım yaklaşımı.',
      publishedAt: '2026-10-27',
      dateLabel: '27 Ekim 2026',
      readTime: '4 dk okuma',
      image: '/images/blog/risk-analizi-bakim.jpg',
      iconKey: 'shield',
      keyTakeaways: [
        'Rotogravür, flekso baskı ve boya hatlarında solvent buharı ile yüksek hızdaki merdaneler arası statik elektrik parlama riski oluşturur.',
        'Doğru nozul yerleşimi için yalnızca tahmini debi değil, TOTAL WALTHER normlarına göre bilgisayar destekli hidrolik basınç ve faz dengesi hesabı şarttır.',
        'Kontratlı periyodik bakım, fonksiyon testleri ve tatbikatlı kullanıcı eğitimleri sistemin acil durumda ilk saniyede hatasız devreye girmesini güvence altına alır.',
      ],
      sections: [
        {
          heading: 'Proses Kaynaklı Yangın Risklerinin Yerinde Analizi',
          paragraphs: [
            'Esnek ambalaj üretimi yapan rotogravür ve flekso baskı makinaları ile otomotiv ve metal boyama hatları, düşük parlama noktasına sahip solventler ve mürekkepler nedeniyle yüksek yangın riski taşır. Yüksek hat hızlarında merdane ve açma bölümlerinde biriken statik elektrik yükü, buhar yoğunluğunun arttığı anlarda saniyeler içinde parlamaya yol açabilir.',
            'Bu tür hatlarda yalnızca tavan sprinkleri yeterli koruma sağlamaz; makina kabin içi, kurutma tünelleri, mürekkep tekneleri ve baca kanallarına yönelik çok hızlı tepki veren optik alev dedektörleri ile desteklenmiş lokal CO2 veya köpük/su sisi koruma zonları projelendirilmelidir.',
          ],
        },
        {
          heading: 'Hidrolik Hesap ve Montaj Süpervizyonunun Önemi',
          paragraphs: [
            'Bir söndürme sisteminin kağıt üzerindeki tasarımı kadar, boru çaplarının, dirsek kayıplarının ve nozul orifislerinin bilgisayar destekli hidrolik yazılımla hesaplanması da kritik öneme sahiptir. Yanlış hesaplanmış bir hat, gazlı sistemlerde kuru buz oluşumuna veya hedeflenen tasarım konsantrasyonuna gecikmeli ulaşılmasına neden olabilir.',
            'DEKA Teknik olarak sahadaki mekanik borulama ve elektrik/algılama otomasyon montajını proses duruşlarını en aza indirecek şekilde yürütüyor; her kaynak, askılama ve dedektör bağlantısını süpervizyon kontrollerinden geçirerek devreye alıyoruz.',
          ],
        },
        {
          heading: 'Kontratlı Bakım ve Tatbikatlı Eğitimle Kesintisiz Güvenlik',
          paragraphs: [
            'Kurulum tamamlandıktan sonra sistemin yıllar boyunca ilk günkü performansını koruması ancak planlı bakım ile mümkündür. Kontratlı periyodik bakım sözleşmelerimiz kapsamında vana testleri, tüp tartım/basınç kontrolleri, dedektör hassasiyet ölçümleri ve gerçekçi senaryolarla acil durum fonksiyon testleri gerçekleştiriyoruz.',
            'Ayrıca işletmeye alma ve bakım dönemlerinde tesis personeline tatbikatlı kullanım eğitimi vererek olası bir yangın anında doğru müdahale refleksinin kazanılmasını sağlıyoruz.',
          ],
        },
      ],
    },
  ],
  en: [
    {
      slug: 'dusuk-basincli-co2-kotika-ve-yuksek-basincli-tuplu-co2-sistemleri',
      metaTitle: 'KOTIKA CO2 Tank vs. CO2 Cylinder Battery',
      metaDesc:
        'Engineering, footprint and operational differences between refrigerated KOTIKA bulk tanks and high-pressure cylinder banks above 2,000 kg of CO2.',
      number: '01',
      category: 'CO2 Engineering',
      title: 'Low-Pressure KOTIKA® CO2 Tank vs. High-Pressure CO2 Cylinder Battery?',
      excerpt:
        'Engineering, footprint, and operational differences between refrigerated KOTIKA® bulk tanks and high-pressure cylinder banks for industrial facilities requiring over 2,000 kg of CO2.',
      publishedAt: '2026-11-15',
      dateLabel: 'November 15, 2026',
      readTime: '5 min read',
      image: '/images/blog/kotika-vs-tuplu-co2.jpg',
      iconKey: 'flame',
      keyTakeaways: [
        'For CO2 capacities of 2,000 kg and above, low-pressure KOTIKA® tanks offer major floor-space and refilling cost savings.',
        'KOTIKA® systems store liquid CO2 at -20°C and ~20 bar, whereas high-pressure cylinders operate at ~58 bar at ambient temperature.',
        'Multiple hazard zones are reliably supplied from a single tank via pneumatic selector valves and VP-2 mechanical delay units.',
      ],
      sections: [
        {
          heading: 'Capacity Thresholds & Storage Principles',
          paragraphs: [
            'Carbon dioxide (CO2) suppression systems provide rapid, residue-free fire knockdown across flammable liquid stores, paint booths, printing presses, turbines, and critical electrical/mechanical rooms. One of the earliest engineering decisions in project design is choosing between a high-pressure cylinder battery and a low-pressure refrigerated KOTIKA® (Kohlensäure Tiefkalt) bulk tank system.',
            'In high-pressure systems, CO2 is stored at ambient temperature at roughly 58 bar inside 50 kg or 67-liter seamless steel cylinders. As protected volumes expand or multiple zones are added, cylinder counts quickly climb into the dozens. By contrast, TOTAL WALTHER KOTIKA® systems store liquid CO2 in insulated, refrigerated pressure vessels at -20°C and approximately 20 bar.',
          ],
        },
        {
          heading: 'Footprint Efficiency & Multi-Zone Control',
          paragraphs: [
            'In large aluminum rolling mills, automotive paint shops, and multi-line flexible packaging plants requiring 2,000 kg or more of CO2, cylinder banks demand substantial floor space and structural racking. A single KOTIKA® vessel—scalable past 12.5 tons—consolidates the volume of hundreds of cylinders into one compact unit.',
            'Downstream pneumatic selector valves, control/test manifolds, and VP-2 mechanical delay units allow multiple hazard zones of varying volumes to be protected from one central tank, discharging strictly the calculated design quantity into the triggered zone.',
          ],
        },
        {
          heading: 'Operational Continuity & On-Site Refilling',
          paragraphs: [
            'After a discharge in a high-pressure cylinder system, dismantling cylinders, transporting them to a filling station, and reinstalling them can extend production downtime. KOTIKA® tanks are refilled directly on-site by standard road tankers while integrated load-cell weighing and level telemetry monitor inventory continuously.',
            'At DEKA Teknik, we combine on-site fire risk surveys with NFPA 12 and VdS computer-aided two-phase hydraulic calculations to specify the safest and most economical CO2 storage architecture for every facility.',
          ],
        },
      ],
    },
    {
      slug: 'micro-drop-su-sisi-ve-inergen-temiz-gaz-sistemleri-karsilastirmasi',
      metaTitle: 'Micro Drop Water Mist or INERGEN?',
      metaDesc:
        'Comparing zero-environmental-impact INERGEN inert gas with minimal-water Micro Drop low-pressure mist for occupied and water-sensitive areas.',
      number: '02',
      category: 'System Design',
      title: 'Where to Deploy Micro Drop® Low-Pressure Water Mist vs. INERGEN® Clean Agent Systems?',
      excerpt:
        'Comparing zero-environmental-impact INERGEN® inert gas and minimal-water-usage Micro Drop® low-pressure water mist for occupied spaces and water-sensitive equipment.',
      publishedAt: '2026-11-08',
      dateLabel: 'November 8, 2026',
      readTime: '6 min read',
      image: '/images/blog/micro-drop-inergen.jpg',
      iconKey: 'droplets',
      keyTakeaways: [
        'INERGEN® (52% Nitrogen, 40% Argon, 8% CO2) has zero ozone depletion (ODP=0) and zero global warming potential (GWP=0), making it safe for occupied rooms.',
        'Micro Drop® low-pressure water mist atomizes water through specialized nozzles into fine droplets, delivering intense cooling and local inerting with a fraction of conventional sprinkler water.',
        'INERGEN® excels in tight enclosures like data centers and switchgear rooms, while Micro Drop® shines in machinery halls, turbine enclosures, and cable tunnels.',
      ],
      sections: [
        {
          heading: 'INERGEN® Natural Clean Agent Suppression Principle',
          paragraphs: [
            'Data centers, control rooms, archives, and mission-critical HV/automation switchgear require an extinguishing agent that suppresses fire rapidly without harming circuit boards. INERGEN® is a clean blend of naturally occurring atmospheric gases: 52% Nitrogen (N2), 40% Argon (Ar), and 8% Carbon Dioxide (CO2).',
            'Upon discharge, it lowers oxygen concentration to roughly 12–13%—below the threshold required for combustion—while the controlled CO2 fraction stimulates natural respiration so personnel can evacuate safely. It leaves zero residue and complies fully with EN 15004 and NFPA 2001.',
          ],
        },
        {
          heading: 'Micro Drop® Low-Pressure Water Mist Technology',
          paragraphs: [
            'Where conventional water sprinklers pose unacceptable water-damage risks or water supply storage is constrained, TOTAL WALTHER Micro Drop® low-pressure water mist offers an ideal solution. Specialized nozzles atomize water at low pressure into fine droplets, multiplying total heat-absorbing surface area.',
            'These fine droplets flash to steam inside the flame zone, rapidly cooling the fire while locally displacing oxygen at the seat of combustion. Engineered to NFPA 750 and VdS guidelines, turbine enclosures, transformer rooms, cable galleries, and production lines are protected using small-bore stainless steel tubing and minimal water.',
          ],
        },
        {
          heading: 'Engineering Selection Criteria',
          paragraphs: [
            'Tightly sealed enclosures with moisture-sensitive servers or archives favor INERGEN®, whereas machinery spaces with unclosable openings or continuous thermal cooling needs benefit from the flexibility of Micro Drop®.',
            'Working jointly with TOTAL WALTHER (Germany) engineers, we perform room integrity evaluations, discharge timing checks, and hydraulic flow simulations to deliver the right turnkey solution.',
          ],
        },
      ],
    },
    {
      slug: 'baski-ve-boya-hatlarinda-yangin-risk-analizi-ve-periyodik-bakim',
      metaTitle: 'Fire Protection for Printing & Paint Lines',
      metaDesc:
        'Protecting printing presses and paint booths from solvent vapour and static ignition with local-application nozzles, hydraulic modelling and maintenance.',
      number: '03',
      category: 'Maintenance & Standards',
      title: 'Fire Risk Analysis, Hydraulic Calculation, and Periodic Maintenance on Printing & Paint Lines',
      excerpt:
        'Protecting high-speed printing presses and paint booths against solvent vapor and static ignition with local-application nozzles, hydraulic modeling, and contracted maintenance.',
      publishedAt: '2026-10-27',
      dateLabel: 'October 27, 2026',
      readTime: '4 min read',
      image: '/images/blog/risk-analizi-bakim.jpg',
      iconKey: 'shield',
      keyTakeaways: [
        'Solvent vapors combined with static electricity across high-speed rollers create severe flash-fire hazards on rotogravure, flexo, and paint lines.',
        'Reliable nozzle performance requires TOTAL WALTHER computer-aided two-phase hydraulic pressure and orifice balance—never rule-of-thumb estimates.',
        'Contracted periodic maintenance, function tests, and live staff drills ensure faultless activation in the very first seconds of an emergency.',
      ],
      sections: [
        {
          heading: 'Field Assessment of Process Fire Hazards',
          paragraphs: [
            'Rotogravure and flexographic packaging presses as well as automotive and metal coating lines handle low-flashpoint solvents and inks. At high web speeds, static charge buildup on rollers and unwind stations can ignite concentrated solvent vapors within milliseconds.',
            'Ceiling sprinklers alone cannot arrest fires inside machine hoods, drying tunnels, ink pans, or exhaust ducts. Dedicated local-application CO2, water mist, or foam zones triggered by ultra-fast optical flame detectors are essential to stop a fire before structural damage occurs.',
          ],
        },
        {
          heading: 'Why Hydraulic Calculation & Supervision Matter',
          paragraphs: [
            'Pipe diameters, fitting pressure losses, and nozzle orifice sizes must be verified with specialized hydraulic software. Improperly balanced CO2 piping can cause dry-ice blockages or delayed design concentration.',
            'DEKA Teknik coordinates mechanical piping and electrical release automation around plant shutdown windows, subjecting every weld, hanger, and detector loop to rigorous engineering supervision prior to commissioning.',
          ],
        },
        {
          heading: 'Uninterrupted Safety Through Contracted Maintenance & Drills',
          paragraphs: [
            'Sustaining day-one readiness across decades of industrial operation requires structured preventive maintenance. Under our contracted maintenance programs, we perform selector valve tests, cylinder weighing/level checks, detector calibration, and full interlock simulations.',
            'During commissioning and periodic visits, we also conduct practical fire-drill training with plant operators and HSE teams so personnel respond decisively in any emergency.',
          ],
        },
      ],
    },
  ],
  de: [
    {
      slug: 'dusuk-basincli-co2-kotika-ve-yuksek-basincli-tuplu-co2-sistemleri',
      metaTitle: 'KOTIKA-CO2-Tank oder CO2-Flaschenbatterie?',
      metaDesc:
        'Technische, räumliche und betriebliche Unterschiede zwischen gekühlten KOTIKA-Großtanks und Hochdruck-Flaschenbatterien ab 2.000 kg CO2-Bedarf.',
      number: '01',
      category: 'CO2-Engineering',
      title: 'Niederdruck-KOTIKA®-Tank oder Hochdruck-CO2-Flaschenbatterie?',
      excerpt:
        'Technische, räumliche und betriebliche Unterschiede zwischen gekühlten KOTIKA®-Großtanks und Hochdruck-Flaschenbatterien bei einem Löschmittelbedarf ab 2.000 kg CO2.',
      publishedAt: '2026-11-15',
      dateLabel: '15. November 2026',
      readTime: '5 Min. Lesezeit',
      image: '/images/blog/kotika-vs-tuplu-co2.jpg',
      iconKey: 'flame',
      keyTakeaways: [
        'Ab ca. 2.000 kg CO2-Bedarf bieten Niederdruck-KOTIKA®-Tanklöschanlagen erhebliche Platz- und Wiederbefüllungsvorteile.',
        'KOTIKA®-Anlagen lagern flüssiges CO2 gekühlt bei -20 °C und ca. 20 bar; Hochdruckflaschen arbeiten bei Raumtemperatur mit rund 58 bar.',
        'Mehrere Löschbereiche werden über pneumatische Bereichsventile und mechanische Verzögerungseinheiten (VP-2) sicher aus einem Zentraltank versorgt.',
      ],
      sections: [
        {
          heading: 'Kapazitätsschwelle und Lagerungsprinzip',
          paragraphs: [
            'Kohlendioxid-(CO2)-Löschanlagen gewährleisten in Gefahrstofflagern, Lackierkabinen, Druckmaschinen, Turbinen sowie Elektroräumen eine schnelle, völlig rückstandsfreie Brandbekämpfung. Eine zentrale Planungsentscheidung ist die Wahl zwischen einer Hochdruck-Flaschenbatterie und einer gekühlten Niederdruck-Tanklöschanlage vom Typ KOTIKA® (Kohlensäure Tiefkalt).',
            'Bei Hochdruckanlagen wird CO2 bei Umgebungstemperatur unter ca. 58 bar in nahtlosen 50-kg- bzw. 67-Liter-Stahlflaschen bevorratet. Bei großen Raumvolumina oder Mehrbereichsanlagen steigt die Flaschenanzahl rasch stark an. TOTAL WALTHER KOTIKA®-Systeme lagern das CO2 hingegen isoliert und gekühlt bei -20 °C und etwa 20 bar in Druckbehältern.',
          ],
        },
        {
          heading: 'Flächeneffizienz und Mehrbereichssteuerung',
          paragraphs: [
            'In Aluminiumwalzwerken, Automobillackierereien und mehrlinigen Verpackungsdruckereien mit einem Bedarf ab 2.000 kg CO2 beanspruchen Flaschenbatterien erhebliche Aufstellflächen. Ein einzelner KOTIKA®-Behälter – skalierbar auf 12,5 Tonnen und mehr – ersetzt hunderte Einzelflaschen auf minimaler Grundfläche.',
            'Nachgeschaltete pneumatische Bereichsventile, Steuer- und Prüfventilgruppen sowie mechanische Verzögerungseinheiten (VP-2) ermöglichen es, unterschiedlich große Schutzbereiche zentral zu versorgen und im Brandfall exakt die berechnete Löschmittelmenge in den betroffenen Bereich einzuleiten.',
          ],
        },
        {
          heading: 'Betriebskontinuität und Vor-Ort-Nachfüllung',
          paragraphs: [
            'Nach einer Auslösung müssen Hochdruckflaschen demontiert, im Füllwerk befüllt und wieder angeschlossen werden. KOTIKA®-Tanks werden dagegen direkt vor Ort per Straßentankwagen befüllt, während elektronische Wiege- und Füllstandssysteme den Vorrat permanent überwachen.',
            'DEKA Teknik ermittelt auf Basis einer Vor-Ort-Risikoanalyse sowie EDV-gestützter Zweiphasen-Hydraulikberechnungen nach VdS und NFPA 12 die wirtschaftlichste und sicherste Systemarchitektur für Ihr Werk.',
          ],
        },
      ],
    },
    {
      slug: 'micro-drop-su-sisi-ve-inergen-temiz-gaz-sistemleri-karsilastirmasi',
      metaTitle: 'Micro Drop Wassernebel oder INERGEN?',
      metaDesc:
        'Vergleich zwischen umweltneutralem INERGEN-Inertgas und wassersparender Micro Drop-Niederdruck-Wassernebeltechnik für Räume mit Personen und Anlagen.',
      number: '02',
      category: 'Anlagenplanung',
      title: 'Einsatzbereiche von Micro Drop® Niederdruck-Wassernebel und INERGEN® Inertgas-Löschanlagen',
      excerpt:
        'Vergleich zwischen umweltneutralem INERGEN®-Inertgas und wassersparender Micro Drop®-Niederdruck-Wassernebeltechnik für personengefährdete Räume und sensible Anlagen.',
      publishedAt: '2026-11-08',
      dateLabel: '8. November 2026',
      readTime: '6 Min. Lesezeit',
      image: '/images/blog/micro-drop-inergen.jpg',
      iconKey: 'droplets',
      keyTakeaways: [
        'INERGEN® (52 % Stickstoff, 40 % Argon, 8 % CO2) besitzt kein Ozonabbau- (ODP=0) oder Treibhauspotenzial (GWP=0) und eignet sich ideal für besetzte Technikräume.',
        'Micro Drop® Niederdruck-Wassernebel zerstäubt Wasser über Spezialdüsen in feine Tropfen und erzielt mit minimalem Wassereinsatz maximale Kühl- und Inertisierungswirkung.',
        'INERGEN® empfiehlt sich für dichte Server- und Schalträume, während Micro Drop® in Maschinenhallen, Turbinenkapseln und Kabelkanälen überzeugt.',
      ],
      sections: [
        {
          heading: 'Wirkprinzip der INERGEN®-Inertgas-Löschtechnik',
          paragraphs: [
            'Rechenzentren, Leitwarten, Archive und Mittelspannungs-/Steuerungsschränke erfordern ein Löschmittel, das Brände schnell löscht, ohne elektronische Baugruppen zu beschädigen. INERGEN® besteht aus natürlich in der Atmosphäre vorkommenden Gasen: 52 % Stickstoff (N2), 40 % Argon (Ar) und 8 % Kohlendioxid (CO2).',
            'Beim Fluten wird der Sauerstoffgehalt auf ca. 12–13 % abgesenkt, sodass die Verbrennung erlischt, während der CO2-Anteil die menschliche Atmung anregt und eine sichere Evakuierung unterstützt. Das Löschmittel ist rückstandsfrei und erfüllt EN 15004 sowie NFPA 2001.',
          ],
        },
        {
          heading: 'Micro Drop® Niederdruck-Wassernebeltechnologie',
          paragraphs: [
            'Wo klassische Sprinkleranlagen hohe Wasserschäden verursachen könnten oder begrenzte Löschwasservorräte vorliegen, bietet TOTAL WALTHER Micro Drop® Niederdruck-Wassernebel die optimale Lösung. Unter Niederdruck erzeugen Spezialdüsen feine Tropfen mit enorm vergrößerter Wärmeaustauschfläche.',
            'Die feinen Tropfen verdampfen unmittelbar in der Flammenzone, entziehen dem Brandherd schlagartig Wärme und verdrängen lokal den Sauerstoff. Gemäß VdS- und NFPA-750-Richtlinien lassen sich Turbinen, Transformatoren, Kabeltunnel und Fertigungslinien mit dünnwandigen Edelstahlrohren zuverlässig schützen.',
          ],
        },
        {
          heading: 'Ingenieurtechnische Auswahlkriterien',
          paragraphs: [
            'In raumdichten Bereichen mit feuchtigkeitsempfindlicher IT- oder Archivtechnik wird bevorzugt INERGEN® eingesetzt; bei nicht vollständig verschließbaren Öffnungen oder erforderlicher Nachkühlung spielt Micro Drop® seine Stärken aus.',
            'Gemeinsam mit den Ingenieuren von TOTAL WALTHER (Deutschland) führen wir Raumdichtheitsbewertungen, Flutungszeit- und Hydraulikberechnungen durch und realisieren die Anlage schlüsselfertig.',
          ],
        },
      ],
    },
    {
      slug: 'baski-ve-boya-hatlarinda-yangin-risk-analizi-ve-periyodik-bakim',
      metaTitle: 'Brandschutz für Druck- und Lackieranlagen',
      metaDesc:
        'Lokaler Objektschutz gegen Lösemitteldämpfe und elektrostatische Zündquellen mittels Hydraulikberechnung, Flammenmeldern und vertraglicher Wartung.',
      number: '03',
      category: 'Wartung & Normen',
      title: 'Brandrisikoanalyse, Hydraulikberechnung und Periodische Wartung an Druck- und Lackieranlagen',
      excerpt:
        'Lokaler Objektschutz gegen Lösemitteldämpfe und elektrostatische Zündquellen mittels präziser Hydraulikberechnung, Flammenmeldern und vertraglicher Wartung.',
      publishedAt: '2026-10-27',
      dateLabel: '27. Oktober 2026',
      readTime: '4 Min. Lesezeit',
      image: '/images/blog/risk-analizi-bakim.jpg',
      iconKey: 'shield',
      keyTakeaways: [
        'Lösemitteldämpfe und elektrostatische Aufladung an schnelllaufenden Walzen erzeugen an Tiefdruck-, Flexodruck- und Lackierlinien höchste Entzündungsgefahr.',
        'Eine verlässliche Düsenauslegung erfordert EDV-gestützte Hydraulik- und Phasenberechnungen nach TOTAL WALTHER-Normen statt bloßer Schätzwerte.',
        'Vertragliche Wartung, Funktionsprüfungen und praktische Löschübungen sichern die sofortige Funktionsbereitschaft im Ernstfall.',
      ],
      sections: [
        {
          heading: 'Vor-Ort-Analyse prozessbedingter Brandrisiken',
          paragraphs: [
            'Tiefdruck- und Flexodruckmaschinen in der flexiblen Verpackungsindustrie sowie Automobil- und Metalllackieranlagen arbeiten mit leicht entzündlichen Lösemitteln und Farben. Bei hohen Bahngeschwindigkeiten können elektrostatische Entladungen an Walzen- und Abwickelstationen binnen Sekundenbruchteilen Stichflammen auslösen.',
            'Deckensprinkler allein reichen hier nicht aus: Erforderlich sind exakt ausgerichtete lokale CO2-, Wassernebel- oder Schaumlöschzonen für Maschinenkabinen, Trocknungskanäle, Farbwannen und Abluftleitungen in Kombination mit ultraschnellen optischen Flammenmeldern.',
          ],
        },
        {
          heading: 'Bedeutung von Hydraulikberechnung und Montageüberwachung',
          paragraphs: [
            'Rohrleitungsquerschnitte, Druckverluste und Düsenbohrungen müssen präzise per Hydrauliksoftware berechnet werden, um Trockeneisbildung oder verzögerte Löschkonzentrationen auszuschließen.',
            'DEKA Teknik plant die mechanische Verrohrung und elektrische Löschsteuerung abgestimmt auf Ihre Produktionsfenster und prüft jede Schweißnaht, Halterung und Meldelinie im Rahmen der Montageüberwachung.',
          ],
        },
        {
          heading: 'Dauerhafte Betriebssicherheit durch Wartung & Praxisübungen',
          paragraphs: [
            'Damit eine Löschanlage über Jahrzehnte hinweg im Ernstfall zuverlässig auslöst, führen wir im Rahmen unserer Wartungsverträge Ventilprüfungen, Flaschenverwiegungen, Melderkalibrierungen und komplette Ansteuerungstests durch.',
            'Ergänzend schulen wir das Bedien- und Arbeitsschutzpersonal bei Inbetriebnahme und Wartung mit realitätsnahen Übungen vor Ort.',
          ],
        },
      ],
    },
  ],
}

export const BLOG_POSTS: BlogPost[] = BLOG_POSTS_BY_LOCALE.tr

export function getBlogPosts(locale?: string): BlogPost[] {
  return BLOG_POSTS_BY_LOCALE[normalizeLocale(locale)]
}

export function getBlogPostBySlug(slug: string, locale?: string): BlogPost | undefined {
  return getBlogPosts(locale).find((post) => post.slug === slug)
}
