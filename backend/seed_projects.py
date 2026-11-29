import os
import django
from django.utils import timezone
from datetime import date

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from apps.content.models import Project, ProjectMedia

def seed_projects():
    print("Seeding Projects and Project Media...")
    now = timezone.now()

    projects_data = [
        {
            "title_en": "Somaliland Cultural Heritage & Oral Traditions Documentary",
            "title_so": "Diiwaangelinta Gabayada iyo Hiddaha Soomaalida",
            "slug": "somaliland-cultural-heritage-documentary",
            "division": "media",
            "client_en": "UNDP Somaliland & Ministry of Information",
            "client_so": "UNDP Somaliland & Wasaaradda Warfaafinta",
            "category_en": "Feature Documentary",
            "category_so": "Filim Dukumenti ah",
            "summary_en": "A 45-minute broadcast documentary capturing master poets, acoustic oral traditions, and nomadic resilience across Somaliland regions in cinema 4K format.",
            "summary_so": "Filim 45 daqiiqo ah oo tayadiisu tahay 4K oo lagu kaydinayo maansada, suugaanta iyo hiddaha odayaasha reer Somaliland.",
            "description_en": """Commissioned by UNDP Somaliland in close collaboration with the Ministry of Information, this 45-minute broadcast documentary captured the stories of legendary master poets and traditional nomadic storytellers across Togdheer, Sanaag, Sahil, and Maroodi Jeex.

Filmed entirely in uncompressed cinema-grade 4K, the production team deployed cinema camera rigs, wireless lavalier acoustic arrays, and field audio restoration suites to preserve the authentic rhythm, cadence, and metaphorical nuances of classical Somali oral verse.

Key Execution Milestones:
• 4K Cinema Field Production: Over 120 hours of archival footage recorded across 14 remote nomadic settlements.
• Multilingual Subtitling & Transcription: Complete poetic metrics cataloged and translated into standard English and Somali.
• National Broadcast Distribution: Premiered on national television and archived into regional university historical repositories.""",
            "description_so": """Filimkan waxaa iska kaashaday hay'adda UNDP Somaliland iyo Wasaaradda Warfaafinta, iyadoo lagu duubay qalabka ugu casrisan ee 4K si loo badbaadiyo gabayada iyo hiddaha qaaliga ah ee Soomaaliyeed.

Kooxda HIR Media waxay booqdeen gobollada dalka oo dhan, iyagoo wareystay abwaanno iyo odayaal dhaqameed caan ah si kayd loogu sameeyo jiilasha soo socda.""",
            "cover_image": "projects/covers/project_heritage.jpg",
            "video_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            "is_featured": True,
            "completion_date": date(2026, 1, 15),
            "status": "published",
            "published_at": now,
            "seo_title_en": "Somaliland Cultural Heritage Documentary | HIR Media",
            "seo_description_en": "Broadcast documentary documenting Somali oral poetry and cultural heritage in 4K format.",
            "media": [
                {
                    "media_type": "image",
                    "image": "projects/gallery/project_media_1.jpg",
                    "caption_en": "Behind the scenes recording nomadic elder recitations in Togdheer.",
                    "caption_so": "Sawirka duubista maansada odayaasha gobolka Togdheer.",
                    "display_order": 1,
                },
                {
                    "media_type": "image",
                    "image": "projects/gallery/project_media_2.jpg",
                    "caption_en": "Field cinematography setup using prime cinema lenses.",
                    "caption_so": "Qalabka casriga ah ee wax-duubista goobta shaqada.",
                    "display_order": 2,
                },
                {
                    "media_type": "image",
                    "image": "projects/gallery/project_media_3.jpg",
                    "caption_en": "Color grading and sound restoration session at HIR Studios Hargeisa.",
                    "caption_so": "Habeynta midabka iyo codka ee istuudiyaha HIR Hargeysa.",
                    "display_order": 3,
                },
            ]
        },
        {
            "title_en": "Rural IoT Telemetry & Agritech Sensor Grid",
            "title_so": "Qalabka IoT ee Xogaha Beeraha & Ceelasha Reer-guuraaga",
            "slug": "rural-iot-telemetry-agritech-grid",
            "division": "hub",
            "client_en": "Somaliland Innovation & Tech Agency (SITA)",
            "client_so": "Hay'adda Farsamada Somaliland (SITA)",
            "category_en": "Hardware & IoT Prototyping",
            "category_so": "Farsamada Qalabka IoT",
            "summary_en": "Engineering and deploying 50 solar-powered soil moisture and borehole telemetry stations communicating over 2G GSM SMS to prevent water outages.",
            "summary_so": "Samaynta iyo tijaabinta 50 qalab oo ku shaqeeya cadceedda oo cabbira heerka biyaha ceelasha iyo qoyaanka carada iyadoo SMS loo dirayo xoolo-dhaqatada.",
            "description_en": """Developed at the HIR Innovation Hub FabLab, this hardware initiative solved critical telemetry communication challenges across arid rangelands lacking stable 3G/4G broadband.

Engineers designed custom microcontroller PCBs sealed in weatherproof IP67 3D-printed enclosures. Each telemetry unit continuously reads ultrasonic water table depth sensors and pump vibration transducers, dispatching structured telemetry bursts via standard 2G GSM SMS directly to regional water management dashboards.

Key Technical Outcomes:
• 99.4% Uptime across 50 rural borehole testing sites over a 90-day pilot.
• Automated SMS Alerts: Dispatched directly to village committees before mechanical pump failure occurs.
• Ultra-Low Hardware BOM: Total unit bill-of-materials kept below $65 using off-the-shelf components.""",
            "description_so": """Injineerrada Xarunta HIR waxay dhisay qalab cusub oo ku shaqeeya tamarta qorraxda oo la soconaya caafimaadka matoorrada iyo heerka biyaha ceelasha miyiga.

Qalabkani wuxuu fariin qoraal ah (SMS) u soo diraa guddiyada tuulooyinka haddii ceelku xumaado ama biyuhu yaraadaan.""",
            "cover_image": "projects/covers/project_telemetry.jpg",
            "video_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            "is_featured": True,
            "completion_date": date(2026, 2, 10),
            "status": "published",
            "published_at": now,
            "seo_title_en": "Rural IoT Telemetry & Agritech Sensor Grid | HIR Hub",
            "seo_description_en": "Solar-powered IoT sensors monitoring rural boreholes and soil moisture across Somaliland.",
            "media": [
                {
                    "media_type": "image",
                    "image": "projects/gallery/project_media_4.jpg",
                    "caption_en": "Soldering micro-sensor PCBs in the HIR Hardware FabLab.",
                    "caption_so": "Isku-xidhka qalabka korontada ee xarunta HIR FabLab.",
                    "display_order": 1,
                },
                {
                    "media_type": "image",
                    "image": "projects/gallery/project_media_5.jpg",
                    "caption_en": "Field testing solar GSM transmitter station at rural borehole.",
                    "caption_so": "Tijaabada qalabka ceelka biyaha ee miyiga.",
                    "display_order": 2,
                },
            ]
        },
        {
            "title_en": "Creative Economy 2026: Youth Voices Docuseries",
            "title_so": "Dhaqaalaha Hal-abuurka: Taxanaha Codadka Dhallinyarada",
            "slug": "creative-economy-youth-voices-docuseries",
            "division": "media",
            "client_en": "Telesom Foundation",
            "client_so": "Hay'adda Telesom",
            "category_en": "Broadcast Docuseries",
            "category_so": "Taxane Muuqaal ah",
            "summary_en": "Six-part cinematic mini-series profiling young animators, software engineers, and digital entrepreneurs driving economic diversification in Somaliland.",
            "summary_so": "Taxane 6 qaybood ah oo lagu soo bandhigayo dhallinyarada hal-abuurka leh ee dalka ka shaqeeya dhinacyada animashanka, barnaamijyada kombiyuutarka, iyo ganacsiga dijitaalka ah.",
            "description_en": """A multi-episode cinematic documentary series commissioned by the Telesom Foundation exploring the rapid digitization of Somaliland's youth workforce.

Over six 20-minute episodes, the production spotlights freelance illustrators, AI researchers, podcast creators, and delivery platform founders navigating market access and creative autonomy in the Horn of Africa.

Key Distribution Results:
• Over 450,000 views across digital video streaming channels in the first 30 days.
• Screened at regional youth employment forums and academic campuses in Hargeisa and Borama.""",
            "description_so": """Barnaamijkan muuqaalka ah wuxuu dhiirrigelinayaa dhallinyarada reer Somaliland ee ku shaqaysta xirfadaha casriga ah ee dijitaalka ah.""",
            "cover_image": "projects/covers/project_youth_doc.jpg",
            "video_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            "is_featured": True,
            "completion_date": date(2025, 11, 20),
            "status": "published",
            "published_at": now,
            "seo_title_en": "Creative Economy Docuseries | HIR Media",
            "seo_description_en": "Docuseries profiling young digital creatives and innovators across Somaliland.",
            "media": []
        },
        {
            "title_en": "Offline-First Health Informatics & Tele-Clinic Gateway",
            "title_so": "Xogaha Caafimaadka ee Khadka La'aanta Shaqeeya",
            "slug": "offline-first-health-informatics-gateway",
            "division": "hub",
            "client_en": "University of Hargeisa & Regional Clinics",
            "client_so": "Jaamacadda Hargeysa & Rugaha Caafimaadka",
            "category_en": "Digital Public Infrastructure",
            "category_so": "Kaabayaasha Dijitaalka ah",
            "summary_en": "Decentralized electronic medical records and immunization telemetry software built to operate without active internet connection and sync on demand.",
            "summary_so": "Nidaam dijitaal ah oo loogu talagalay diiwaangelinta bukaanada iyo tallaalka carruurta oo shaqaynaya xitaa marka internet-ku maqan yahay.",
            "description_en": """Developed by a joint research cohort between HIR Innovation Hub and University of Hargeisa medical software fellows.

The system utilizes local P2P SQLite synchronization over Bluetooth mesh and local Wi-Fi hotspots, allowing rural nurses to enter clinical consultations, patient histories, and vaccination logs on rugged tablets without requiring active cloud connectivity. Once a vehicle or worker returns to an area with cellular signal, the encrypted database synchronizes automatically.""",
            "description_so": """Nidaamkan waxaa sameeyey ardayda iyo khubarada HIR si loo caawiyo rugaha caafimaadka ee ku yaalla miyiga iyo deegaannada aan lahayn internet joogto ah.""",
            "cover_image": "projects/covers/project_health_app.jpg",
            "video_url": "",
            "is_featured": False,
            "completion_date": date(2025, 10, 5),
            "status": "published",
            "published_at": now,
            "seo_title_en": "Offline-First Health Informatics Gateway | HIR Hub",
            "seo_description_en": "Decentralized electronic medical records system for rural Somaliland health clinics.",
            "media": []
        },
        {
            "title_en": "HIR Media Production & Prototyping Campus Buildout",
            "title_so": "Dhismaha Xarunta Dhexe ee HIR Media & Innovation Hub",
            "slug": "hir-media-production-prototyping-campus",
            "division": "both",
            "client_en": "HIR Institutional Consortium",
            "client_so": "Isbahaysiga Hay'adda HIR",
            "category_en": "Creative Infrastructure",
            "category_so": "Dhismaha Xarumaha Hal-abuurka",
            "summary_en": "Establishment of Somaliland's premier integrated media soundstage, 4K color suites, FabLab hardware prototyping workshop, and venture incubation campus.",
            "summary_so": "Dhismaha xarunta ugu weyn ee hal-abuurka ee Hargeysa oo ka kooban istuudiyayaal casri ah, qolalka midabaynta filimada, iyo goobaha tijaabada qalabka.",
            "description_en": """The flagship infrastructural project that brought together HIR Media and the HIR Innovation Hub under a unified multi-disciplinary facility in central Hargeisa.

The campus houses a 120-seat auditorium for tech summits and masterclasses, an acoustic soundstage with green-screen cyclorama, three post-production color-grading and Foley sound booths, and a hardware prototyping workshop equipped with multi-axis CNC routers and 3D printers.""",
            "description_so": """Xaruntan cusub waxay hoy u tahay dhammaan barnaamijyada tababarrada, duubista filimada, iyo kobcinta shirkadaha cusub ee dalka.""",
            "cover_image": "projects/covers/project_complex.jpg",
            "video_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            "is_featured": True,
            "completion_date": date(2025, 8, 30),
            "status": "published",
            "published_at": now,
            "seo_title_en": "HIR Innovation Complex Buildout | Hargeisa",
            "seo_description_en": "Flagship creative soundstage and technology incubation campus in central Hargeisa.",
            "media": []
        },
    ]

    for item in projects_data:
        media_list = item.pop("media", [])
        project, created = Project.objects.update_or_create(
            slug=item["slug"],
            defaults=item
        )
        status_text = "Created" if created else "Updated"
        print(f"[{status_text}] ID {project.id}: {project.title_en} ({project.division})")

        # Seed inline ProjectMedia
        for m in media_list:
            ProjectMedia.objects.update_or_create(
                project=project,
                display_order=m["display_order"],
                defaults=m
            )

    print(f"Total Projects in DB: {Project.objects.count()}")
    print(f"Total Project Media Items in DB: {ProjectMedia.objects.count()}")

if __name__ == '__main__':
    seed_projects()
