import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from apps.content.models import TeamMember

def seed_team():
    print("Seeding Team Members...")

    team_data = [
        {
            "name": "Mustafe Mohamed",
            "position_en": "Executive Director & Founder",
            "position_so": "Agaasimaha Guud & Aasaasaha",
            "division": "both",
            "bio_en": "Over 15 years leading media production, digital advocacy, and youth technology incubation initiatives in Somaliland and across the Horn of Africa.",
            "bio_so": "In ka badan 15 sano oo hoggaaminaya wax-soo-saarka warbaahinta, u doodista dijitaalka ah, iyo kobcinta hal-abuurka dhallinyarada.",
            "photo": "team/mustafe.jpg",
            "display_order": 1,
            "is_published": True,
        },
        {
            "name": "Khadra Ali",
            "position_en": "Head of Media & Production",
            "position_so": "Madaxa Qaybta Warbaahinta & Wax-soo-saarka",
            "division": "media",
            "bio_en": "Award-winning documentary filmmaker and broadcast producer specializing in Somali human-interest narratives, cultural archives, and field cinematography.",
            "bio_so": "Filimsameeye caan ah oo ku takhasustay filimada dukumentiga ah ee nolosha bulshada, kaydinta suugaanta, iyo duubista tayada sare leh.",
            "photo": "team/khadra.jpg",
            "display_order": 2,
            "is_published": True,
        },
        {
            "name": "Guled Abdi",
            "position_en": "Director of Technology & Innovation",
            "position_so": "Agaasimaha Tiknoolajiyada & Hal-abuurka",
            "division": "hub",
            "bio_en": "Software architect and IoT ecosystem pioneer spearheading startup incubation cohorts, hardware FabLab prototyping, and regional hackathons.",
            "bio_so": "Khubaro barnaamijyada kombiyuutarka iyo qalabka IoT ah oo maamula tababarrada shirkadaha cusub iyo goobaha hal-abuurka ee FabLab.",
            "photo": "team/guled.jpg",
            "display_order": 3,
            "is_published": True,
        },
        {
            "name": "Fadumo Hassan",
            "position_en": "Programs & Partnerships Lead",
            "position_so": "Madaxa Barnaamijyada & Bahwadaagta",
            "division": "both",
            "bio_en": "Oversees international donor coordination, venture mentorship pipelines, and institutional collaborations with UN agencies and academic universities.",
            "bio_so": "Waxay maamushaa xidhiidhka hay'adaha caalamiga ah, deeqaha horumarinta, iyo iskaashiga jaamacadaha gobolka.",
            "photo": "team/fadumo.jpg",
            "display_order": 4,
            "is_published": True,
        },
        {
            "name": "Ahmed Jama",
            "position_en": "Lead Hardware & Telemetry Engineer",
            "position_so": "Hoggaamiyaha Injineerrada Qalabka & IoT",
            "division": "hub",
            "bio_en": "Firmware specialist engineering low-power solar microcontrollers, rural SMS borehole telemetry, and distributed sensory grids.",
            "bio_so": "Injineer ku takhasusay qalabka ku shaqeeya cadceedda ee xogaha ceelasha biyaha iyo beeraha casriga ah.",
            "photo": "team/ahmed.jpg",
            "display_order": 5,
            "is_published": True,
        },
        {
            "name": "Idil Osman",
            "position_en": "Creative Director & Post-Production Lead",
            "position_so": "Agaasimaha Hal-abuurka & Habaynta Filimada",
            "division": "media",
            "bio_en": "Directs cinematic color science, acoustic mastering, motion graphics, and visual storytelling standards for broadcast productions.",
            "bio_so": "Waxay maamushaa habeynta midabka filimada, codka tayada sare leh, iyo naqshadaynta muuqaallada casriga ah.",
            "photo": "team/idil.jpg",
            "display_order": 6,
            "is_published": True,
        },
    ]

    for item in team_data:
        member, created = TeamMember.objects.update_or_create(
            name=item["name"],
            defaults=item
        )
        status_text = "Created" if created else "Updated"
        print(f"[{status_text}] ID {member.id}: {member.name} ({member.position_en})")

    print(f"Total Team Members now in DB: {TeamMember.objects.count()}")

if __name__ == '__main__':
    seed_team()
