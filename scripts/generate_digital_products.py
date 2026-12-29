#!/usr/bin/env python3
"""
Generate the 3 downloadable digital PDF product bundles for Bennie the Cat Media Co.
Outputs private, print-ready PDFs into netlify/functions/downloads/ for Stripe-verified delivery:
  1. bennie-printable-activity-bundle.pdf   (prod_VtaLNPJ2QkJXmo)
  2. bennie-digital-coloring-story-book.pdf (prod_VtaL9ejSFT2Qic)
  3. bennie-interactive-learning-pack.pdf   (prod_VtaLB42jIuy3YF)
"""
import json
import os
import subprocess
import sys
import textwrap
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

REPO_ROOT = Path(__file__).resolve().parent.parent
ART_DIR = REPO_ROOT / "apps" / "web" / "public" / "art"
OUT_DIR = REPO_ROOT / "netlify" / "functions" / "downloads"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# 8.5 x 11 in at 130 DPI for crisp printables with compact PDF size
W, H = 1105, 1430

PARCHMENT = (255, 250, 237)
CREAM = (252, 243, 214)
GOLD_BORDER = (212, 169, 98)
ESPRESSO = (61, 40, 23)
COCOA = (108, 79, 55)
TERRACOTTA = (200, 86, 40)
SKY = (74, 144, 194)
SAGE = (63, 122, 92)
WHITE = (255, 255, 255)


def load_font(size: int, bold: bool = False):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


FONT_TITLE = load_font(44, bold=True)
FONT_H2 = load_font(30, bold=True)
FONT_H3 = load_font(22, bold=True)
FONT_BODY = load_font(20, bold=False)
FONT_SMALL = load_font(16, bold=False)
FONT_BADGE = load_font(17, bold=True)


def new_page(badge: str, title: str, subtitle: str, page_num: int, total_pages: int):
    img = Image.new("RGB", (W, H), PARCHMENT)
    draw = ImageDraw.Draw(img)
    # Outer parchment frame
    draw.rounded_rectangle([32, 32, W - 32, H - 32], radius=28, fill=PARCHMENT, outline=GOLD_BORDER, width=4)
    draw.rounded_rectangle([46, 46, W - 46, H - 46], radius=22, outline=(235, 211, 166), width=2)

    # Top badge pill
    draw.rounded_rectangle([72, 68, 430, 108], radius=20, fill=CREAM, outline=GOLD_BORDER, width=2)
    draw.text((92, 78), badge.upper(), fill=TERRACOTTA, font=FONT_BADGE)

    # Title & subtitle
    draw.text((72, 126), title, fill=ESPRESSO, font=FONT_TITLE)
    y = 186
    for line in textwrap.wrap(subtitle, width=74):
        draw.text((72, y), line, fill=COCOA, font=FONT_BODY)
        y += 28

    # Footer
    draw.line([(72, H - 90), (W - 72, H - 90)], fill=(230, 206, 160), width=2)
    draw.text(
        (72, H - 76),
        "Bennie the Cat Media Co. · Created by Josie M. Morris · Whiskerly Woods Canon",
        fill=COCOA,
        font=FONT_SMALL,
    )
    draw.text((W - 180, H - 76), f"Page {page_num} of {total_pages}", fill=ESPRESSO, font=FONT_SMALL)
    return img, draw, y + 18


def paste_art(page: Image.Image, filename: str, box: tuple[int, int, int, int]):
    path = ART_DIR / filename
    if not path.exists():
        return
    art = Image.open(path).convert("RGB")
    x0, y0, x1, y1 = box
    bw, bh = x1 - x0, y1 - y0
    art_ratio = art.width / art.height
    box_ratio = bw / bh
    if art_ratio > box_ratio:
        new_w = int(art.height * box_ratio)
        left = (art.width - new_w) // 2
        art = art.crop((left, 0, left + new_w, art.height))
    else:
        new_h = int(art.width / box_ratio)
        top = (art.height - new_h) // 2
        art = art.crop((0, top, art.width, top + new_h))
    art = art.resize((bw, bh), Image.Resampling.LANCZOS)
    page.paste(art, (x0, y0))
    draw = ImageDraw.Draw(page)
    draw.rectangle([x0, y0, x1, y1], outline=GOLD_BORDER, width=3)


def draw_wrapped(draw: ImageDraw.ImageDraw, text: str, x: int, y: int, width_chars: int, font, fill, line_h: int = 28):
    for line in textwrap.wrap(text, width=width_chars):
        draw.text((x, y), line, fill=fill, font=font)
        y += line_h
    return y


def save_pdf(pages: list[Image.Image], out_path: Path):
    rgb_pages = [p.convert("RGB") for p in pages]
    rgb_pages[0].save(out_path, "PDF", resolution=130.0, save_all=True, append_images=rgb_pages[1:], quality=82)
    print(f"WROTE {out_path.name} ({len(rgb_pages)} pages, {out_path.stat().st_size // 1024} KB)")


def load_canon_data():
    node_script = (
        "import { ALL_LOCATIONS, BOOK_REGISTRY_250 } from './packages/canon/src/index.ts';"
        "console.log(JSON.stringify({"
        "locations: ALL_LOCATIONS.map(l => ({ id: l.id, name: l.name, x: l.coords.x, y: l.coords.y })),"
        "v1Books: BOOK_REGISTRY_250.slice(0, 10).map(b => ({ num: String(b.bookNumber).padStart(3, '0'), title: b.title }))"
        "}));"
    )
    proc = subprocess.run(
        ["npx", "tsx", "-e", node_script],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(proc.stdout)


def build_printable_activity_bundle():
    pages = []
    total = 8
    canon_data = load_canon_data()
    canon_locations = canon_data["locations"]
    v1_books = canon_data["v1Books"]

    # Page 1: Cover
    p, d, y = new_page("Printable Activity Bundle", "Bennie's Activity Bundle", "52-landmark story map, feelings chart, character cards, sight-word flashcards, passport & bookplate.", 1, total)
    paste_art(p, "bennie-rainbow-mural.jpg", (72, y + 10, W - 72, y + 540))
    d.rounded_rectangle([72, y + 570, W - 72, y + 860], radius=20, fill=CREAM, outline=GOLD_BORDER, width=2)
    d.text((100, y + 590), "What's Inside Your 8-Page Printable Pack:", fill=ESPRESSO, font=FONT_H2)
    bullets = [
        "1. Official 52-Landmark Whiskerly Woods Map (All LOC-001 to LOC-052 Canon Places)",
        "2. Bennie's Magical Blue Bow Feelings Check-In & 4-4-4 Calm Breathing Chart",
        "3. Meet Bennie, Her 4 Siblings & Animal Friends Cut-Out Character Cards",
        "4. Cut-Out Early-Reader Sight-Word Flashcards (16 Whiskerly Woods Words)",
        "5. Young Reader Passport (Volume 1 Reading Log & Stamp Tracker)",
        "6. 'This Book Belongs To' Keepsake Bookplate & 3 Cut-Out Reading Bookmarks",
        "7. Draw Your Own Whiskerly Woods Adventure Coloring Page",
    ]
    by = y + 634
    for b in bullets:
        d.text((100, by), b, fill=COCOA, font=FONT_SMALL)
        by += 28
    pages.append(p)

    # Page 2: Official 52-Landmark Whiskerly Woods Story Map (loaded directly from @bennie/canon)
    p, d, y = new_page("Whiskerly Woods Atlas", "52-Landmark Story Map", "All 52 fixed Whiskerly Woods canon locations (LOC-001 through LOC-052) plotted from the World Bible!", 2, total)
    mx0, my0, mx1, my1 = 72, y + 6, W - 72, y + 486
    d.rounded_rectangle([mx0, my0, mx1, my1], radius=20, fill=CREAM, outline=GOLD_BORDER, width=3)
    mw, mh = (mx1 - mx0 - 60), (my1 - my0 - 60)
    # Pass 1: Plot all 52 fixed canon coordinates (World Atlas viewBox 0 0 1200 800)
    key_labels = []
    for idx, loc in enumerate(canon_locations, 1):
        px = mx0 + 30 + int((max(0, min(1200, loc["x"])) / 1200.0) * mw)
        py = my0 + 30 + int((max(0, min(800, loc["y"])) / 800.0) * mh)
        is_key = loc["id"] in ("LOC-001", "LOC-004", "LOC-007", "LOC-016")
        r = 10 if is_key else 6
        d.ellipse([px - r, py - r, px + r, py + r], fill=TERRACOTTA if loc["id"] == "LOC-001" else (SKY if is_key else SAGE), outline=WHITE, width=2)
        if is_key:
            key_labels.append((px, py, f"{loc['id']} {loc['name'][:18]}"))
    # Pass 2: Draw key landmark labels on top of all pins with crisp pill backgrounds
    for px, py, lbl in key_labels:
        bbox = d.textbbox((0, 0), lbl, font=FONT_SMALL)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        lx = min(px + 13, mx1 - tw - 16)
        ly = max(my0 + 8, min(py - th // 2, my1 - th - 12))
        d.rounded_rectangle([lx - 6, ly - 3, lx + tw + 6, ly + th + 4], radius=6, fill=WHITE, outline=GOLD_BORDER, width=1)
        d.text((lx, ly), lbl, fill=ESPRESSO, font=FONT_SMALL)
    # Compact 3-column numbered legend of all 52 official canon landmarks
    d.text((72, my1 + 14), "Official 52-Location Canon Directory (LOC-001 to LOC-052):", fill=ESPRESSO, font=FONT_H3)
    tiny_font = load_font(12, bold=False)
    ly0 = my1 + 44
    cols = 3
    per_col = (len(canon_locations) + cols - 1) // cols
    for idx, loc in enumerate(canon_locations):
        c = idx // per_col
        r = idx % per_col
        lx = 72 + c * 322
        ly = ly0 + r * 20
        d.text((lx, ly), f"{loc['id']} {loc['name'][:26]}", fill=COCOA, font=tiny_font)
    pages.append(p)

    # Page 3: Magical Blue Bow Feelings & Breathing Chart
    p, d, y = new_page("Emotional Learning", "Bennie's Blue Bow Feelings", "Point to how your heart feels today, then practice Bennie's gentle 4-4-4 calm breathing!", 3, total)
    feelings = [
        ("Joyful", "Bow sparkles bright sky-blue", "My heart is warm and ready to share kindness!"),
        ("Curious", "Bow tilts upward with tiny stars", "I love asking gentle questions and exploring."),
        ("Wiggly / Excited", "Bow flutters like butterfly wings", "I can pause, smile, and use gentle paws."),
        ("Shy / Quiet", "Bow glows soft cozy lavender-blue", "It is okay to take my time and speak softly."),
        ("Worried", "Bow shimmers softly to remind me to breathe", "I am safe, loved, and never alone."),
        ("Proud & Brave", "Bow shines golden-blue", "I tried my best and kept going step by step!"),
    ]
    cy = y + 10
    for i, (name, bow, aff) in enumerate(feelings):
        col = i % 2
        row = i // 2
        x0 = 72 + col * 490
        y0 = cy + row * 185
        d.rounded_rectangle([x0, y0, x0 + 465, y0 + 165], radius=18, fill=WHITE, outline=GOLD_BORDER, width=2)
        d.text((x0 + 20, y0 + 18), name, fill=TERRACOTTA, font=FONT_H3)
        d.text((x0 + 20, y0 + 52), bow, fill=SKY, font=FONT_SMALL)
        draw_wrapped(d, f'"{aff}"', x0 + 20, y0 + 82, 38, FONT_BODY, ESPRESSO, 24)
    d.rounded_rectangle([72, cy + 575, W - 72, cy + 790], radius=20, fill=CREAM, outline=SKY, width=3)
    d.text((100, cy + 600), "Bennie's 4-4-4 Calm Breathing Steps:", fill=ESPRESSO, font=FONT_H2)
    d.text((100, cy + 650), "1. Breathe IN slowly like smelling warm honey-gold flowers (count 1 - 2 - 3 - 4).", fill=COCOA, font=FONT_BODY)
    d.text((100, cy + 690), "2. HOLD gently like holding a tiny glowing firefly (count 1 - 2 - 3 - 4).", fill=COCOA, font=FONT_BODY)
    d.text((100, cy + 730), "3. Breathe OUT softly like floating a dandelion puff (count 1 - 2 - 3 - 4).", fill=COCOA, font=FONT_BODY)
    pages.append(p)

    # Page 4: Character Flashcards
    p, d, y = new_page("Character Cut-Out Cards", "Bennie, Siblings & Friends", "Cut along the frames to play story matching, puppet theater, or reading games!", 4, total)
    chars = [
        ("Bennie the Cat", "Heroine · Black tuxedo cat with sparkly sky-blue bow & gold pendant."),
        ("Brucie", "Sibling · Gentle helper who loves cozy indoor forts and kind ideas."),
        ("Bear", "Sibling · Warm, cuddly protector who gives the very best hugs."),
        ("Phineas", "Sibling · Clever explorer who notices tiny clues on every trail."),
        ("Casper", "Sibling · Playful dreamer who loves clouds, giggles, and bedtime stars."),
        ("Sandy", "Best Animal Friend · Cheerful trail buddy always ready to share."),
        ("Hazel & Maple", "Woodland Friends · Gentle listeners who love baking and garden games."),
        ("Fireflies & Glow Sparks", "World Creatures · Magical golden lanterns lighting Whiskerly Woods."),
    ]
    cy = y + 12
    for i, (cname, desc) in enumerate(chars):
        col = i % 2
        row = i // 2
        x0 = 72 + col * 490
        y0 = cy + row * 215
        d.rounded_rectangle([x0, y0, x0 + 465, y0 + 195], radius=16, fill=WHITE, outline=GOLD_BORDER, width=3)
        d.text((x0 + 22, y0 + 20), cname, fill=ESPRESSO, font=FONT_H3)
        draw_wrapped(d, desc, x0 + 22, y0 + 60, 38, FONT_BODY, COCOA, 26)
        d.text((x0 + 22, y0 + 158), "Bennie the Cat Official Canon Card", fill=SAGE, font=FONT_SMALL)
    pages.append(p)

    # Page 5: Cut-Out Sight-Word Flashcards
    p, d, y = new_page("Sight-Word Flashcards", "Whiskerly Sight-Word Cards", "Cut out these 16 early-reader flashcards to practice reading aloud with Bennie!", 5, total)
    flashcards = [
        ("cat", "Bennie is a kind tuxedo cat."),
        ("bow", "Her sparkly blue bow glows."),
        ("blue", "Look at the bright blue sky."),
        ("kind", "Kind words help friends smile."),
        ("play", "Let's play in Whiskerly Woods."),
        ("find", "Can we find the lost bear?"),
        ("home", "Cozy Cottage is Bennie's home."),
        ("help", "Siblings help each other."),
        ("warm", "The golden sun feels warm."),
        ("star", "Wish on a bedtime star."),
        ("calm", "Take a slow, calm breath."),
        ("glad", "Bennie felt glad to share."),
        ("song", "Sing a happy song together."),
        ("tree", "Meet under the oak tree."),
        ("walk", "Walk along the meadow path."),
        ("love", "Love grows when we share."),
    ]
    fy = y + 12
    for i, (word, sent) in enumerate(flashcards):
        col = i % 2
        row = i // 2
        x0 = 72 + col * 490
        y0 = fy + row * 112
        d.rounded_rectangle([x0, y0, x0 + 465, y0 + 98], radius=14, fill=WHITE, outline=SKY, width=2)
        d.text((x0 + 20, y0 + 16), word, fill=TERRACOTTA, font=FONT_H2)
        d.text((x0 + 135, y0 + 28), sent, fill=COCOA, font=FONT_SMALL)
    pages.append(p)

    # Page 6: Young Reader Passport
    p, d, y = new_page("Young Reader Passport", "Whiskerly Reading Passport", "Color or stamp a star each time you finish a Volume 1 Bennie the Cat storybook!", 6, total)
    d.rounded_rectangle([72, y + 8, W - 72, y + 110], radius=18, fill=CREAM, outline=GOLD_BORDER, width=2)
    d.text((98, y + 26), "Explorer Name: ____________________________________________", fill=ESPRESSO, font=FONT_H3)
    d.text((98, y + 66), "Favorite Whiskerly Woods Spot: _______________________________", fill=COCOA, font=FONT_BODY)
    py = y + 130
    for i, book in enumerate(v1_books):
        btitle = f"{book['num']} · {book['title']}"
        col = i % 2
        row = i // 2
        x0 = 72 + col * 490
        y0 = py + row * 150
        d.rounded_rectangle([x0, y0, x0 + 465, y0 + 132], radius=16, fill=WHITE, outline=SAGE, width=2)
        draw_wrapped(d, btitle, x0 + 20, y0 + 16, 26, FONT_H3, ESPRESSO, 28)
        d.text((x0 + 20, y0 + 86), "Date Read: ________________", fill=COCOA, font=FONT_SMALL)
        d.ellipse([x0 + 365, y0 + 44, x0 + 440, y0 + 119], fill=CREAM, outline=GOLD_BORDER, width=3)
        d.text((x0 + 378, y0 + 72), "STAMP", fill=TERRACOTTA, font=FONT_SMALL)
    pages.append(p)

    # Page 7: Keepsake Bookplate + 3 Cut-Out Reading Bookmarks
    p, d, y = new_page("Bookplate & Bookmarks", "Bookplate & Cut-Out Bookmarks", "Fill in your keepsake bookplate and cut out all 3 Bennie reading bookmarks below!", 7, total)
    paste_art(p, "bennie-rainbow-crayons.jpg", (72, y + 6, W - 72, y + 290))
    d.rounded_rectangle([72, y + 306, W - 72, y + 486], radius=20, fill=WHITE, outline=GOLD_BORDER, width=3)
    d.text((100, y + 324), "THIS BENNIE THE CAT COLLECTION BELONGS TO:", fill=TERRACOTTA, font=FONT_H3)
    d.line([(100, y + 390), (W - 100, y + 390)], fill=ESPRESSO, width=2)
    d.text((100, y + 412), "Favorite Friend: ______________________   Date: ______________", fill=COCOA, font=FONT_BODY)

    d.text((72, y + 506), "Cut-Out Reading Bookmarks (Cut along each golden border):", fill=ESPRESSO, font=FONT_H3)
    bookmarks = [
        ("Bookmark 1", "Bennie's Blue Bow", "Kind paws & bright stars!", SKY),
        ("Bookmark 2", "Whiskerly Woods", "Save my story spot!", SAGE),
        ("Bookmark 3", "Young Reader", "Every page is an adventure!", TERRACOTTA),
    ]
    for i, (btag, btitle, bquote, bcol) in enumerate(bookmarks):
        bx0 = 72 + i * 326
        by0 = y + 544
        d.rounded_rectangle([bx0, by0, bx0 + 302, by0 + 330], radius=18, fill=CREAM, outline=bcol, width=4)
        d.text((bx0 + 22, by0 + 24), btag.upper(), fill=bcol, font=FONT_BADGE)
        draw_wrapped(d, btitle, bx0 + 22, by0 + 68, 15, FONT_H3, ESPRESSO, 30)
        draw_wrapped(d, bquote, bx0 + 22, by0 + 148, 20, FONT_BODY, COCOA, 28)
        d.text((bx0 + 22, by0 + 275), "Bennie the Cat Media Co.", fill=bcol, font=FONT_SMALL)
    pages.append(p)

    # Page 8: Draw Your Own Adventure
    p, d, y = new_page("Creative Drawing Sheet", "Draw Bennie's Next Adventure", "Draw Bennie with her sparkly sky-blue bow visiting your favorite Whiskerly Woods landmark!", 8, total)
    d.rounded_rectangle([72, y + 15, W - 72, y + 660], radius=22, fill=WHITE, outline=GOLD_BORDER, width=3)
    d.text((100, y + 36), "(Draw & color your scene inside this storybook frame!)", fill=(165, 140, 105), font=FONT_SMALL)
    d.text((72, y + 685), "My Story Title:", fill=ESPRESSO, font=FONT_H3)
    d.line([(265, y + 712), (W - 72, y + 712)], fill=ESPRESSO, width=2)
    d.text((72, y + 740), "What happened on Bennie's adventure?", fill=ESPRESSO, font=FONT_H3)
    d.line([(72, y + 795), (W - 72, y + 795)], fill=COCOA, width=2)
    d.line([(72, y + 845), (W - 72, y + 845)], fill=COCOA, width=2)
    pages.append(p)

    save_pdf(pages, OUT_DIR / "bennie-printable-activity-bundle.pdf")


def build_digital_coloring_story_book():
    # Render Book 001 full 24-page KDP storybook using our existing canon pipeline!
    out_pdf = OUT_DIR / "bennie-digital-coloring-story-book.pdf"
    node_script = """
import { generateAutonomousBookPackage } from './packages/canon/src/bookPipeline.ts';
console.log(JSON.stringify(generateAutonomousBookPackage(1)));
"""
    proc = subprocess.run(
        ["npx", "tsx", "-e", node_script],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    pkg_json = Path("/tmp/bennie-book-001-digital.json")
    pkg_json.write_text(proc.stdout, encoding="utf-8")
    env = os.environ.copy()
    env["BENNIE_DIGITAL_EDITION"] = "1"
    subprocess.run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "render_kdp_pdf.py"),
            str(pkg_json),
            str(REPO_ROOT / "apps" / "web" / "public"),
            str(out_pdf),
        ],
        cwd=str(REPO_ROOT),
        env=env,
        check=True,
    )
    print(f"WROTE {out_pdf.name} ({out_pdf.stat().st_size // 1024} KB)")


def build_interactive_learning_pack():
    pages = []
    total = 6

    # Page 1: Cover
    p, d, y = new_page("Interactive Learning Pack", "Bennie's Learning Pack", "Phonics word builders, sight-word sound walls, SEL reflections & star reward charts for ages 4-8.", 1, total)
    paste_art(p, "bennie-garden-friends.jpg", (72, y + 10, W - 72, y + 580))
    d.rounded_rectangle([72, y + 610, W - 72, y + 830], radius=20, fill=CREAM, outline=GOLD_BORDER, width=2)
    d.text((100, y + 634), "Inside Your Learning Pack:", fill=ESPRESSO, font=FONT_H2)
    items = [
        "1. Whiskerly Woods Sight-Word Sound Wall (24 Early-Reader Words)",
        "2. Phonics Word-Builder Tiles & Blending Practice",
        "3. Emotional Learning (SEL) Daily Reflection Journal",
        "4. Story Trail Comprehension & Beginning-Middle-End Map",
        "5. Young Reader 20-Star Sticker & Reading Progress Chart",
    ]
    by = y + 680
    for it in items:
        d.text((100, by), it, fill=COCOA, font=FONT_BODY)
        by += 30
    pages.append(p)

    # Page 2: Sight-Word Sound Wall
    p, d, y = new_page("Early Literacy", "Sight-Word Sound Wall", "Tap each word tile with a finger, say the word aloud, and color a star when you master it!", 2, total)
    words = [
        "the", "and", "cat", "bow", "blue", "kind",
        "play", "find", "home", "with", "look", "help",
        "bear", "soft", "warm", "star", "tree", "song",
        "calm", "glad", "read", "walk", "love", "glow",
    ]
    gy = y + 20
    for i, w in enumerate(words):
        col = i % 4
        row = i // 4
        x0 = 72 + col * 245
        y0 = gy + row * 130
        d.rounded_rectangle([x0, y0, x0 + 225, y0 + 110], radius=16, fill=WHITE, outline=GOLD_BORDER, width=2)
        d.text((x0 + 68, y0 + 30), w, fill=ESPRESSO, font=FONT_H2)
        d.text((x0 + 22, y0 + 76), "[  ] Read aloud", fill=SAGE, font=FONT_SMALL)
    pages.append(p)

    # Page 3: Phonics Word Builder
    p, d, y = new_page("Phonics Practice", "Whiskerly Word Builder", "Blend the starting sound with the word family to build new Whiskerly Woods words!", 3, total)
    families = [
        ("-at", ["c + at = ________", "h + at = ________", "m + at = ________", "s + at = ________"]),
        ("-ow", ["b + ow = ________", "gl + ow = ________", "sn + ow = ________", "gr + ow = ________"]),
        ("-ay", ["pl + ay = ________", "d + ay = ________", "st + ay = ________", "w + ay = ________"]),
        ("-ar", ["st + ar = ________", "f + ar = ________", "j + ar = ________", "c + ar = ________"]),
    ]
    fy = y + 20
    for idx, (fam, rows) in enumerate(families):
        col = idx % 2
        row = idx // 2
        x0 = 72 + col * 490
        y0 = fy + row * 390
        d.rounded_rectangle([x0, y0, x0 + 465, y0 + 360], radius=18, fill=WHITE, outline=SKY, width=3)
        d.text((x0 + 24, y0 + 20), f"Word Family {fam}", fill=TERRACOTTA, font=FONT_H2)
        ry = y0 + 80
        for r in rows:
            d.text((x0 + 28, ry), r, fill=ESPRESSO, font=FONT_H3)
            ry += 62
    pages.append(p)

    # Page 4: SEL Reflection Journal
    p, d, y = new_page("Social-Emotional Learning", "My Blue Bow Journal", "Talk with a grown-up about your feelings today, just like Bennie and her friends!", 4, total)
    prompts = [
        "1. Today my Magical Blue Bow feels...",
        "2. One kind thing I did (or someone did for me) today:",
        "3. When I felt wiggly, shy, or frustrated, what helped me feel calm?",
        "4. One thing I am proud of trying today:",
    ]
    py = y + 20
    for pr in prompts:
        d.rounded_rectangle([72, py, W - 72, py + 195], radius=18, fill=WHITE, outline=GOLD_BORDER, width=2)
        d.text((96, py + 20), pr, fill=ESPRESSO, font=FONT_H3)
        d.line([(96, py + 95), (W - 96, py + 95)], fill=COCOA, width=2)
        d.line([(96, py + 150), (W - 96, py + 150)], fill=COCOA, width=2)
        py += 215
    pages.append(p)

    # Page 5: Story Comprehension Map
    p, d, y = new_page("Reading Comprehension", "Story Trail Sequencing", "After reading any Bennie the Cat book, fill in the Beginning, Middle, and Ending!", 5, total)
    sections = [
        ("BEGINNING — Where did Bennie start?", "Who was with Bennie, and what did they notice first?"),
        ("MIDDLE — What happened on the trail?", "How did Bennie's Magical Blue Bow help them solve the problem?"),
        ("ENDING — How did everyone celebrate?", "What kindness or lesson did Bennie bring home to Cozy Cottage?"),
    ]
    sy = y + 20
    for title_s, hint in sections:
        d.rounded_rectangle([72, sy, W - 72, sy + 265], radius=20, fill=WHITE, outline=SAGE, width=3)
        d.text((98, sy + 22), title_s, fill=TERRACOTTA, font=FONT_H3)
        d.text((98, sy + 56), hint, fill=COCOA, font=FONT_SMALL)
        d.line([(98, sy + 125), (W - 98, sy + 125)], fill=COCOA, width=2)
        d.line([(98, sy + 180), (W - 98, sy + 180)], fill=COCOA, width=2)
        d.line([(98, sy + 235), (W - 98, sy + 235)], fill=COCOA, width=2)
        sy += 290
    pages.append(p)

    # Page 6: 20-Star Reading Chart
    p, d, y = new_page("Reading Rewards", "Young Reader Star Chart", "Color or place a sticker on one circle every time you read a Bennie story or practice phonics!", 6, total)
    d.text((72, y + 10), "Reader Name: ____________________________________________", fill=ESPRESSO, font=FONT_H3)
    gy = y + 80
    for i in range(20):
        col = i % 5
        row = i // 5
        cx = 160 + col * 195
        cy = gy + row * 190 + 60
        d.ellipse([cx - 65, cy - 65, cx + 65, cy + 65], fill=CREAM, outline=GOLD_BORDER, width=4)
        d.text((cx - 14, cy - 16), str(i + 1), fill=TERRACOTTA, font=FONT_H2)
    pages.append(p)

    save_pdf(pages, OUT_DIR / "bennie-interactive-learning-pack.pdf")


if __name__ == "__main__":
    build_printable_activity_bundle()
    build_digital_coloring_story_book()
    build_interactive_learning_pack()
