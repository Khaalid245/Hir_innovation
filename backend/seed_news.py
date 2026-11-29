import os
import django
from django.utils import timezone
from datetime import timedelta

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from apps.content.models import NewsArticle

def seed_news():
    print("Seeding News Articles...")
    now = timezone.now()

    articles_data = [
        {
            "title_en": "HIR Hub Launches 2026 Tech Incubation Cohort for Somali Startups",
            "title_so": "Xarunta HIR Oo Daahfurtay Dufcadda Koowaad ee Hal-abuurka Teknoolajiyada 2026",
            "slug": "hir-hub-launches-2026-tech-incubation-cohort",
            "division": "hub",
            "category_en": "Incubation & Tech",
            "category_so": "Dadaallada Farsamada",
            "excerpt_en": "Twelve pioneering early-stage startups selected across fintech, agritech, and renewable energy to receive seed funding, prototyping mentorship, and cloud infrastructure.",
            "excerpt_so": "Toban iyo laba shirkadood oo cusub oo ku jira dhinacyada fintech, beeraha casriga ah, iyo tamarta la cusboonaysiin karo ayaa loo doortay maalgelin iyo tababar heer sare ah.",
            "content_en": """Hargeisa, Somaliland — Today, the HIR Innovation Hub officially inaugurated its Flagship 2026 Incubation Cohort, welcoming twelve dynamic startup teams from across Somaliland and the broader diaspora.

Over the next six months, founder teams will undergo rigorous product development sprints, engineering mentorship, legal structuring, and venture readiness workshops at the HIR Innovation Hub facility in central Hargeisa.

"Our goal is not just to incubate ideas, but to build resilient, revenue-generating technology products that solve immediate infrastructure and commercial challenges in the Somali ecosystem," said Guled Abdi, Director of Technology & Innovation at HIR.

The selected startups represent cutting-edge sectors:
• Agritech & Telemetry: Low-cost IoT soil moisture probes and automated livestock tracking systems for arid farming zones.
• Fintech & Micro-Commerce: Digital ledger and escrow services designed specifically for informal cross-border traders.
• Clean Energy & Storage: Pay-as-you-go solar battery swapping networks for urban micro-enterprises and logistics fleets.
• Health Informatics: Decentralized clinic management systems operating with offline-first synchronization.

Each venture receives dedicated office space, hardware prototyping benches, high-speed fiber connectivity, and access to an initial pre-seed catalytic grant pool. In addition, founders will receive direct mentorship from seasoned Somali entrepreneurs and international venture partners.

Applications for Cohort 2 will open in August 2026. For inquiries and ecosystem collaborations, please reach out to hub@hirinnovation.org.""",
            "content_so": """Hargeysa, Somaliland — Maanta, Xarunta Hal-abuurka ee HIR waxay si rasmi ah u daahfurtay Dufcadda Koowaad ee Barnaamijka Kobcinta Ganacsiga 2026, iyada oo soo dhowaysay 12 kooxood oo bilaabay shirkado cusub oo ka kala yimid Somaliland iyo qurba-joogta.

Lixda bilood ee soo socota, kooxahan waxay heli doonaan tababarro dhinaca dhismaha alaabta dijitaalka ah, hagitaan xagga injineernimada ah, iyo taageero dhinaca sharciga iyo maalgelinta ah.

"Hadafkayagu ma aha oo kaliya inaan fikrado soo saarno, balse waa inaan dhisno ganacsiyo farsamo oo dhab ah oo xallinaya caqabadaha dhaqaale ee ka jira bulshadeenna," ayuu yidhi Guled Cabdi, Agaasimaha Farsamada iyo Hal-abuurka ee HIR.

Shirkadaha la doortay waxay ka shaqaynayaan qaybaha:
• Farsamada Beeraha & Qalabka IoT
• Adeegyada Maaliyadeed ee Ganacsatada Yaryar
• Tamarta Cadceedda & Batariyada La Isweydaarsado
• Xogaha Caafimaadka ee Khadka La'aanta Shaqeeya

Dufcadda labaad ee barnaamijkan ayaa la furi doonaa bisha Ogos 2026.""",
            "featured_image": "news/featured/news_incubation.jpg",
            "author_name": "HIR Editorial Team",
            "reading_time_minutes": 4,
            "is_featured": True,
            "status": "published",
            "published_at": now - timedelta(days=2),
            "seo_title_en": "HIR Hub Launches 2026 Tech Incubation Cohort | Hargeisa",
            "seo_description_en": "Twelve pioneering startups selected across fintech, agritech, and clean energy join HIR Innovation Hub in Hargeisa.",
        },
        {
            "title_en": "Documenting Somali Oral Poetry & Heritage in 4K Cinematic Master Formats",
            "title_so": "Diiwaangelinta Gabayada iyo Hiddaha Soomaalida ee Muuqaalka Tayada Sare ee 4K",
            "slug": "documenting-somali-oral-poetry-heritage-4k",
            "division": "media",
            "category_en": "Cultural Heritage & Media",
            "category_so": "Dhaqanka & Warbaahinta",
            "excerpt_en": "HIR Media production crews embark on a nationwide archival expedition capturing legendary elders, traditional storytelling, and acoustic oral verses using cinema-grade color science.",
            "excerpt_so": "Kooxaha wax-soo-saarka ee HIR Media ayaa bilaabay safar ballaadhan oo lagu kaydinayo maansada, suugaanta iyo sooyaalka odayaasha reer Somaliland iyadoo la adeegsanayo kaamirooyin casri ah.",
            "content_en": """Hargeisa, Somaliland — Somali culture is celebrated globally as one of the world's richest oral traditions. To preserve this living literary treasure against the erosion of time, HIR Media has launched the 'Somali Oral Archives Project'—a multi-year cinematic preservation and research initiative.

Equipped with 4K cinema cameras, directional audio capture rigs, and color-accurate mobile workstations, HIR Media crews have begun traveling across the rural regions of Sanaag, Togdheer, Sahil, and Maroodi Jeex to interview master poets, folklorists, and nomadic elders.

"Oral poetry has historically served as the constitution, the news broadcast, and the collective memory of the Somali people," explained Khadra Ali, Head of Media & Production at HIR. "By recording these masters in uncompressed cinema-grade resolutions and archiving their recitations with precise English and Somali annotations, we are creating an enduring cultural legacy for future generations."

The project includes:
• High-Definition Archival Footage: Documenting vocal cadence, metaphorical phrasing, and classical Somali metrics (Miisaanka Maansada).
• Acoustic Restoration: Capturing and remastering rare cassette tape recordings from the 1960s to 1980s.
• Digital Open Access Repository: Partnering with regional universities to make transcribings, phonetic analyses, and subtitle files openly accessible to international researchers and Somali youth.

Excerpts from the series will be premiered at the upcoming Youth Digital Media Summit and broadcast across national television networks.""",
            "content_so": """Hargeysa, Somaliland — Suugaanta iyo maansada Soomaalidu waxay ka mid yihiin hiddaha afka ah ee ugu qanisan adduunka. Si loo ilaaliyo kaydkan qaaliga ah, HIR Media waxay daahfurtay Mashruuca Kaydka Maansada Soomaaliyeed.

Kooxaha HIR Media waxay adeegsanayaan qalabka ugu casrisan ee wax-duubista si ay u waraystaan abwaannada, aqoonyahannada hiddaha, iyo odayaasha dhaqanka ee ku nool gobollada dalka.

"Maansadu waxay weligeedba ahayd dastuurka, warka, iyo xusuusta guud ee ummadda Soomaaliyeed," ayay tidhi Khadra Cali, Madaxa Wax-soo-saarka ee HIR Media.

Filimmada iyo xogaha mashruucan waxaa laga daawan doonaa telefishannada dalka iyo barta internetka ee HIR.""",
            "featured_image": "news/featured/news_oral_poetry.jpg",
            "author_name": "Khadra Ali",
            "reading_time_minutes": 5,
            "is_featured": True,
            "status": "published",
            "published_at": now - timedelta(days=6),
            "seo_title_en": "Documenting Somali Oral Poetry in 4K Cinematic Format | HIR Media",
            "seo_description_en": "HIR Media launches nationwide archival preservation capturing master poets and oral traditions across Somaliland.",
        },
        {
            "title_en": "Somaliland Creative Economy & Digital Infrastructure Report 2026",
            "title_so": "Warbixinta Dhaqaalaha Hal-abuurka iyo Kaabayaasha Dijitaalka ee Somaliland 2026",
            "slug": "somaliland-creative-economy-report-2026",
            "division": "both",
            "category_en": "Policy & Research",
            "category_so": "Cilmi-baadhis & Siyaasad",
            "excerpt_en": "Joint study published by HIR Media & Innovation Hub highlights 210% growth in local digital content consumption and charts roadmap for regional gig-economy employment.",
            "excerpt_so": "Daraasad cusub oo ay soo saareen HIR Media iyo Innovation Hub ayaa muujinaysa korodhka xawliga ah ee wax-soo-saarka dijitaalka iyo fursadaha shaqo ee dhalinyarada.",
            "content_en": """Hargeisa, Somaliland — HIR Media & Innovation Hub today released its comprehensive annual ecosystem publication, the 'Somaliland Creative Economy & Digital Infrastructure Report 2026'.

Synthesizing data gathered from over 450 creative studios, independent software engineers, digital freelancers, and mobile network operators, the report details how broadband penetration and mobile money platforms (such as Telesom ZAAD and Somtel E-Dahab) are fueling an unprecedented wave of indigenous creative and technical entrepreneurship.

Key Findings of the 2026 Report:
1. Rapid Audience Digitization: Mobile video streaming and podcast consumption across urban centers has increased by over 210% year-on-year.
2. Growth in Digital Freelancing: Over 3,200 young creatives and programmers in Hargeisa, Borama, and Berbera now earn income serving international clients remotely.
3. Infrastructure Bottlenecks: Despite strong mobile connectivity, the ecosystem faces severe shortages in high-speed render farms, localized data center storage, and formal intellectual property protections.
4. Capital Access Deficit: Less than 8% of early-stage creative studios have secured institutional debt or equity financing, relying instead on family remittances and informal pooling.

"The intersection of storytelling and digital tooling is the highest-leverage economic engine for youth employment in the Horn," said Mustafe Mohamed, Executive Director of HIR. "This report offers clear policy recommendations for public regulators and institutional investors seeking to catalyze this momentum."

The complete 64-page analytical report is available for download at the HIR Research portal.""",
            "content_so": """Hargeysa, Somaliland — HIR Media iyo Innovation Hub waxay maanta si rasmi ah u faafiyeen Warbixinta Sanadlaha ah ee Dhaqaalaha Hal-abuurka iyo Kaabayaasha Dijitaalka ee Somaliland 2026.

Daraasaddan oo laga soo ururiyey in ka badan 450 goobood oo shaqo iyo aqoonyahanno madaxbannaan, waxay muujinaysaa sida internetka xawaaraha sarreeya iyo lacagaha moobaylka loogu adeegsado ay u kiciyeen ganacsiga hal-abuurka dhalinyarada.

Qodobada ugu muhiimsan:
1. Korodhka daawashada muuqaallada iyo dhagaysiga podcast-yada oo gaadhay 210%.
2. In ka badan 3,200 oo dhalinyaro ah oo shaqooyin caalami ah ka qabta khadka tooska ah.
3. Baahida loo qabo xarumo waaweyn oo lagu kaydiyo xogaha iyo ilaalinta xuquuqda daabacaadda.

Warbixinta oo dhammaystiran waxaa lagala soo degi karaa shabakadda cilmi-baadhista ee HIR.""",
            "featured_image": "news/featured/news_economy_report.jpg",
            "author_name": "HIR Research Unit",
            "reading_time_minutes": 6,
            "is_featured": True,
            "status": "published",
            "published_at": now - timedelta(days=12),
            "seo_title_en": "Somaliland Creative Economy & Digital Infrastructure Report 2026",
            "seo_description_en": "Annual ecosystem publication by HIR analyzing digital employment, broadband impact, and creative industries.",
        },
        {
            "title_en": "Deploying Solar-Powered IoT Telemetry for Pastoral Water Wells in Maroodi Jeex",
            "title_so": "Xalinta Caqabadaha Biyaha: Qalabka IoT ee Cadceedda ku Shaqeeya ee Gobolka Maroodi-jeex",
            "slug": "solar-iot-telemetry-pastoral-water-wells",
            "division": "hub",
            "category_en": "IoT & Hardware",
            "category_so": "Farsamada Qalabka",
            "excerpt_en": "HIR Innovation Hub engineers design and pilot modular micro-telemetry units delivering real-time borehole water levels and pump diagnostics to pastoralist communities via SMS alerts.",
            "excerpt_so": "Injineerada Xarunta HIR ayaa tijaabiyey qalab cusub oo sheegaya heerka biyaha ceelasha iyo caafimaadka matoorrada iyadoo fariin loogu dirayo dadka xoolo-dhaqatada ah.",
            "content_en": """Maroodi Jeex, Somaliland — In drought-prone rangelands, unexpected borehole failures can lead to catastrophic losses for pastoralist communities. To tackle this, a hardware engineering cohort at the HIR Innovation Hub has successfully deployed a pilot network of modular, solar-powered IoT telemetry sensors across 10 rural boreholes.

The sensors monitor water table depth, pump vibration signatures, and solar panel voltage in real-time. Crucially, because many borehole locations lack dependable 4G data coverage, the HIR engineering team built the system to transmit compressed telemetry bursts over standard 2G GSM SMS protocols.

"When a submersible pump begins vibrating abnormally, the system flags the mechanical stress days before catastrophic failure occurs," explained lead firmware engineer Ahmed Jama. "A simple automated SMS alert is dispatched to the village water committee and local maintenance technicians, allowing preventive service before water supplies are interrupted."

Pilot Results:
• 99.4% Uptime across 10 rural test sites over 90 consecutive days.
• Reduction of emergency maintenance downtime by 73%.
• Total telemetry module BOM (Bill of Materials) cost kept under $65 per station using off-the-shelf microcontrollers and rugged 3D-printed weather-sealed enclosures manufactured directly in the HIR Hub FabLab.

Phase 2 will scale the pilot to 50 additional boreholes in partnership with regional water development agencies.""",
            "content_so": """Maroodi Jeex, Somaliland — Si wax looga qabto dhibaatooyinka biyaha ee xoolo-dhaqatada xilliyada abaaraha, injineerrada Xarunta HIR waxay sameeyeen qalab ku shaqeeya tamarta qorraxda oo la soconaya xaaladda ceelasha biyaha.

Qalabkani wuxuu si toos ah u cabbiraa heerka biyaha iyo shaqada matoorka, isaga oo fariin qoraal ah (SMS) u diraya guddiga biyaha ee tuulada haddii wax cillad ahi soo baxdo.

Tijaabadii ugu horraysay oo lagu sameeyey 10 ceel waxay muujisay guul weyn, iyadoo la qorshaynayo in la gaadhsiiyo 50 ceel oo kale mustaqbalka dhow.""",
            "featured_image": "news/featured/news_solar_iot.jpg",
            "author_name": "Ahmed Jama",
            "reading_time_minutes": 4,
            "is_featured": False,
            "status": "published",
            "published_at": now - timedelta(days=18),
            "seo_title_en": "Solar-Powered IoT Telemetry for Pastoral Water Wells | HIR Hub",
            "seo_description_en": "HIR Hub engineers deploy solar-powered IoT sensors on rural boreholes to prevent water outages for pastoralist communities.",
        },
    ]

    for item in articles_data:
        article, created = NewsArticle.objects.update_or_create(
            slug=item["slug"],
            defaults=item
        )
        status_text = "Created" if created else "Updated"
        print(f"[{status_text}] ID {article.id}: {article.title_en}")

    print(f"Total News Articles now in DB: {NewsArticle.objects.count()}")

if __name__ == '__main__':
    seed_news()
