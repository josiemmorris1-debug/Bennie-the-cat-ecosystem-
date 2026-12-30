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
from PIL import Image, ImageDraw, ImageFilter, ImageFont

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


def draw_scalloped_cloud(base_rgba: Image.Image, cloud_top: int) -> Image.Image:
    """Draw Bennie's signature compact scalloped cream storybook cloud with a delicate golden rim."""
    num_puffs = 8
    step = PAGE_W / num_puffs
    r_base = int(round(step * 0.78))
    # Gentle arch highest in the middle, slightly lower at the edges
    puffs = []
    for i in range(num_puffs):
        cx = int(round((i + 0.5) * step))
        norm = abs((i + 0.5) / num_puffs - 0.5) * 2.0  # 0 at center, ~0.88 at edges
        arch_drop = int(round(s(36) * (norm ** 1.7)))
        cy = cloud_top + r_base + arch_drop
        r = r_base + int(round(s(8) * (1.0 - norm)))
        puffs.append((cx, cy, r))

    fill_top = cloud_top + r_base + s(24)

    # 1. Soft warm drop shadow behind the scalloped ridge
    shadow = Image.new("RGBA", (PAGE_W, PAGE_H), (0, 0, 0, 0))
    shd = ImageDraw.Draw(shadow)
    for cx, cy, r in puffs:
        shd.ellipse([cx - r, cy - r - s(6), cx + r, cy + r - s(6)], fill=(108, 78, 42, 56))
    shd.rectangle([0, fill_top, PAGE_W, PAGE_H], fill=(108, 78, 42, 56))
    shadow = shadow.filter(ImageFilter.GaussianBlur(radius=max(1, s(12))))
    out = Image.alpha_composite(base_rgba, shadow)

    # 2. Delicate warm golden rim peeking around the upper scallops
    rim = Image.new("RGBA", (PAGE_W, PAGE_H), (0, 0, 0, 0))
    rd = ImageDraw.Draw(rim)
    rim_w = s(3)
    for cx, cy, r in puffs:
        rd.ellipse([cx - r - rim_w, cy - r - rim_w, cx + r + rim_w, cy + r + rim_w], fill=(224, 184, 96, 175))
    rim = rim.filter(ImageFilter.GaussianBlur(radius=max(1, s(1))))
    out = Image.alpha_composite(out, rim)

    # 3. Warm cream storybook cloud fill
    cloud = Image.new("RGBA", (PAGE_W, PAGE_H), (0, 0, 0, 0))
    cd = ImageDraw.Draw(cloud)
    for cx, cy, r in puffs:
        cd.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 252, 245, 248))
    cd.rectangle([0, fill_top, PAGE_W, PAGE_H], fill=(255, 252, 245, 248))
    return Image.alpha_composite(out, cloud)


def draw_fairytale_drop_cap(draw: ImageDraw.ImageDraw, x: int, y: int, size: int, letter: str):
    """Draw Bennie's ornate turquoise-and-gold Fairytale Drop-Cap initial."""
    rad = s(20)
    inner_rad = s(13)
    pad = s(8)
    # Soft drop shadow
    draw.rounded_rectangle(
        [x + s(2), y + s(4), x + size + s(2), y + size + s(4)],
        radius=rad,
        fill=(110, 86, 52, 48),
    )
    # Turquoise badge with golden outer frame & warm cream inner hairline
    draw.rounded_rectangle(
        [x, y, x + size, y + size],
        radius=rad,
        fill=(38, 158, 172, 255),
        outline=(218, 174, 78, 255),
        width=s(4),
    )
    draw.rounded_rectangle(
        [x + pad, y + pad, x + size - pad, y + size - pad],
        radius=inner_rad,
        outline=(255, 245, 208, 215),
        width=s(2),
    )
    cap_font = load_font(int(round((size / SCALE) * 0.66)), bold=True)
    cb = draw.textbbox((0, 0), letter, font=cap_font)
    cw = cb[2] - cb[0]
    ch = cb[3] - cb[1]
    draw.text(
        (x + (size - cw) // 2 - cb[0], y + (size - ch) // 2 - cb[1] - s(2)),
        letter,
        font=cap_font,
        fill=(255, 250, 232, 255),
    )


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

    title_font = load_font(31, bold=True)
    body_font = load_font(25, bold=False)
    cover_title_font = load_font(48, bold=True)
    author_font = load_font(24, bold=True)
    page_num_font = load_font(22, bold=True)

    safe_margin = s(76)  # Compact KDP bleed + safe margin so the scalloped cloud stays sleek
    page_num = page.get("pageNumber", 1)

    # 2. Wrap heading and story body without silently dropping words
    heading_text = page.get("heading", "").strip()
    body_text = page.get("bodyText", "").strip()
    if page_num == 1:
        body_text = "A Whiskerly Woods Storybook · Written by Josie M. Morris · Bennie the Cat Media Co."

    use_drop_cap = page_num > 1 and len(body_text) > 1 and body_text[0].isalpha()
    drop_cap_size = s(88)
    drop_cap_gap = s(18)

    heading_lines = textwrap.wrap(heading_text, width=44)
    line_h_heading = s(39)
    if len(heading_lines) > 1:
        title_font = load_font(28, bold=True)
        heading_lines = textwrap.wrap(heading_text, width=48)
        line_h_heading = s(35)

    line_h_body = s(34)
    if use_drop_cap:
        # First 3 lines sit beside the turquoise-and-gold drop cap; remaining lines span full width
        first_char = body_text[0].upper()
        rest_text = body_text[1:]
        narrow_lines = textwrap.wrap(rest_text, width=56)
        if len(narrow_lines) > 3:
            side_lines = narrow_lines[:3]
            remainder = " ".join(narrow_lines[3:])
            full_lines = textwrap.wrap(remainder, width=68)
            body_lines = side_lines + full_lines
        else:
            body_lines = narrow_lines
    else:
        first_char = ""
        body_lines = textwrap.wrap(body_text, width=66)

    body_block_h = max(drop_cap_size if use_drop_cap else 0, len(body_lines) * line_h_body)
    content_h = len(heading_lines) * line_h_heading + s(16) + body_block_h + s(72)
    # Keep the scalloped cloud sleek (~25–28% of page height) while never clipping text or KDP safe margins
    cloud_top = max(int(PAGE_H * 0.56), PAGE_H - content_h - s(64))

    # Page 1 also gets a soft top title wash over the sky
    if page_num == 1:
        rgba = apply_top_wash(rgba, s(220), max_alpha=210)

    rgba = draw_scalloped_cloud(rgba, cloud_top)
    draw = ImageDraw.Draw(rgba)

    if page_num == 1:
        book_title = pkg.get("title", heading_text)
        t_lines = textwrap.wrap(book_title, width=28)
        cy = s(76)
        for line in t_lines:
            tb = draw.textbbox((0, 0), line, font=cover_title_font)
            tw = tb[2] - tb[0]
            draw.text(((PAGE_W - tw) // 2, cy), line, fill=(32, 118, 132, 255), font=cover_title_font)
            cy += s(56)
        byline = "By Josie M. Morris · Whiskerly Woods"
        bb = draw.textbbox((0, 0), byline, font=author_font)
        bw = bb[2] - bb[0]
        draw.text(((PAGE_W - bw) // 2, cy + s(6)), byline, fill=(138, 92, 36, 255), font=author_font)

    # 3. Centered teal heading with turquoise & gold sparkle dots
    ty = cloud_top + s(44)
    for idx, line in enumerate(heading_lines):
        hb = draw.textbbox((0, 0), line, font=title_font)
        hw = hb[2] - hb[0]
        hx = (PAGE_W - hw) // 2
        if idx == 0:
            dot_y = ty + s(13)
            draw.ellipse([hx - s(26), dot_y, hx - s(16), dot_y + s(10)], fill=(42, 168, 182, 235))
            draw.ellipse([hx - s(40), dot_y + s(2), hx - s(33), dot_y + s(9)], fill=(222, 178, 76, 235))
            draw.ellipse([hx + hw + s(16), dot_y, hx + hw + s(26), dot_y + s(10)], fill=(42, 168, 182, 235))
            draw.ellipse([hx + hw + s(33), dot_y + s(2), hx + hw + s(40), dot_y + s(9)], fill=(222, 178, 76, 235))
        draw.text((hx, ty), line, fill=(32, 124, 138, 255), font=title_font)
        ty += line_h_heading

    ty += s(14)

    # 4. Fairytale Drop-Cap + warm serif story text
    if use_drop_cap:
        draw_fairytale_drop_cap(draw, safe_margin, ty, drop_cap_size, first_char)
        ly = ty + s(2)
        for i, line in enumerate(body_lines):
            lx = safe_margin + drop_cap_size + drop_cap_gap if i < 3 else safe_margin
            draw.text((lx, ly), line, fill=(52, 38, 26, 255), font=body_font)
            ly += line_h_body
    else:
        ly = ty
        for line in body_lines:
            lb = draw.textbbox((0, 0), line, font=body_font)
            lw = lb[2] - lb[0]
            draw.text(((PAGE_W - lw) // 2, ly), line, fill=(52, 38, 26, 255), font=body_font)
            ly += line_h_body

    # 5. Subtle warm-gold page number kept inside KDP's 0.375 in full-bleed live-element safe margin (>= 0.43 in)
    if page_num > 1:
        num_txt = str(page_num)
        nb = draw.textbbox((0, 0), num_txt, font=page_num_font)
        nw = nb[2] - nb[0]
        nh = nb[3] - nb[1]
        kdp_safe_inset = s(64)  # 0.427 in at 150 DPI (> 0.375 in KDP full-bleed minimum)
        draw.text(
            (PAGE_W - safe_margin - nw, PAGE_H - kdp_safe_inset - nh - nb[1]),
            num_txt,
            fill=(148, 114, 72, 220),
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
