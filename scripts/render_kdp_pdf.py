#!/usr/bin/env python3
"""
Render a print-ready 24-page Amazon KDP interior PDF (8.25 x 11.25 in Portrait, No Bleed
at 150 DPI, per APR-007, with golden watercolor storybook styling, embedded Canva artwork,
and auto-generated Whiskerly Woods Route Atlas trail maps on Pages 20-24) from a JSON
package produced by @bennie/canon's generateAutonomousBookPackage().
"""
import json
import os
import sys
import textwrap
from PIL import Image, ImageDraw, ImageFont

DPI = 150
PAGE_W = int(8.25 * DPI)  # 1237 px
PAGE_H = int(11.25 * DPI)  # 1687 px


def load_font(size: int, bold: bool = False):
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
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def draw_atlas_map(canvas: Image.Image, art_box: tuple, pkg: dict, page: dict):
    """Draw a golden parchment Whiskerly Woods trail map directly inside art_box."""
    x0, y0, x1, y1 = art_box
    w = x1 - x0
    h = y1 - y0
    draw = ImageDraw.Draw(canvas)

    # Warm parchment map backdrop & woodland hills
    draw.rectangle(art_box, fill=(252, 243, 214))
    draw.ellipse([x0 + 40, y0 + 50, x0 + int(w * 0.44), y0 + int(h * 0.46)], fill=(224, 238, 206))
    draw.ellipse([x0 + int(w * 0.56), y0 + 60, x1 - 40, y0 + int(h * 0.48)], fill=(224, 238, 206))
    draw.ellipse([x0 + int(w * 0.25), y0 + int(h * 0.58), x0 + int(w * 0.82), y1 - 30], fill=(231, 240, 212))

    # Gentle sky-blue woodland stream
    stream_pts = [
        (x0 + 25, y0 + int(h * 0.78)),
        (x0 + int(w * 0.30), y0 + int(h * 0.64)),
        (x0 + int(w * 0.60), y0 + int(h * 0.72)),
        (x1 - 25, y0 + int(h * 0.56)),
    ]
    draw.line(stream_pts, fill=(156, 208, 235), width=22, joint="curve")

    def map_pt(cx: float, cy: float):
        px = x0 + 36 + int((cx / 1200.0) * (w - 72))
        py = y0 + 64 + int((cy / 800.0) * (h - 96))
        return (px, py)

    # Route trail (closed loop back to start)
    stops = pkg.get("routeStops") or []
    pts = [map_pt(s["x"], s["y"]) for s in stops]
    if len(pts) >= 2:
        loop_pts = pts + [pts[0]]
        for i in range(len(loop_pts) - 1):
            ax, ay = loop_pts[i]
            bx, by = loop_pts[i + 1]
            steps = max(8, int(((bx - ax) ** 2 + (by - ay) ** 2) ** 0.5 / 22))
            for k in range(0, steps, 2):
                t0 = k / steps
                t1 = min(1.0, (k + 1) / steps)
                draw.line(
                    [
                        (ax + (bx - ax) * t0, ay + (by - ay) * t0),
                        (ax + (bx - ax) * t1, ay + (by - ay) * t1),
                    ],
                    fill=(212, 136, 42),
                    width=6,
                )

    pin_font = load_font(16, bold=True)
    label_font = load_font(14, bold=True)
    focus_id = page.get("locationId")

    for idx, stop in enumerate(stops):
        px, py = map_pt(stop["x"], stop["y"])
        is_focus = stop["id"] == focus_id
        if is_focus:
            draw.ellipse([px - 28, py - 28, px + 28, py + 28], fill=(184, 224, 246))
        r = 18 if is_focus else 14
        fill_col = (43, 127, 184) if is_focus else (224, 114, 62)
        draw.ellipse([px - r, py - r, px + r, py + r], fill=fill_col, outline=(255, 250, 240), width=3)
        num_txt = str(idx + 1)
        nb = draw.textbbox((0, 0), num_txt, font=pin_font)
        draw.text((px - (nb[2] - nb[0]) // 2, py - (nb[3] - nb[1]) // 2 - 2), num_txt, fill=(255, 255, 255), font=pin_font)

        tag = f"{stop['id']} · {stop['name'][:18]}"
        tb = draw.textbbox((0, 0), tag, font=label_font)
        tw = tb[2] - tb[0] + 18
        lx = max(x0 + 14, min(x1 - tw - 14, px - tw // 2))
        ly = py - 46 if py > y1 - 70 else py + 22
        draw.rounded_rectangle([lx, ly, lx + tw, ly + 24], radius=10, fill=(255, 253, 247), outline=(217, 188, 140), width=2)
        draw.text((lx + 9, ly + 3), tag, fill=(61, 40, 23), font=label_font)

    # Compass rose & banner
    banner_font = load_font(18, bold=True)
    draw.rounded_rectangle([x0 + 20, y0 + 16, x0 + 520, y0 + 54], radius=16, fill=(255, 253, 247), outline=(213, 182, 130), width=2)
    draw.text((x0 + 36, y0 + 24), f"Whiskerly Woods Trail Map · {pkg['bookCode']}", fill=(61, 40, 23), font=banner_font)

    cx, cy = x1 - 46, y0 + 46
    draw.ellipse([cx - 26, cy - 26, cx + 26, cy + 26], fill=(255, 253, 247), outline=(213, 182, 130), width=2)
    draw.polygon([(cx, cy - 18), (cx + 6, cy), (cx - 6, cy)], fill=(43, 127, 184))
    draw.polygon([(cx, cy + 18), (cx + 6, cy), (cx - 6, cy)], fill=(212, 136, 42))


def render_page(pkg: dict, page: dict, art_root: str) -> Image.Image:
    canvas = Image.new("RGB", (PAGE_W, PAGE_H), (255, 250, 240))
    draw = ImageDraw.Draw(canvas)

    margin = 54
    draw.rounded_rectangle(
        [margin, margin, PAGE_W - margin, PAGE_H - margin],
        radius=28,
        outline=(227, 203, 160),
        width=4,
        fill=(255, 253, 247),
    )

    header_font = load_font(20, bold=True)
    title_font = load_font(34, bold=True)
    body_font = load_font(24, bold=False)

    header_left = f"{pkg['bookCode']}  ·  {page['section'].upper()}"
    header_right = f"{page['locationId']}  ·  Page {page['pageNumber']} of 24"
    draw.text((margin + 32, margin + 24), header_left, fill=(140, 106, 74), font=header_font)
    bbox = draw.textbbox((0, 0), header_right, font=header_font)
    draw.text(
        (PAGE_W - margin - 32 - (bbox[2] - bbox[0]), margin + 24),
        header_right,
        fill=(140, 106, 74),
        font=header_font,
    )

    # Keep the art crop box at the same width:height ratio the illustrations were
    # composed for (1103:672 on the original 8.5x8.5 canvas), so existing artwork
    # with text baked near its edges isn't cropped more aggressively on the taller page.
    interior_top = margin + 68
    interior_bottom = PAGE_H - margin - 28
    art_w = PAGE_W - 2 * margin - 64
    art_h = int(art_w * 672 / 1103)
    art_box = (margin + 32, interior_top, margin + 32 + art_w, interior_top + art_h)

    if page.get("section") == "Whiskerly Woods Atlas":
        draw_atlas_map(canvas, art_box, pkg, page)
    else:
        art_rel = page.get("artAsset", "").lstrip("/")
        art_path = os.path.join(art_root, art_rel)
        if os.path.exists(art_path):
            with Image.open(art_path) as im:
                im = im.convert("RGB")
                src_ratio = im.width / max(im.height, 1)
                dst_ratio = art_w / max(art_h, 1)
                if src_ratio > dst_ratio:
                    new_h = art_h
                    new_w = int(art_h * src_ratio)
                else:
                    new_w = art_w
                    new_h = int(art_w / src_ratio)
                resized = im.resize((new_w, new_h), Image.Resampling.LANCZOS)
                left = (new_w - art_w) // 2
                top = (new_h - art_h) // 2
                cropped = resized.crop((left, top, left + art_w, top + art_h))
                canvas.paste(cropped, (art_box[0], art_box[1]))

    draw.rectangle(art_box, outline=(227, 203, 160), width=4)

    text_box = (margin + 32, art_box[3] + 26, PAGE_W - margin - 32, interior_bottom)
    draw.rounded_rectangle(
        text_box,
        radius=20,
        outline=(232, 210, 168),
        width=3,
        fill=(255, 248, 232),
    )

    tx = text_box[0] + 28
    ty = text_box[1] + 22
    heading_lines = textwrap.wrap(page["heading"], width=48)[:2]
    for line in heading_lines:
        draw.text((tx, ty), line, fill=(61, 40, 23), font=title_font)
        ty += 42

    ty += 8
    body_lines = textwrap.wrap(page["bodyText"], width=66)[:6]
    for line in body_lines:
        draw.text((tx, ty), line, fill=(78, 52, 31), font=body_font)
        ty += 32

    return canvas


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
        target_w = 960
        target_h = int(target_w * PAGE_H / PAGE_W)
        images = [im.resize((target_w, target_h), Image.Resampling.LANCZOS) for im in images]
        save_dpi = 113.0
    else:
        save_dpi = float(DPI)
    os.makedirs(os.path.dirname(os.path.abspath(out_pdf)), exist_ok=True)
    images[0].save(
        out_pdf,
        "PDF",
        resolution=save_dpi,
        save_all=True,
        append_images=images[1:],
        quality=78,
    )
    print(f"RENDERED_PDF={out_pdf} PAGES={len(images)}")


if __name__ == "__main__":
    main()
