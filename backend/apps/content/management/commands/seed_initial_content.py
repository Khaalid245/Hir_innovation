from django.core.management.base import BaseCommand
from django.utils import timezone
from apps.content.models import Page, PageSlugChoices
from apps.site_settings.models import SiteSettings
from apps.core.models import PublishableModel


class Command(BaseCommand):
    help = 'Seeds initial 11 website pages and default SiteSettings baseline.'

    def handle(self, *args, **options):
        self.stdout.write('Seeding initial 11 public sections...')

        pages_data = [
            {
                'slug': PageSlugChoices.HOME,
                'title_en': 'Home',
                'title_so': 'Bogga Hore',
                'subtitle_en': 'HIR Media & Innovation Hub',
                'subtitle_so': 'Xarunta Warbaahinta & Hal-abuurka ee HIR',
                'headline_en': 'Ideas deserve to be seen. Impact deserves to be built.',
                'headline_so': 'Fikraduhu waxay mudan yihiin in la arko. Saamayntuna waxay mudan tahay in la dhiso.',
                'description_en': 'One corporate institution uniting HIR Media and HIR Innovation Hub under a shared vision of storytelling, technology, and community development.',
                'description_so': 'Hal hayad oo mideysa HIR Media iyo HIR Innovation Hub oo leh aragti wadaag ah oo ku saabsan sheeko-sheegidda, tiknoolajiyada, iyo horumarinta bulshada.',
            },
            {
                'slug': PageSlugChoices.ABOUT_US,
                'title_en': 'About Us',
                'title_so': 'Nagu Saabsan',
                'subtitle_en': 'Institutional Heritage & Mission',
                'subtitle_so': 'Dhaxalka Hay’adda & Hadafka',
                'headline_en': 'A dual-division institution built for lasting creative and technological impact.',
                'headline_so': 'Hay’ad laba qaybood ka kooban oo loo dhisay saameyn hal-abuur iyo tiknoolajiyadeed oo waaraysa.',
                'description_en': 'Founded in 2015 in Hargeisa, Somaliland, HIR Media & Innovation Hub has grown into a premier creative and knowledge-sharing powerhouse.',
                'description_so': 'La aasaasay 2015 magaalada Hargeysa, Somaliland, HIR Media & Innovation Hub waxay noqotay awood weyn oo hal-abuur iyo wadaagga aqoonta ah.',
            },
            {
                'slug': PageSlugChoices.HIR_MEDIA,
                'title_en': 'HIR Media',
                'title_so': 'HIR Media',
                'subtitle_en': 'Visual Storytelling & Production',
                'subtitle_so': 'Sheeko-sheegid Muuqaal & Wax-soo-saar',
                'headline_en': 'The Power of Stories. The Impact of Media.',
                'headline_so': 'Awoodda Sheekooyinka. Saamaynta Warbaahinta.',
                'description_en': 'Cinematic documentary filmmaking, commercial productions, photography, event coverage, and digital media management.',
                'description_so': 'Filim sameynta dukumiintiyada shaleemada, xayeysiisyada ganacsiga, sawir-qaadista, tabinta dhacdooyinka, iyo maamulka warbaahinta dhijitaalka ah.',
            },
            {
                'slug': PageSlugChoices.INNOVATION_HUB,
                'title_en': 'HIR Innovation Hub',
                'title_so': 'HIR Innovation Hub',
                'subtitle_en': 'Technology, Knowledge & Training',
                'subtitle_so': 'Tiknoolajiyad, Aqoonta & Tababarka',
                'headline_en': 'Fostering the next generation of innovators, creators, and leaders.',
                'headline_so': 'Kobcinta jiilka xiga ee hal-abuurayaasha, farsamo-yaqaannada, iyo hoggaamiyeyaasha.',
                'description_en': 'Empowering communities through digital skills training, incubation programs, co-working facilities, and entrepreneurship bootcamps.',
                'description_so': 'Awood-siinta bulshada iyada oo loo marayo tababarka xirfadaha dhijitaalka ah, barnaamijyada kobcinta, iyo aqoon-is-weydaarsiyada ganacsiga.',
            },
            {
                'slug': PageSlugChoices.PROJECTS,
                'title_en': 'Our Projects',
                'title_so': 'Mashaariicdayada',
                'subtitle_en': 'Portfolio of Work',
                'subtitle_so': 'Shaybaarka Shaqada',
                'headline_en': 'Transformative productions and technological initiatives across the Horn of Africa.',
                'headline_so': 'Wax-soo-saar wax ka beddelay iyo hindiseyaal tiknoolajiyadeed oo Geeska Afrika oo dhan ah.',
                'description_en': 'Explore our featured media documentaries, creative commercial campaigns, and community training programs.',
                'description_so': 'Baadh dukumiintiyada warbaahinta, ololeyaasha xayeysiiska hal-abuurka leh, iyo barnaamijyada tababarka bulshada.',
            },
            {
                'slug': PageSlugChoices.NEWS,
                'title_en': 'News & Insights',
                'title_so': 'Wararka & Fikradaha',
                'subtitle_en': 'Perspectives & Updates',
                'subtitle_so': 'Aragtiyaha & Wararkii Ugu Dambeeyay',
                'headline_en': 'Stories from our team, industry analysis, and creative perspectives.',
                'headline_so': 'Sheekooyin ka socda kooxdayada, falanqaynta warshadaha, iyo aragtiyaha hal-abuurka leh.',
                'description_en': 'Stay informed on the latest productions, hub milestones, announcements, and thought leadership articles.',
                'description_so': 'La soco wax-soo-saarkii ugu dambeeyay, horumarka xarunta, ogeysiisyada, iyo qoraallada hoggaanka fikirka.',
            },
            {
                'slug': PageSlugChoices.GALLERY,
                'title_en': 'Gallery',
                'title_so': 'Bandhigga Sawirrada & Muuqaallada',
                'subtitle_en': 'Visual Showcase',
                'subtitle_so': 'Muuqaalka Sawirrada',
                'headline_en': 'A curated collection of cinematography stills, community moments, and production photography.',
                'headline_so': 'Xulasho sawirro shaleemo ah, waqtiyo bulsho, iyo sawir-qaadista wax-soo-saarka.',
                'description_en': 'Browse through categories capturing life, creative culture, and human stories.',
                'description_so': 'Baadh qaybaha qabanaya nolosha, dhaqanka hal-abuurka, iyo sheekooyinka aadanaha.',
            },
            {
                'slug': PageSlugChoices.EVENTS,
                'title_en': 'Events',
                'title_so': 'Munaasabadaha & Dhacdooyinka',
                'subtitle_en': 'Gatherings & Workshops',
                'subtitle_so': 'Kulamada & Aqoon-is-weydaarsiyada',
                'headline_en': 'Film screenings, technology showcases, masterclasses, and community meetups.',
                'headline_so': 'Bandhigyada filimada, bandhigyada tiknoolajiyada, xiisadaha gaarka ah, iyo kulamada bulshada.',
                'description_en': 'Discover upcoming interactive workshops and review past successful community events.',
                'description_so': 'Baro aqoon-is-weydaarsiyada soo socda oo dib u eeg munaasabadihii hore ee guuleystay.',
            },
            {
                'slug': PageSlugChoices.TEAM,
                'title_en': 'Our Team',
                'title_so': 'Kooxdayada',
                'subtitle_en': 'Creative & Technical Leadership',
                'subtitle_so': 'Hoggaanka Hal-abuurka & Farsamada',
                'headline_en': 'The directors, storytellers, technologists, and mentors behind HIR.',
                'headline_so': 'Agaasimayaasha, sheeko-yaqaannada, farsamo-yaqaannada, iyo tababarayaasha ka dambeeya HIR.',
                'description_en': 'Meet our multidisciplinary team driving media excellence and technology innovation in Somaliland.',
                'description_so': 'Baro kooxdayada kala duwan ee wada heerka sare ee warbaahinta iyo hal-abuurka tiknoolajiyada ee Somaliland.',
            },
            {
                'slug': PageSlugChoices.PARTNERS,
                'title_en': 'Partners',
                'title_so': 'Bah-wadaagta',
                'subtitle_en': 'Institutional Collaborations',
                'subtitle_so': 'Iskaashiga Hay’adaha',
                'headline_en': 'Trusted by international organizations, enterprise leaders, and public institutions.',
                'headline_so': 'Waxaa nagu aaminay hay’ado caalami ah, hoggaamiyeyaal ganacsi, iyo hay’ado dawladeed.',
                'description_en': 'We collaborate with partners committed to social storytelling, economic empowerment, and digital growth.',
                'description_so': 'Waxaan la shaqeynaa bah-wadaag u heellan sheeko-sheegidda bulshada, awood-siinta dhaqaalaha, iyo kobaca dhijitaalka ah.',
            },
            {
                'slug': PageSlugChoices.CONTACT,
                'title_en': 'Contact Us',
                'title_so': 'Nala Soo Xidhiidh',
                'subtitle_en': 'Start a Conversation',
                'subtitle_so': 'Bilow Wadahadal',
                'headline_en': 'We would love to hear from you. Let’s create something meaningful together.',
                'headline_so': 'Waxaan jeclaan lahayn inaan kaa maqalno. Aan si wadajir ah u abuurno wax macno leh.',
                'description_en': 'Reach out for production inquiries, partnerships, training program registrations, or general questions.',
                'description_so': 'Nala soo xidhiidh wixii su’aalo ah oo ku saabsan wax-soo-saarka, iskaashiga, diiwaangelinta tababarka, ama su’aalaha guud.',
            },
        ]

        for p_data in pages_data:
            page, created = Page.objects.get_or_create(
                slug=p_data['slug'],
                defaults={
                    **p_data,
                    'status': PublishableModel.Status.PUBLISHED,
                    'published_at': timezone.now(),
                    'seo_title_en': f"{p_data['title_en']} | HIR Media & Innovation Hub",
                    'seo_title_so': f"{p_data['title_so']} | HIR Media & Innovation Hub",
                    'seo_description_en': p_data['description_en'],
                    'seo_description_so': p_data['description_so'],
                }
            )
            state = 'Created' if created else 'Already exists'
            self.stdout.write(f" - Page '{page.slug}': {state}")

        self.stdout.write('Seeding global SiteSettings...')
        settings = SiteSettings.get_settings()
        settings.facebook_url = 'https://facebook.com/hirhub'
        settings.youtube_url = 'https://youtube.com/@hirhub'
        settings.instagram_url = 'https://instagram.com/hirhub'
        settings.tiktok_url = 'https://tiktok.com/@hirhub'
        settings.linkedin_url = 'https://linkedin.com/company/hirhub'
        settings.whatsapp_number = '+252634444444'
        settings.contact_email = 'info@hir.so'
        settings.phone_number = '+252 63 4444444'
        settings.address_en = 'Main Street, Hargeisa, Somaliland'
        settings.address_so = 'Jidka Weyn, Hargeysa, Somaliland'
        settings.notification_recipients = 'info@hir.so, management@hir.so'
        settings.save()

        self.stdout.write(self.style.SUCCESS('Successfully seeded all 11 pages and global settings.'))
