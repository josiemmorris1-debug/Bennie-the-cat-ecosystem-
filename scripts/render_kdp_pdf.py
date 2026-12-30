#!/usr/bin/env python3
"""
Render a print-ready 24-page Amazon KDP interior PDF (8.5 x 8.5 in full-bleed
text-over-art storybook layout, with embedded Canva watercolor artwork and
full-page Whiskerly Woods Route Atlas trail maps on Pages 20-24) from a JSON
package produced by @bennie/canon's generateAutonomousBookPackage().

Environment variables:
  BENNIE_PRINT_DPI=150|300     Print resolution (default 150; set 300 for press-ready KDP)
  BENNIE_PAGE_SIZE=8.625x8.75|8.625x11.25|8.75x11.75  Full-bleed page size in inches
  BENNIE_DIGITAL_EDITION=1     Downscale proportionally for compact digital downloads
"""
import json
import os
import sys
import textwrap
from PIL import Image, ImageDraw, ImageFont

PAGE_SIZE_PRESETS = {
    "8.625x8.75": (8.625, 8.75),   # Amazon KDP 8.5 x 8.5 in square trim with bleed
    "8.625x11.25": (8.625, 11.25), # Amazon KDP 8.5 x 11 in portrait trim with bleed
    "8.75x11.75": (8.75, 11.75),   # Custom tall portrait full-bleed print
}

DPI = int(os.environ.get("BENNIE_PRINT_DPI", "150"))
PAGE_SIZE_KEY = os.environ.get("BENNIE_PAGE_SIZE", "8.625x8.75")
if PAGE_SIZE_KEY not in PAGE_SIZE_PRESETS:
    raise ValueError(
        f"Unsupported BENNIE_PAGE_SIZE={PAGE_SIZE_KEY!r}; expected one of {', '.join(PAGE_SIZE_PRESETS)}"
    )
PAGE_W_IN, PAGE_H_IN = PAGE_SIZE_PRESETS[PAGE_SIZE_KEY]
PAGE_W = int(round(PAGE_W_IN * DPI))
PAGE_H = int(round(PAGE_H_IN * DPI))
SCALE = PAGE_W / (PAGE_W_IN * 150.0)


def s(px: float) -> int:
    return max(1, int(round(px * SCALE)))


def load_font(size: int, bold: bool = False):
    px = s(size)
    candidates = (
        [
            "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf",
        ]
        if bold
        else [
            "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf",
        ]
    )
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, px)
    return ImageFont.load_default()


def draw_atlas_map(canvas: Image.Image, art_box: tuple, pkg: dict, page: dict):
    """Draw a full-page sunlit watercolor Whiskerly Woods trail map inside art_box."""
    x0, y0, x1, y1 = art_box
    w = x1 - x0
    h = y1 - y0
    draw = ImageDraw.Draw(canvas)

    # Bright sunlit parchment meadow backdrop & woodland hills
    draw.rectangle(art_box, fill=(255, 248, 224))
    draw.ellipse([x0 - s(60), y0 + s(40), x0 + int(w * 0.48), y0 + int(h * 0.52)], fill=(224, 243, 210))
    draw.ellipse([x0 + int(w * 0.52), y0 + s(60), x1 + s(60), y0 + int(h * 0.54)], fill=(220, 241, 206))
    draw.ellipse([x0 + int(w * 0.18), y0 + int(h * 0.50), x0 + int(w * 0.88), y1 + s(40)], fill=(232, 245, 216))

    # Bright sky-blue woodland stream
    stream_pts = [
        (x0, y0 + int(h * 0.64)),
        (x0 + int(w * 0.30), y0 + int(h * 0.52)),
        (x0 + int(w * 0.62), y0 + int(h * 0.60)),
        (x1, y0 + int(h * 0.44)),
    ]
    draw.line(stream_pts, fill=(142, 209, 245), width=s(28), joint="curve")

    # Keep stops in the upper 64% of the page so bottom text-over-art stays clear
    map_h = int(h * 0.56)
    map_top = y0 + s(110)

    def map_pt(cx: float, cy: float):
        px = x0 + s(70) + int((cx / 1200.0) * (w - s(140)))
        py = map_top + int((cy / 800.0) * map_h)
        return (px, py)

    stops = pkg.get("routeStops") or []
    pts = [map_pt(st["x"], st["y"]) for st in stops]
    if len(pts) >= 2:
        loop_pts = pts + [pts[0]]
        for i in range(len(loop_pts) - 1):
            ax, ay = loop_pts[i]
            bx, by = loop_pts[i + 1]
            steps = max(8, int(((bx - ax) ** 2 + (by - ay) ** 2) ** 0.5 / s(24)))
            for k in range(0, steps, 2):
                t0 = k / steps
                t1 = min(1.0, (k + 1) / steps)
                draw.line(
                    [
                        (ax + (bx - ax) * t0, ay + (by - ay) * t0),
                        (ax + (bx - ax) * t1, ay + (by - ay) * t1),
                    ],
                    fill=(230, 134, 40),
                    width=s(7),
                )

    pin_font = load_font(18, bold=True)
    label_font = load_font(16, bold=True)
    focus_id = page.get("locationId")

    for idx, stop in enumerate(stops):
        px, py = map_pt(stop["x"], stop["y"])
        is_focus = stop["id"] == focus_id
        if is_focus:
            r_glow = s(32)
            draw.ellipse([px - r_glow, py - r_glow, px + r_glow, py + r_glow], fill=(176, 224, 250))
        r = s(20 if is_focus else 16)
        fill_col = (47, 150, 235) if is_focus else (242, 106, 46)
        draw.ellipse([px - r, py - r, px + r, py + r], fill=fill_col, outline=(255, 255, 255), width=s(4))
        num_txt = str(idx + 1)
        nb = draw.textbbox((0, 0), num_txt, font=pin_font)
        draw.text(
            (px - (nb[2] - nb[0]) // 2, py - (nb[3] - nb[1]) // 2 - s(2)),
            num_txt,
            fill=(255, 255, 255),
            font=pin_font,
        )

        # Clean reader-friendly landmark label (no internal LOC-xxx codes)
        tag = stop["name"][:24]
        tb = draw.textbbox((0, 0), tag, font=label_font)
        tw = tb[2] - tb[0] + s(20)
        th = s(28)
        lx = max(x0 + s(32), min(x1 - tw - s(32), px - tw // 2))
        ly = py - s(52) if py > map_top + map_h - s(60) else py + s(26)
        draw.rounded_rectangle(
            [lx, ly, lx + tw, ly + th],
            radius=s(12),
            fill=(255, 254, 250),
            outline=(230, 206, 162),
            width=s(2),
        )
        draw.text((lx + s(10), ly + s(4)), tag, fill=(45, 30, 18), font=label_font)

    # Top title ribbon & compass rose
    banner_font = load_font(20, bold=True)
    ribbon_text = f"Whiskerly Woods Trail Map · {pkg.get('title', 'Bennie the Cat')}"
    if len(ribbon_text) > 58:
        ribbon_text = ribbon_text[:55].rstrip() + "..."
    rb = draw.textbbox((0, 0), ribbon_text, font=banner_font)
    rw = min(w - s(170), rb[2] - rb[0] + s(48))
    draw.rounded_rectangle(
        [x0 + s(48), y0 + s(42), x0 + s(48) + rw, y0 + s(90)],
        radius=s(22),
        fill=(255, 254, 250),
        outline=(235, 212, 166),
        width=s(2),
    )
    draw.text((x0 + s(70), y0 + s(53)), ribbon_text, fill=(45, 30, 18), font=banner_font)

    cx, cy = x1 - s(76), y0 + s(70)
    cr = s(28)
    draw.ellipse([cx - cr, cy - cr, cx + cr, cy + cr], fill=(255, 254, 250), outline=(235, 212, 166), width=s(2))
    draw.polygon([(cx, cy - s(19)), (cx + s(6), cy), (cx - s(6), cy)], fill=(47, 150, 235))
    draw.polygon([(cx, cy + s(19)), (cx + s(6), cy), (cx - s(6), cy)], fill=(242, 106, 46))


def paste_full_bleed_art(canvas: Image.Image, art_path: str):
    """Fill the entire canvas edge-to-edge with centered, Lanczos-scaled artwork."""
    if not os.path.exists(art_path):
        return
    with Image.open(art_path) as im:
        im = im.convert("RGB")
        src_ratio = im.width / max(im.height, 1)
        dst_ratio = PAGE_W / max(PAGE_H, 1)
        if src_ratio > dst_ratio:
            new_h = PAGE_H
            new_w = int(round(PAGE_H * src_ratio))
        else:
            new_w = PAGE_W
            new_h = int(round(PAGE_W / src_ratio))
        resized = im.resize((new_w, new_h), Image.Resampling.LANCZOS)
        left = (new_w - PAGE_W) // 2
        top = (new_h - PAGE_H) // 2
        cropped = resized.crop((left, top, left + PAGE_W, top + PAGE_H))
        canvas.paste(cropped, (0, 0))


def apply_bottom_wash(base_rgba: Image.Image, wash_top: int, max_alpha: int = 218):
    """Blend a soft translucent warm-white watercolor wash over the bottom of the art for text-over-art readability."""
    overlay = Image.new("RGBA", (PAGE_W, PAGE_H), (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay)
    fade_h = s(120)
    fade_start = max(0, wash_top - fade_h)
    for y in range(fade_start, PAGE_H):
        if y < wash_top:
            ratio = (y - fade_start) / max(1, fade_h)
            alpha = int(max_alpha * (ratio ** 1.45))
        else:
            alpha = max_alpha
        odraw.line([(0, y), (PAGE_W, y)], fill=(255, 252, 244, alpha))
    return Image.alpha_composite(base_rgba, overlay)


def apply_top_wash(base_rgba: Image.Image, wash_bottom: int, max_alpha: int = 205):
    """Blend a soft translucent sunlit wash at the top of the cover/title page."""
    overlay = Image.new("RGBA", (PAGE_W, PAGE_H), (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay)
    fade_h = s(95)
    fade_end = min(PAGE_H, wash_bottom + fade_h)
    for y in range(0, fade_end):
        if y <= wash_bottom:
            alpha = max_alpha
        else:
            ratio = 1.0 - (y - wash_bottom) / max(1, fade_h)
            alpha = int(max_alpha * (ratio ** 1.45))
        odraw.line([(0, y), (PAGE_W, y)], fill=(255, 252, 244, alpha))
    return Image.alpha_composite(base_rgba, overlay)


# Pure text-free watercolor plates so overlaid storybook typography never collides with baked-in Canva text
CLEAN_TEXT_FREE_PLATES = [
    "art/bennie-meadow-rainbow.jpg",
    "art/bennie-sparkle-bear-hug.jpg",
    "art/bennie-morning-joy.jpg",
    "art/bennie-rainbow-mural.jpg",
    "art/bennie-woodland-tree-friends.jpg",
    "art/bennie-campfire-party.jpg",
    "art/bennie-clouds-banner.jpg",
    "art/bennie-surprise-party.jpg",
]

BAKED_TEXT_ART_FALLBACKS = {
    "art/bennie-lost-toy-cover.jpg": "art/bennie-sparkle-bear-hug.jpg",
    "art/bennie-big-feelings.jpg": "art/bennie-clouds-banner.jpg",
    "art/bennie-bedroom-search.jpg": "art/bennie-morning-joy.jpg",
    "art/bennie-hello-friend.jpg": "art/bennie-woodland-tree-friends.jpg",
    "art/bennie-garden-friends.jpg": "art/bennie-meadow-rainbow.jpg",
    "art/bennie-rainbow-crayons.jpg": "art/bennie-rainbow-mural.jpg",
}


def resolve_clean_art_path(art_root: str, art_rel: str, book_num: int, page_num: int) -> str:
    norm = art_rel.lstrip("/")
    if norm in BAKED_TEXT_ART_FALLBACKS:
        norm = BAKED_TEXT_ART_FALLBACKS[norm]
    elif not norm:
        idx = (book_num * 3 + page_num - 1) % len(CLEAN_TEXT_FREE_PLATES)
        norm = CLEAN_TEXT_FREE_PLATES[idx]
    candidate = os.path.join(art_root, norm)
    if os.path.exists(candidate):
        return candidate
    return os.path.join(art_root, CLEAN_TEXT_FREE_PLATES[0])


def render_page(pkg: dict, page: dict, art_root: str) -> Image.Image:
    canvas = Image.new("RGB", (PAGE_W, PAGE_H), (255, 252, 244))

    # 1. Full-bleed edge-to-edge text-free watercolor artwork or full-page Whiskerly Woods map
    art_asset = page.get("artAsset", "")
    if page.get("section") == "Whiskerly Woods Atlas" and not art_asset.startswith("/art/books/"):
        draw_atlas_map(canvas, (0, 0, PAGE_W, PAGE_H), pkg, page)
    else:
        art_path = resolve_clean_art_path(
            art_root,
            art_asset,
            int(pkg.get("bookNumber", 1)),
            int(page.get("pageNumber", 1)),
        )
        paste_full_bleed_art(canvas, art_path)

    rgba = canvas.convert("RGBA")

    title_font = load_font(38, bold=True)
    body_font = load_font(26, bold=False)
    cover_title_font = load_font(48, bold=True)
    author_font = load_font(24, bold=True)
    page_num_font = load_font(20, bold=True)

    safe_margin = s(102)  # KDP bleed (0.125 in) + live-element safe margin (~0.68 in total)
    page_num = page.get("pageNumber", 1)

    # 2. Wrap heading and story body without silently dropping words
    heading_text = page.get("heading", "").strip()
    body_text = page.get("bodyText", "").strip()
    if page_num == 1:
        body_text = "A Whiskerly Woods Storybook · Written by Josie M. Morris · Bennie the Cat Media Co."
    heading_lines = textwrap.wrap(heading_text, width=38)
    line_h_heading = s(48)
    if len(heading_lines) > 2:
        title_font = load_font(33, bold=True)
        heading_lines = textwrap.wrap(heading_text, width=44)
        line_h_heading = s(41)
    body_lines = textwrap.wrap(body_text, width=54)

    # Measure text block height to size the soft bottom wash dynamically
    line_h_body = s(36)
    text_block_h = (
        len(heading_lines) * line_h_heading
        + s(14)
        + len(body_lines) * line_h_body
        + s(46)
    )
    wash_top = max(int(PAGE_H * 0.44), PAGE_H - safe_margin - text_block_h)

    # Page 1 also gets a soft top title banner over the art
    if page_num == 1:
        rgba = apply_top_wash(rgba, s(235), max_alpha=215)

    rgba = apply_bottom_wash(rgba, wash_top, max_alpha=220)
    draw = ImageDraw.Draw(rgba)

    if page_num == 1:
        book_title = pkg.get("title", heading_text)
        t_lines = textwrap.wrap(book_title, width=28)
        cy = s(84)
        for line in t_lines:
            tb = draw.textbbox((0, 0), line, font=cover_title_font)
            tw = tb[2] - tb[0]
            draw.text(((PAGE_W - tw) // 2, cy), line, fill=(45, 30, 18, 255), font=cover_title_font)
            cy += s(56)
        byline = "By Josie M. Morris · Whiskerly Woods"
        bb = draw.textbbox((0, 0), byline, font=author_font)
        bw = bb[2] - bb[0]
        draw.text(((PAGE_W - bw) // 2, cy + s(6)), byline, fill=(30, 120, 200, 255), font=author_font)

    # 3. Draw crisp story text directly over the soft-washed art
    ty = wash_top + s(18)
    for line in heading_lines:
        draw.text((safe_margin, ty), line, fill=(45, 30, 18, 255), font=title_font)
        ty += line_h_heading

    ty += s(10)
    for line in body_lines:
        draw.text((safe_margin, ty), line, fill=(64, 42, 24, 255), font=body_font)
        ty += line_h_body

    # 4. Subtle reader-friendly page number pill (no internal BOOK-001/LOC-001 codes)
    if page_num > 1:
        num_txt = str(page_num)
        nb = draw.textbbox((0, 0), num_txt, font=page_num_font)
        nw = nb[2] - nb[0] + s(28)
        nh = s(36)
        nx = PAGE_W - safe_margin - nw
        ny = PAGE_H - safe_margin + s(10)
        draw.rounded_rectangle(
            [nx, ny, nx + nw, ny + nh],
            radius=s(18),
            fill=(255, 254, 250, 220),
            outline=(232, 208, 164, 220),
            width=s(2),
        )
        draw.text(
            (nx + (nw - (nb[2] - nb[0])) // 2, ny + s(6)),
            num_txt,
            fill=(92, 67, 48, 255),
            font=page_num_font,
        )

    return rgba.convert("RGB")


def main():
    if len(sys.argv) < 4:
        print("Usage: render_kdp_pdf.py <package.json> <public_dir> <output.pdf>")
        sys.exit(1)
    pkg_path, public_dir, out_pdf = sys.argv[1], sys.argv[2], sys.argv[3]
    with open(pkg_path, "r", encoding="utf-8") as f:
        pkg = json.load(f)
    images = [render_page(pkg, p, public_dir) for p in pkg["pages"]]
    if not images:
        raise RuntimeError("No pages to render")
    if os.environ.get("BENNIE_DIGITAL_EDITION") == "1":
        digital_w = 960
        digital_h = int(round(digital_w * PAGE_H / PAGE_W))
        images = [im.resize((digital_w, digital_h), Image.Resampling.LANCZOS) for im in images]
        save_dpi = digital_w / PAGE_W_IN
    else:
        save_dpi = float(DPI)
    os.makedirs(os.path.dirname(os.path.abspath(out_pdf)), exist_ok=True)
    images[0].save(
        out_pdf,
        "PDF",
        resolution=save_dpi,
        save_all=True,
        append_images=images[1:],
        quality=84,
    )
    print(f"RENDERED_PDF={out_pdf} PAGES={len(images)} DPI={int(save_dpi)}")


if __name__ == "__main__":
    main()
