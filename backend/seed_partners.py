import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from apps.content.models import Partner

def seed_partners():
    print("Seeding Partner Organizations...")

    partners_data = [
        {
            "name": "UNDP Somaliland",
            "category_en": "International Development & UN",
            "category_so": "Horumarinta Caalamiga & Qaramada Midoobay",
            "logo": "partners/undp.png",
            "website_url": "https://www.undp.org/somalia",
            "description_en": "Key multilateral partner collaborating on youth employment initiatives, media advocacy grants, and startup accelerator funding across Somaliland.",
            "description_so": "Bahwadaag muhiim ah oo ka shaqeysa shaqo-abuurka dhallinyarada, deeqaha saxaafadda, iyo maalgelinta ganacsiyada cusub ee Somaliland.",
            "alt_text_en": "UNDP Somaliland official partner logo",
            "alt_text_so": "Astaanta rasmiga ah ee UNDP Somaliland",
            "display_order": 1,
            "is_featured": True,
            "is_published": True,
        },
        {
            "name": "Somaliland Innovation & Tech Agency (SITA)",
            "category_en": "Government & Public Policy",
            "category_so": "Hay'adaha Dawladda & Siyaasadda",
            "logo": "partners/sita.png",
            "website_url": "https://somalilandgov.net",
            "description_en": "National government counterpart for institutional tech accreditation, regulatory sandboxes, and national digital infrastructure standards.",
            "description_so": "Hay'adda dawladda u qaabilsan aqoonsiga farsamada casriga ah, xeerarka hal-abuurka, iyo kaabayaasha dijitaalka qaranka.",
            "alt_text_en": "Somaliland Innovation & Tech Agency logo",
            "alt_text_so": "Astaanta Hay'adda Farsamada Somaliland",
            "display_order": 2,
            "is_featured": True,
            "is_published": True,
        },
        {
            "name": "Telesom Foundation",
            "category_en": "Telecom & Connectivity",
            "category_so": "Isgaadhsiinta & Khadka Tooska ah",
            "logo": "partners/telesom.png",
            "website_url": "https://www.telesom.com",
            "description_en": "Corporate foundation providing high-speed optical fiber connectivity, cloud infrastructure, and co-sponsorship of the annual youth hackathons.",
            "description_so": "Hay'adda Telesom oo bixisa khadka internet-ka fiber-ka ee xawaaraha sarreeya iyo taageerada tartannada farsamada dhallinyarada.",
            "alt_text_en": "Telesom Foundation corporate partnership logo",
            "alt_text_so": "Astaanta Hay'adda Telesom",
            "display_order": 3,
            "is_featured": True,
            "is_published": True,
        },
        {
            "name": "University of Hargeisa (UoH)",
            "category_en": "Higher Education & Research",
            "category_so": "Jaamacadaha & Cilmi-baadhista",
            "logo": "partners/uoh.png",
            "website_url": "https://www.uoh.edu.so",
            "description_en": "Premier academic partner facilitating student engineering internships, joint media research publications, and joint AI curriculum development.",
            "description_so": "Jaamacadda Hargeysa oo bixisa tababarrada ardayda injineernimada, cilmi-baadhista wadajirka ah, iyo manhajka AI.",
            "alt_text_en": "University of Hargeisa academic crest",
            "alt_text_so": "Astaanta Jaamacadda Hargeysa",
            "display_order": 4,
            "is_featured": True,
            "is_published": True,
        },
        {
            "name": "Dahabshiil Group & eDahab",
            "category_en": "Fintech & Private Sector",
            "category_so": "Farsamada Maaliyadda & Ganacsiga Gaarka ah",
            "logo": "partners/dahabshiil.png",
            "website_url": "https://www.dahabshiil.com",
            "description_en": "Pioneering remittance and mobile fintech corporation providing venture sponsorship, merchant API integration, and fintech cohort mentorship.",
            "description_so": "Shirkadda Dahabshiil oo bixisa maalgelinta ganacsiyada cusub, isku xidhka lacagaha dijitaalka ah, iyo hagitaan ganacsi.",
            "alt_text_en": "Dahabshiil Group financial partner insignia",
            "alt_text_so": "Astaanta Shirkadda Dahabshiil",
            "display_order": 5,
            "is_featured": True,
            "is_published": True,
        },
        {
            "name": "Ministry of Information & National Guidance",
            "category_en": "Government & Public Policy",
            "category_so": "Hay'adaha Dawladda & Siyaasadda",
            "logo": "partners/mo_info.png",
            "website_url": "https://information.govsomaliland.org",
            "description_en": "Institutional partner for broadcasting regulation, national archive preservation, and cultural storytelling co-productions.",
            "description_so": "Wasaaradda Warfaafinta oo iskaashi la leh kaydinta taariikhda qaranka, baahinta macluumaadka, iyo dukumentiyada hiddaha.",
            "alt_text_en": "Ministry of Information national emblem",
            "alt_text_so": "Astaanta Wasaaradda Warfaafinta",
            "display_order": 6,
            "is_featured": True,
            "is_published": True,
        },
        {
            "name": "Berbera Economic & Port Logistics Authority",
            "category_en": "Maritime & Infrastructure",
            "category_so": "Dekedaha & Kaabayaasha Dhaqaalaha",
            "logo": "partners/berbera_port.png",
            "website_url": "https://berberaport.org",
            "description_en": "Strategic infrastructure partner supporting supply-chain IoT prototyping and maritime commercial media documentation.",
            "description_so": "Bahwadaag istiraatiiji ah oo taageera farsamada IoT ee dekedda Berbera iyo diiwaangelinta dhaqaalaha badda.",
            "alt_text_en": "Berbera Port Authority emblem",
            "alt_text_so": "Astaanta Dekedda Berbera",
            "display_order": 7,
            "is_featured": False,
            "is_published": True,
        },
        {
            "name": "Somaliland Chamber of Commerce, Industry & Agriculture",
            "category_en": "Industry & Private Sector",
            "category_so": "Rugta Ganacsiga & Warshadaha",
            "logo": "partners/chamber.png",
            "website_url": "https://somalilandchamber.com",
            "description_en": "Apex private sector alliance linking incubated startups with established commercial enterprises, trade expos, and export markets.",
            "description_so": "Rugta Ganacsiga oo isku xidha ganacsiyada cusub ee la soo saaro iyo shirkadaha waaweyn ee dalka iyo suuqyada caalamka.",
            "alt_text_en": "Somaliland Chamber of Commerce crest",
            "alt_text_so": "Astaanta Rugta Ganacsiga Somaliland",
            "display_order": 8,
            "is_featured": True,
            "is_published": True,
        },
    ]

    for item in partners_data:
        partner, created = Partner.objects.update_or_create(
            name=item["name"],
            defaults=item
        )
        status_text = "Created" if created else "Updated"
        print(f"[{status_text}] ID {partner.id}: {partner.name} ({partner.category_en})")

    print(f"Total Partner Organizations now in DB: {Partner.objects.count()}")

if __name__ == '__main__':
    seed_partners()
