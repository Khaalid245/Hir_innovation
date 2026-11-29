import os
from PIL import Image, ImageDraw, ImageFont

def generate_logo(filename, acronym, full_name, bg_color, text_color, accent_color):
    width, height = 400, 200
    # Create image with smooth antialiased background
    img = Image.new("RGBA", (width, height), (255, 255, 255, 0))
    draw = ImageDraw.Draw(img)

    # Rounded card background
    card_bg = (255, 255, 255, 255)
    border_color = (230, 224, 212, 255)
    draw.rounded_rectangle([4, 4, width - 4, height - 4], radius=16, fill=card_bg, outline=border_color, width=2)

    # Colored top accent strip
    draw.rounded_rectangle([6, 6, width - 6, 14], radius=4, fill=accent_color)

    # Left circular or geometric insignia
    badge_x, badge_y, badge_r = 65, 105, 36
    draw.ellipse([badge_x - badge_r, badge_y - badge_r, badge_x + badge_r, badge_y + badge_r], fill=bg_color)
    
    # Try default font or fallback
    try:
        font_large = ImageFont.truetype("arial.ttf", 26)
        font_medium = ImageFont.truetype("arialbd.ttf", 20)
        font_small = ImageFont.truetype("arial.ttf", 13)
        font_badge = ImageFont.truetype("arialbd.ttf", 18)
    except:
        font_large = ImageFont.load_default()
        font_medium = ImageFont.load_default()
        font_small = ImageFont.load_default()
        font_badge = ImageFont.load_default()

    # Draw acronym in badge center
    badge_text = acronym[:4]
    bbox = draw.textbbox((0, 0), badge_text, font=font_badge)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((badge_x - tw / 2, badge_y - th / 2 - 2), badge_text, fill=(255, 255, 255, 255), font=font_badge)

    # Draw Partner Name & Subtitle on the right
    text_x = 125
    draw.text((text_x, 70), acronym, fill=text_color, font=font_medium)
    
    # Wrap full name if long
    words = full_name.split()
    line1 = " ".join(words[:3])
    line2 = " ".join(words[3:]) if len(words) > 3 else ""

    draw.text((text_x, 102), line1, fill=(100, 90, 80, 255), font=font_small)
    if line2:
        draw.text((text_x, 122), line2, fill=(120, 110, 100, 255), font=font_small)

    out_path = os.path.join("media", "partners", filename)
    img.save(out_path, "PNG")
    print(f"Generated logo: {out_path}")

def main():
    partners = [
        ("undp.png", "UNDP", "United Nations Development Programme", (0, 107, 182, 255), (0, 70, 130, 255), (0, 107, 182, 255)),
        ("sita.png", "SITA", "Somaliland Innovation & Tech Agency", (15, 76, 58, 255), (10, 50, 38, 255), (197, 160, 89, 255)),
        ("telesom.png", "TELESOM", "Telesom Foundation & Telecom", (230, 81, 0, 255), (180, 60, 0, 255), (255, 152, 0, 255)),
        ("uoh.png", "UoH", "University of Hargeisa Academic Hub", (24, 43, 73, 255), (15, 30, 55, 255), (218, 165, 32, 255)),
        ("dahabshiil.png", "DAHABSHIIL", "Dahabshiil & eDahab Financial", (204, 0, 0, 255), (160, 0, 0, 255), (255, 204, 0, 255)),
        ("mo_info.png", "MOINFO", "Ministry of Information Somaliland", (44, 62, 80, 255), (30, 45, 60, 255), (46, 204, 113, 255)),
        ("berbera_port.png", "BERBERA", "Berbera Economic & Maritime Authority", (0, 128, 128, 255), (0, 90, 90, 255), (0, 180, 180, 255)),
        ("chamber.png", "SCCI", "Somaliland Chamber of Commerce", (85, 55, 120, 255), (60, 40, 90, 255), (212, 175, 55, 255)),
    ]

    for filename, acr, full, bg, txt, acc in partners:
        generate_logo(filename, acr, full, bg, txt, acc)

if __name__ == "__main__":
    main()
