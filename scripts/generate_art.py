#!/usr/bin/env python3
"""Generate the pixel-art scenes and character sprites for the portfolio.

The art is intentionally code-generated: crisp rectangles, a small palette,
and no external asset licensing. Run from the repository root:

    python3 scripts/generate_art.py
"""

from __future__ import annotations

import random
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "pixel"
CELL = 4
W, H = 400, 225

# Shared palette.
INK = "#05030C"
NIGHT = "#080512"
DEEP = "#0D0920"
PANEL = "#120C26"
PURPLE_DARK = "#241046"
PURPLE = "#6D28D9"
VIOLET = "#8B5CF6"
LAVENDER = "#A78BFA"
LAVENDER_LIGHT = "#C4B5FD"
CYAN = "#4CC9F0"
CYAN_DARK = "#1C7C9C"
PINK = "#F15BB5"
PINK_DARK = "#A32472"
GOLD = "#FEE440"
AMBER = "#FFB703"
ORANGE = "#FF7A45"
MINT = "#06D6A0"
GREEN = "#7BE0B4"
WHITE = "#F5F3FF"
SKIN = "#E8B48A"
SKIN_SHADE = "#C98B63"


class Canvas:
    def __init__(self, width: int, height: int, background: str | None = None, cell: int = CELL):
        self.width = width
        self.height = height
        self.cell = cell
        self.items: list[tuple[int, int, int, int, str, float]] = []
        if background:
            self.rect(0, 0, width, height, background)

    def rect(self, x: int, y: int, w: int, h: int, color: str, opacity: float = 1.0) -> None:
        if w <= 0 or h <= 0:
            return
        self.items.append((int(x), int(y), int(w), int(h), color, float(opacity)))

    def px(self, x: int, y: int, color: str, opacity: float = 1.0) -> None:
        self.rect(x, y, 1, 1, color, opacity)

    def circle(self, cx: int, cy: int, radius: int, color: str, opacity: float = 1.0) -> None:
        for y in range(cy - radius, cy + radius + 1):
            for x in range(cx - radius, cx + radius + 1):
                if (x - cx) ** 2 + (y - cy) ** 2 <= radius ** 2:
                    self.px(x, y, color, opacity)

    def ring(self, cx: int, cy: int, inner: int, outer: int, color: str, opacity: float = 1.0) -> None:
        for y in range(cy - outer, cy + outer + 1):
            for x in range(cx - outer, cx + outer + 1):
                distance = (x - cx) ** 2 + (y - cy) ** 2
                if inner ** 2 <= distance <= outer ** 2:
                    self.px(x, y, color, opacity)

    def svg(self, title: str = "") -> str:
        body: list[str] = []
        buffer: list[tuple[int, int, int, int]] = []
        paint: tuple[str, float] | None = None

        def flush() -> None:
            nonlocal buffer, paint
            if not buffer or paint is None:
                return
            fill, opacity = paint
            path = "".join(
                f"M{x * self.cell} {y * self.cell}h{w * self.cell}v{h * self.cell}h-{w * self.cell}z"
                for x, y, w, h in buffer
            )
            opacity_attr = "" if opacity >= 1 else f' fill-opacity="{opacity:g}"'
            body.append(f'<path fill="{fill}"{opacity_attr} d="{path}"/>')
            buffer = []
            paint = None

        for item in self.items:
            x, y, w, h, fill, opacity = item
            key = (fill, opacity)
            if paint is not None and key != paint:
                flush()
            if paint is None:
                paint = key
            buffer.append((x, y, w, h))
        flush()
        title_tag = f"<title>{title}</title>" if title else ""
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.width * self.cell}" '
            f'height="{self.height * self.cell}" viewBox="0 0 {self.width * self.cell} {self.height * self.cell}" '
            f'shape-rendering="crispEdges">{title_tag}' + "".join(body) + "</svg>\n"
        )


def write(name: str, canvas: Canvas, title: str) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / name).write_text(canvas.svg(title), encoding="utf-8")
    print(f"  wrote public/pixel/{name}")


# ---------------------------------------------------------------------------
# Shared scene pieces
# ---------------------------------------------------------------------------

def sky(canvas: Canvas, bands: list[tuple[int, int, str]], seed: int = 3) -> None:
    for top, bottom, color in bands:
        canvas.rect(0, top, W, bottom - top, color)
    rng = random.Random(seed)
    for index, (_, bottom, _) in enumerate(bands[:-1]):
        next_color = bands[index + 1][2]
        for x in range(0, W, 4):
            if (x // 4 + index) % 3 == 0:
                canvas.rect(x, bottom - 1, 2, 1, next_color, 0.5)
    for _ in range(55):
        x = rng.randrange(0, W)
        y = rng.randrange(0, max(1, bands[-1][1] - 30))
        color = rng.choice([GOLD, WHITE, PINK, CYAN, LAVENDER])
        canvas.px(x, y, color, rng.choice([0.35, 0.55, 0.8]))
        if rng.random() < 0.18:
            canvas.px(x - 1, y, color, 0.25)
            canvas.px(x + 1, y, color, 0.25)


def sun(canvas: Canvas, cx: int, cy: int, radius: int, core: str = GOLD, rim: str = AMBER) -> None:
    canvas.circle(cx, cy, radius + 6, rim, 0.06)
    canvas.circle(cx, cy, radius + 3, rim, 0.10)
    canvas.circle(cx, cy, radius, rim)
    canvas.circle(cx, cy, radius - 3, core)
    canvas.circle(cx - 2, cy - 2, radius - 7, "#FFF3B0", 0.55)


def clouds(canvas: Canvas, clusters: list[tuple[int, int]], color: str = "#FFC1D9") -> None:
    for cx, cy in clusters:
        canvas.rect(cx, cy, 24, 3, color, 0.18)
        canvas.rect(cx + 6, cy - 2, 14, 3, color, 0.20)
        canvas.rect(cx - 3, cy + 3, 32, 2, color, 0.12)


def building_row(
    canvas: Canvas,
    rng: random.Random,
    *,
    base_y: int,
    top_min: int,
    top_max: int,
    width_min: int,
    width_max: int,
    body: str,
    edge: str,
    window_chance: float,
    window_opacity: float,
    step: int = 3,
) -> None:
    x = -6
    lit = [CYAN, PINK, GOLD, LAVENDER, MINT]
    while x < W + 4:
        width = rng.randint(width_min, width_max)
        top = rng.randint(top_min, top_max)
        canvas.rect(x, top, width, base_y - top, body)
        canvas.rect(x, top, width, 1, edge)
        if rng.random() < 0.35:
            canvas.rect(x + 2, top - rng.randint(2, 8), 2, 8, edge)
        for wx in range(x + 2, x + width - 2, step):
            for wy in range(top + 3, base_y - 2, step):
                if rng.random() < window_chance:
                    canvas.px(wx, wy, rng.choice(lit), window_opacity)
                elif rng.random() < 0.15:
                    canvas.px(wx, wy, "#2A2350", window_opacity * 0.8)
        x += width + rng.randint(0, 3)


def neon_sign(canvas: Canvas, x: int, y: int, w: int, h: int, color: str, pattern: list[tuple[int, int, int, int]] | None = None) -> None:
    canvas.rect(x - 2, y - 2, w + 4, h + 4, color, 0.10)
    canvas.rect(x, y, w, h, color, 0.95)
    canvas.rect(x + 1, y + 1, w - 2, h - 2, "#1B1033", 0.55)
    if pattern:
        for px, py, pw, ph in pattern:
            canvas.rect(x + px, y + py, pw, ph, WHITE, 0.9)


def coffee_cup(canvas: Canvas, x: int, y: int, scale: int = 1, body: str = WHITE) -> None:
    canvas.rect(x, y, 8 * scale, 2 * scale, body)
    canvas.rect(x + 1 * scale, y + 2 * scale, 6 * scale, 5 * scale, body)
    canvas.rect(x + 8 * scale, y + 3 * scale, 2 * scale, 2 * scale, body)
    canvas.rect(x + 9 * scale, y + 5 * scale, 1 * scale, 1 * scale, body)
    canvas.rect(x + 2 * scale, y + 3 * scale, 4 * scale, 1 * scale, "#7A3B1E", 0.7)


# ---------------------------------------------------------------------------
# Scene 1: rooftop city at sunset
# ---------------------------------------------------------------------------

def scene_city() -> None:
    c = Canvas(W, H, NIGHT)
    rng = random.Random(11)
    bands = [
        (0, 26, "#0B0718"), (26, 48, "#140B2E"), (48, 70, "#241046"),
        (70, 88, "#3B155C"), (88, 104, "#5B1E70"), (104, 118, "#7D2A7D"),
        (118, 132, "#A73A83"), (132, 145, "#D24F84"), (145, 157, "#F06B7E"),
        (157, 168, "#FF8F6B"), (168, 180, "#FFB45E"), (180, 190, "#FFD37A"),
    ]
    sky(c, bands, seed=11)
    sun(c, 300, 54, 22)
    clouds(c, [(34, 52), (118, 36), (226, 60), (344, 34)], "#FFB4CE")
    for bx, by in [(42, 76), (96, 68), (170, 88), (256, 72)]:
        c.rect(bx, by, 3, 1, "#1B1230", 0.8)
        c.rect(bx + 3, by - 1, 2, 1, "#1B1230", 0.8)

    # Distant mountains.
    for left, top, width in [(-20, 150, 120), (80, 138, 90), (190, 146, 110), (300, 136, 120)]:
        for row in range(top, 190, 2):
            inset = int((row - top) * 0.65)
            c.rect(left + inset, row, max(2, width - inset * 2), 2, "#2A1B4E", 0.9)

    building_row(c, rng, base_y=190, top_min=70, top_max=132, width_min=16, width_max=30,
                 body="#1A1438", edge="#241C4A", window_chance=0.18, window_opacity=0.32, step=4)
    building_row(c, rng, base_y=190, top_min=108, top_max=165, width_min=14, width_max=28,
                 body="#0C081B", edge="#17102A", window_chance=0.34, window_opacity=0.9, step=3)

    # Landmark tower and rooftop signs.
    c.rect(322, 68, 30, 122, "#100D24")
    c.rect(322, 68, 30, 1, "#241C4A")
    c.rect(334, 56, 3, 12, "#3A2F63")
    c.px(335, 54, PINK)
    for wy in range(74, 184, 5):
        for wx in range(326, 348, 4):
            if rng.random() < 0.5:
                c.px(wx, wy, rng.choice([CYAN, PINK, GOLD]), 0.85)
    neon_sign(c, 292, 112, 22, 10, PINK, [(4, 3, 2, 2), (8, 3, 2, 2), (12, 3, 2, 2), (16, 3, 2, 2), (4, 6, 14, 1)])
    neon_sign(c, 34, 120, 12, 20, CYAN, [(3, 3, 6, 1), (3, 6, 2, 2), (7, 6, 2, 2), (3, 9, 6, 1), (3, 13, 6, 1)])
    # A small coffee-shop cup in a window.
    coffee_cup(c, 64, 140, 1, GOLD)
    c.rect(58, 132, 24, 2, PINK, 0.8)
    c.rect(58, 150, 24, 2, PINK, 0.8)

    # Rooftop.
    c.rect(0, 190, W, 35, "#17102A")
    c.rect(0, 190, W, 2, "#3A2C5E")
    for x in range(0, W, 24):
        c.rect(x, 192, 20, 1, "#21173A")
    for x in range(12, W, 48):
        c.rect(x, 210, 20, 1, "#120C22")
    # Puddles with neon reflections.
    for x, w, color in [(18, 54, CYAN), (176, 70, PINK), (286, 52, GOLD)]:
        c.rect(x, 202, w, 8, color, 0.08)
        c.rect(x + 8, 205, w - 16, 2, color, 0.16)
    # Railing.
    c.rect(0, 176, W, 2, "#241A3E")
    c.rect(0, 174, W, 1, "#4A3A6E")
    for x in range(8, W, 34):
        c.rect(x, 172, 2, 18, "#2A1B4E")
    # Vents, cables, plant.
    c.rect(304, 168, 30, 22, "#1B1230")
    c.rect(308, 172, 22, 14, "#0E0A1C")
    for x in range(311, 329, 5):
        c.rect(x, 175, 3, 7, "#2A2350")
    c.rect(12, 184, 40, 6, "#120C22")
    c.rect(18, 180, 20, 4, "#2A1B4E")
    for x in range(4, 300, 44):
        c.rect(x, 194, 14, 1, "#05030C", 0.8)
    c.rect(46, 160, 2, 30, "#4A3A6E")
    c.rect(42, 158, 10, 2, "#2A1B4E")
    c.rect(44, 150, 6, 8, MINT, 0.8)
    c.rect(40, 146, 14, 4, GREEN, 0.8)

    # A small coding corner on the rooftop, echoing the profile header.
    c.rect(340, 174, 56, 4, "#4A3A6E")
    c.rect(340, 174, 56, 1, "#7A67AB")
    c.rect(344, 178, 4, 12, "#2A1B4E")
    c.rect(388, 178, 4, 12, "#2A1B4E")
    c.rect(354, 154, 26, 20, "#0B1020")
    c.rect(356, 156, 22, 16, "#0E1E3A")
    c.rect(358, 159, 18, 1, CYAN, 0.8)
    c.rect(358, 162, 12, 1, PINK, 0.7)
    c.rect(358, 165, 16, 1, GOLD, 0.7)
    c.rect(358, 168, 9, 1, MINT, 0.7)
    c.rect(350, 172, 34, 3, "#343A5C")
    coffee_cup(c, 376, 164, 1, PINK)
    c.rect(338, 166, 4, 8, MINT, 0.8)
    c.rect(336, 162, 8, 4, GREEN, 0.8)
    c.rect(334, 172, 8, 2, "#C46A3C")
    coffee_cup(c, 112, 184, 1, WHITE)

    write("scene-city.svg", c, "Pixel-art city rooftop at sunset")


# ---------------------------------------------------------------------------
# Character sprite sheet
# ---------------------------------------------------------------------------

def character_frame(canvas: Canvas, ox: int, oy: int, phase: int) -> None:
    """Draw one 32x48 side-view frame of a walking developer."""
    bob = 1 if phase in (1, 3, 5) else 0
    ox += 0
    oy += bob

    def r(x: int, y: int, w: int, h: int, color: str, opacity: float = 1.0) -> None:
        canvas.rect(ox + x, oy + y, w, h, color, opacity)

    # Backpack / far arm.
    r(6, 18, 5, 12, "#120C22")
    r(7, 20, 3, 2, CYAN, 0.7)
    far_arm = [(-2, 0), (-3, 1), (-2, 2), (0, 3), (2, 4), (3, 5)][phase]
    r(8 + far_arm[0], 21 + far_arm[1], 3, 8, "#3F1D7A")
    r(8 + far_arm[0], 29 + far_arm[1], 3, 2, SKIN_SHADE)

    # Far leg.
    leg_phase = [(-3, 2), (-1, 1), (2, 0), (3, -1), (1, -2), (-2, 0)][phase]
    fx = 13 + leg_phase[0]
    r(fx, 32, 4, 9, "#111827")
    r(fx + 1, 40, 4, 4, "#0A0F1E")
    r(fx + 1, 44, 5, 2, "#25324A")

    # Torso / hoodie.
    r(10, 18, 13, 15, PURPLE)
    r(10, 18, 4, 15, "#4C1D95")
    r(20, 19, 3, 12, "#8B5CF6")
    r(12, 31, 9, 3, "#3F1D7A")
    r(15, 20, 1, 7, "#3F1D7A")
    r(18, 20, 1, 7, "#3F1D7A")
    r(11, 22, 7, 2, "#8B5CF6", 0.7)
    r(11, 28, 8, 3, "#4C1D95")

    # Head.
    r(11, 7, 10, 10, SKIN)
    r(12, 5, 10, 4, "#241833")
    r(13, 4, 7, 2, "#2E1F45")
    r(20, 7, 3, 5, SKIN)
    r(21, 11, 2, 2, SKIN_SHADE)
    r(11, 12, 3, 4, "#241833")
    r(12, 14, 8, 4, "#1B1226")
    r(15, 17, 5, 2, "#1B1226")
    r(16, 14, 4, 1, "#2B1B3A")
    # Glasses.
    r(17, 10, 5, 1, GOLD)
    r(18, 10, 3, 2, CYAN, 0.25)
    r(16, 10, 1, 1, GOLD)
    r(15, 11, 2, 1, GOLD)
    r(20, 11, 1, 1, "#0A0614")
    # Neck and hood.
    r(14, 16, 5, 3, SKIN_SHADE)
    r(9, 17, 14, 2, "#4C1D95")

    # Near arm.
    near_arm = [(3, 0), (2, 1), (0, 2), (-2, 3), (-1, 4), (1, 5)][phase]
    r(20 + near_arm[0], 20 + near_arm[1], 3, 9, PURPLE)
    r(20 + near_arm[0], 29 + near_arm[1], 3, 2, SKIN)

    # Near leg.
    near_leg = [(3, 0), (1, 1), (-2, 2), (-3, 3), (-1, 4), (1, 5)][phase]
    nx = 17 + near_leg[0]
    r(nx, 32, 4, 9, "#1E293B")
    r(nx + 1, 40, 4, 4, "#111827")
    r(nx, 44, 6, 2, CYAN)
    r(nx, 46, 6, 1, PINK)


def character_sheet() -> None:
    # 6 frames, 32x48 each, 1 px per cell, scaled 3x by CSS.
    c = Canvas(32 * 6, 48, None, cell=1)
    for phase in range(6):
        character_frame(c, phase * 32, 0, phase)
    (OUT / "character-walk.svg").write_text(
        c.svg("Walking pixel-art software engineer"),
        encoding="utf-8",
    )
    print("  wrote public/pixel/character-walk.svg")




# ---------------------------------------------------------------------------
# Scene 2: workshop
# ---------------------------------------------------------------------------

def scene_workshop() -> None:
    c = Canvas(W, H, "#160D24")
    rng = random.Random(23)
    # Wall planks and subtle panel lines.
    for x in range(0, W, 26):
        c.rect(x, 0, 1, 190, "#1E1230", 0.8)
    c.rect(0, 0, W, 18, "#0E091A")
    c.rect(0, 18, W, 2, "#2A1B4E")

    # Window to the night city.
    c.rect(274, 22, 118, 104, "#0B0716")
    c.rect(280, 28, 106, 92, "#160E32")
    for top, bottom, color in [(28, 46, "#1B1240"), (46, 64, "#2A1B4E"), (64, 84, "#3D2368"), (84, 104, "#5E2E7D"), (104, 120, "#8C3B8B")]:
        c.rect(280, top, 106, min(bottom, 120) - top, color)
    c.circle(354, 52, 10, GOLD)
    c.circle(354, 52, 7, "#FFF3B0", 0.6)
    for _ in range(18):
        x = rng.randrange(284, 382)
        y = rng.randrange(30, 62)
        c.px(x, y, rng.choice([WHITE, LAVENDER, CYAN]), rng.choice([0.4, 0.7]))
    c.rect(280, 112, 106, 12, "#0C081B")
    for x in range(284, 380, 9):
        c.rect(x, 108, 6, 6, "#100D24")
        if rng.random() < 0.5:
            c.px(x + 2, 110, rng.choice([CYAN, PINK, GOLD]), 0.8)
    c.rect(332, 28, 2, 84, "#0B0716")
    c.rect(280, 68, 106, 2, "#0B0716")

    # Shelves and pegboard.
    c.rect(16, 42, 224, 3, "#4A3A6E")
    c.rect(16, 76, 224, 3, "#4A3A6E")
    c.rect(16, 108, 224, 3, "#4A3A6E")
    for x in range(24, 232, 22):
        c.rect(x, 28, 2, 14, "#2A1B4E")
    # Jars, books and boxes on the shelves.
    for i, x in enumerate(range(22, 230, 26)):
        h = 10 + (i % 3) * 4
        color = [PURPLE, CYAN_DARK, PINK_DARK, "#6B4A2E", "#2F6F5A"][i % 5]
        c.rect(x, 42 - h, 14, h, color)
        c.rect(x + 2, 44 - h, 10, 2, WHITE, 0.15)
        c.rect(x, 78 - (h - 2), 14, h - 2, color)
        c.rect(x, 112 - (h - 4), 14, h - 4, color)
    # Pegboard tools.
    c.rect(244, 34, 22, 70, "#241A3E")
    c.rect(248, 38, 3, 22, "#7A67AB")
    c.rect(256, 38, 3, 16, "#7A67AB")
    c.rect(250, 44, 8, 2, "#A78BFA")
    c.rect(252, 56, 8, 2, "#A78BFA")
    c.rect(246, 70, 16, 3, AMBER)
    c.rect(250, 74, 8, 18, "#4A3A6E")

    # Blueprint board.
    c.rect(28, 118, 86, 48, "#0B1428")
    c.rect(31, 121, 80, 42, "#0E1E3A")
    for x in range(35, 108, 6):
        c.rect(x, 124, 1, 36, CYAN, 0.08)
    for y in range(126, 160, 6):
        c.rect(34, y, 74, 1, CYAN, 0.08)
    c.rect(40, 130, 22, 16, CYAN, 0.55)
    c.rect(44, 134, 14, 8, "#0B1428")
    c.rect(68, 136, 26, 2, PINK, 0.8)
    c.rect(68, 141, 20, 2, MINT, 0.8)
    c.rect(68, 146, 30, 2, GOLD, 0.7)
    c.rect(38, 154, 58, 2, "#2A4A6E")

    # Workbench.
    c.rect(10, 166, 260, 9, "#6B4A2E")
    c.rect(10, 166, 260, 2, "#A97A4A")
    c.rect(14, 175, 8, 18, "#4A2E1E")
    c.rect(256, 175, 8, 18, "#4A2E1E")
    c.rect(24, 178, 80, 2, "#3A2318")
    c.rect(150, 178, 104, 2, "#3A2318")
    # Drawers.
    c.rect(20, 152, 58, 14, "#4A2E1E")
    c.rect(24, 156, 20, 2, GOLD, 0.8)
    c.rect(24, 161, 20, 2, GOLD, 0.8)
    c.rect(90, 150, 52, 16, "#4A2E1E")
    c.rect(96, 154, 16, 2, GOLD, 0.7)
    # Monitor showing a design grid.
    c.rect(112, 116, 54, 38, "#0B0716")
    c.rect(116, 120, 46, 28, "#0E1E3A")
    for x in range(120, 160, 8):
        c.rect(x, 124, 4, 4, CYAN, 0.7)
        c.rect(x, 132, 4, 4, PINK, 0.6)
        c.rect(x, 140, 4, 4, MINT, 0.5)
    c.rect(132, 154, 16, 4, "#2A1B4E")
    c.rect(124, 160, 32, 2, "#4A3A6E")
    # Keyboard and coffee.
    c.rect(170, 160, 52, 6, "#241A3E")
    for x in range(174, 218, 5):
        c.px(x, 162, CYAN, 0.5)
    coffee_cup(c, 238, 154, 1, PINK)
    c.rect(232, 148, 20, 2, "#3A2C5E")
    # Plant and boxes.
    c.rect(40, 182, 18, 10, "#C46A3C")
    c.rect(38, 180, 22, 3, "#E08A55")
    c.rect(44, 174, 2, 8, "#1F6B4D")
    c.rect(42, 166, 12, 6, MINT, 0.9)
    c.rect(36, 170, 10, 4, GREEN, 0.9)
    c.rect(58, 184, 20, 8, "#3A2C6E")
    c.rect(58, 184, 20, 2, "#6B5A96")
    c.rect(280, 174, 26, 18, "#2A1B4E")
    c.rect(284, 170, 18, 4, "#4A3A6E")

    # Floor.
    c.rect(0, 190, W, 35, "#2A1B3E")
    c.rect(0, 190, W, 2, "#5B4A86")
    for y in range(196, 225, 8):
        c.rect(0, y, W, 1, "#1A1028", 0.8)
    for x in range(0, W, 48):
        c.rect(x, 192, 1, 33, "#1A1028", 0.5)
    c.rect(18, 202, 120, 2, PINK, 0.12)
    c.rect(248, 206, 120, 2, CYAN, 0.10)

    # Hanging lamps.
    for lx in (56, 158, 250):
        c.rect(lx, 0, 2, 26, "#3A2F63")
        c.rect(lx - 7, 26, 16, 5, "#0B0716")
        c.rect(lx - 5, 31, 12, 2, GOLD)
        c.circle(lx + 1, 36, 8, GOLD, 0.07)
        c.rect(lx - 3, 32, 8, 1, "#FFF3B0")

    write("scene-workshop.svg", c, "Pixel-art workshop")


# ---------------------------------------------------------------------------
# Scene 3: server room / delivery systems
# ---------------------------------------------------------------------------

def scene_server() -> None:
    c = Canvas(W, H, "#050914")
    rng = random.Random(37)
    # Ceiling.
    c.rect(0, 0, W, 26, "#080E1E")
    c.rect(0, 26, W, 2, "#16284A")
    for x in range(0, W, 20):
        c.rect(x, 0, 2, 26, "#101A33")
    for x in range(8, W, 32):
        c.rect(x, 26, 12, 3, "#1C3A5C")
    # Server racks left and right.
    for side in (0, 1):
        x0 = 0 if side == 0 else 300
        for rack in range(2):
            x = x0 + rack * 50
            c.rect(x, 36, 44, 150, "#0A1224")
            c.rect(x, 36, 44, 3, "#1C3A5C")
            c.rect(x + 4, 44, 36, 132, "#0D1830")
            for slot in range(14):
                sy = 48 + slot * 9
                c.rect(x + 7, sy, 30, 6, "#09101F")
                for dot in range(5):
                    color = rng.choice([CYAN, MINT, PINK, GOLD, LAVENDER])
                    if rng.random() < 0.55:
                        c.px(x + 10 + dot * 5, sy + 2, color, rng.choice([0.5, 0.9]))
                c.rect(x + 7, sy + 5, 30, 1, "#16284A")
            c.rect(x + 38, 44, 3, 132, "#050A14")
        # Cable bundles.
        for cable in range(3):
            cx = x0 + 8 + cable * 14
            c.rect(cx, 30, 2, 12, rng.choice([PURPLE, CYAN_DARK, PINK_DARK]), 0.8)
            c.rect(cx - 2, 30, 6, 2, "#16284A")

    # Center back screen / pipeline.
    c.rect(162, 34, 86, 86, "#0B0716")
    c.rect(166, 38, 78, 78, "#0E1E3A")
    c.rect(166, 38, 78, 3, CYAN, 0.8)
    for i in range(5):
        y = 48 + i * 12
        c.rect(172, y, 30, 2, "#2A4A6E")
        c.rect(206, y, 12, 2, "#2A4A6E")
        if i < 3:
            c.rect(196, y - 2, 6, 6, MINT, 0.9)
            c.rect(198, y, 2, 2, "#052E22")
        else:
            c.rect(196, y - 2, 6, 6, AMBER, 0.7)
    for x in range(170, 240, 8):
        c.rect(x, 104, 4, 4, CYAN, 0.25)
    # Overhead pipes.
    c.rect(0, 16, W, 2, "#1C3A5C")
    c.rect(0, 20, W, 1, "#2A4A6E")
    for x in range(18, W, 44):
        c.rect(x, 14, 2, 8, "#2A4A6E")

    # Center aisle floor with perspective grid.
    c.rect(0, 180, W, 45, "#070E1A")
    c.rect(0, 180, W, 2, "#1C3A5C")
    for y in range(186, 225, 8):
        c.rect(0, y, W, 1, "#0D1B30", 0.9)
    for x in range(-100, W + 100, 26):
        c.rect(x, 182, 1, 43, "#0D1B30", 0.6)
    for x, w, color in [(26, 90, CYAN), (250, 120, MINT)]:
        c.rect(x, 200, w, 2, color, 0.10)
        c.rect(x + 20, 206, w - 30, 1, color, 0.08)
    # Cables and a delivery cart.
    for x, y, w, color in [(60, 176, 38, PINK), (238, 174, 44, CYAN)]:
        c.rect(x, y, w, 2, color, 0.35)
        c.rect(x + 4, y + 2, 4, 4, color, 0.5)
    c.rect(132, 164, 26, 14, "#101A33")
    c.rect(136, 160, 18, 4, "#1C3A5C")
    c.rect(136, 178, 4, 4, "#2A4A6E")
    c.rect(150, 178, 4, 4, "#2A4A6E")
    c.rect(138, 166, 6, 3, MINT, 0.8)
    c.rect(146, 166, 6, 3, CYAN, 0.8)
    # Hanging lights.
    for lx in (74, 214, 342):
        c.rect(lx, 0, 2, 14, "#2A4A6E")
        c.rect(lx - 6, 14, 14, 3, "#0B0716")
        c.rect(lx - 4, 17, 10, 1, CYAN)
        c.circle(lx + 1, 22, 7, CYAN, 0.06)

    write("scene-server.svg", c, "Pixel-art server room")


# ---------------------------------------------------------------------------
# Scene 4: gallery / proof
# ---------------------------------------------------------------------------

def scene_gallery() -> None:
    c = Canvas(W, H, "#0A0614")
    rng = random.Random(51)
    # Back wall and spotlights.
    c.rect(0, 0, W, 190, "#0D081C")
    for x in range(0, W, 32):
        c.rect(x, 0, 1, 190, "#150E2A", 0.8)
    for sx, color in [(70, PURPLE), (200, PINK), (330, CYAN)]:
        c.rect(sx, 0, 2, 40, "#2A1B4E")
        c.rect(sx - 10, 40, 22, 4, "#1B1033")
        for i in range(20):
            c.rect(sx - i, 44 + i * 2, 22 + i * 2, 2, color, 0.018)
    # Giant terminal board.
    c.rect(226, 34, 156, 128, "#0B0716")
    c.rect(230, 38, 148, 120, "#0E1226")
    c.rect(230, 38, 148, 4, LAVENDER, 0.9)
    c.rect(230, 154, 148, 4, PURPLE)
    for y in range(48, 146, 7):
        c.rect(238, y, 30 + (y % 23), 2, "#2A2350")
        c.rect(274, y, 20 + (y % 17), 2, rng.choice([CYAN, PINK, GOLD, MINT]), 0.65)
        if rng.random() < 0.3:
            c.rect(300, y, 26, 2, "#4A3A6E")
    c.rect(238, 140, 62, 4, MINT, 0.8)
    c.rect(238, 148, 42, 2, PINK, 0.6)
    c.rect(354, 44, 2, 100, "#4A3A6E")
    # Floating cards around the board.
    for x, y, w, h, color in [(196, 54, 24, 16, CYAN), (388, 74, 20, 14, PINK), (206, 120, 18, 12, GOLD)]:
        c.rect(x, y, w, h, "#0B0716")
        c.rect(x + 2, y + 2, w - 4, h - 4, "#101A33")
        c.rect(x + 3, y + 3, w - 6, 2, color, 0.8)
        c.rect(x + 3, y + 7, w - 10, 1, "#4A3A6E")
    # Pedestals and a trophy.
    c.rect(32, 154, 42, 36, "#1B1033")
    c.rect(28, 150, 50, 5, "#2A1B4E")
    c.rect(44, 130, 18, 20, GOLD, 0.85)
    c.rect(40, 126, 26, 5, AMBER)
    c.rect(46, 120, 14, 6, GOLD)
    c.rect(38, 160, 30, 2, GOLD, 0.25)
    c.rect(98, 160, 34, 30, "#1B1033")
    c.rect(94, 156, 42, 5, "#2A1B4E")
    c.rect(106, 140, 18, 16, "#0E1E3A")
    c.rect(108, 142, 14, 12, CYAN, 0.35)
    # Banners.
    for x, color in [(16, PURPLE), (116, PINK), (398, CYAN)]:
        c.rect(x, 24, 14, 54, color, 0.25)
        c.rect(x + 2, 26, 10, 4, GOLD, 0.5)
        c.rect(x + 2, 34, 10, 2, color, 0.5)
        c.rect(x + 2, 40, 10, 2, color, 0.5)
    # Checkered floor.
    c.rect(0, 190, W, 35, "#100A20")
    c.rect(0, 190, W, 2, "#3A2C5E")
    for row in range(4):
        for col in range(0, W, 24):
            if (row + col // 24) % 2 == 0:
                c.rect(col, 192 + row * 8, 12, 8, "#1A1030")
    for x, w, color in [(50, 100, GOLD), (260, 120, PURPLE)]:
        c.rect(x, 208, w, 2, color, 0.10)

    write("scene-gallery.svg", c, "Pixel-art gallery and quest board")


# ---------------------------------------------------------------------------
# Scene 5: portal / contact
# ---------------------------------------------------------------------------

def scene_portal() -> None:
    c = Canvas(W, H, "#060418")
    rng = random.Random(73)
    # Deep space sky.
    for top, bottom, color in [(0, 40, "#060418"), (40, 80, "#0A0822"), (80, 120, "#0D0B2E"), (120, 160, "#121040"), (160, 190, "#18124E")]:
        c.rect(0, top, W, bottom - top, color)
    for _ in range(80):
        x = rng.randrange(0, W)
        y = rng.randrange(0, 190)
        c.px(x, y, rng.choice([WHITE, LAVENDER, CYAN, PINK, GOLD]), rng.choice([0.3, 0.5, 0.8]))
    # Nebula bands.
    for x, y, w, color in [(20, 40, 110, PURPLE), (120, 24, 90, PINK), (260, 50, 120, CYAN)]:
        c.rect(x, y, w, 4, color, 0.06)
        c.rect(x + 12, y + 5, w - 20, 3, color, 0.04)
    # Distant planet.
    c.circle(64, 52, 24, "#2A1B4E")
    c.circle(58, 46, 20, "#3B2A6E")
    c.circle(54, 42, 6, "#5B4A86", 0.5)
    # Portal ring.
    px, py = 306, 96
    c.ring(px, py, 66, 78, PURPLE, 0.07)
    c.ring(px, py, 58, 68, LAVENDER, 0.14)
    c.ring(px, py, 50, 60, LAVENDER, 0.32)
    c.ring(px, py, 42, 52, CYAN, 0.48)
    c.ring(px, py, 33, 43, PINK, 0.52)
    c.ring(px, py, 23, 33, GOLD, 0.34)
    c.ring(px, py, 13, 23, WHITE, 0.46)
    c.circle(px, py, 10, WHITE, 0.95)
    c.circle(px, py, 5, "#FFF3B0")
    # Vertical glow from the portal.
    c.rect(px - 2, py + 60, 4, 40, CYAN, 0.10)
    c.rect(px - 10, py + 70, 20, 2, LAVENDER, 0.12)
    c.rect(px - 22, py + 82, 44, 2, PINK, 0.08)
    # Floating rocks.
    for x, y, w, h in [(216, 86, 16, 8), (380, 70, 14, 10), (240, 150, 20, 8), (360, 156, 18, 6), (196, 130, 10, 6)]:
        c.rect(x, y, w, h, "#1B1033")
        c.rect(x + 2, y + h - 2, w - 4, 2, "#2A1B4E")
    # Platform / steps.
    c.rect(0, 190, W, 35, "#0E0920")
    c.rect(0, 190, W, 2, "#3A2C5E")
    c.rect(150, 196, 260, 8, "#1B1033")
    c.rect(150, 196, 260, 2, "#4A3A6E")
    c.rect(170, 204, 220, 8, "#140D28")
    c.rect(170, 204, 220, 1, "#2A1B4E")
    for x in range(180, 390, 22):
        c.rect(x, 212, 14, 2, CYAN, 0.10)
    # Light rays from the portal.
    for i in range(18):
        c.rect(px - 40 - i * 3, py + 40 + i * 2, 80 + i * 6, 1, PINK, 0.018)
    # A few embers.
    for x, y in [(270, 60), (340, 40), (250, 120), (360, 130), (230, 170), (380, 180)]:
        c.rect(x, y, 2, 2, GOLD, 0.7)

    write("scene-portal.svg", c, "Pixel-art portal")


# ---------------------------------------------------------------------------
# UI icons
# ---------------------------------------------------------------------------

ICONS = {
    "architecture": (
        (
            "............", "..oooooooo..", ".oDDDDDDDDo.", ".oDgDDDgDDo.",
            ".oDDDDDDDDo.", ".oDgDDDDDDo.", ".oDDDDgDDDo.", ".oDDDDDDDDo.",
            ".oDgDDDgDDo.", "..oooooooo..", "............", "............",
        ),
        {"o": CYAN, "D": "#0E1E3A", "g": LAVENDER},
    ),
    "performance": (
        (
            "............", ".....ooo....", "....oyyo....", "...oyyo.....",
            "..oyyo......", ".oyyyyyyo...", ".oyyyyyyo...", "....oyyo....",
            "...oyyo.....", "..oyyo......", "..ooo.......", "............",
        ),
        {"o": AMBER, "y": GOLD},
    ),
    "design": (
        (
            "............", "..oooooooo..", ".oPPooGGGGo.", ".oPPooGGGGo.",
            ".oPPooGGGGo.", ".oPPooGGGGo.", ".oBBooYYYYo.", ".oBBooYYYYo.",
            ".oBBooYYYYo.", "..oooooooo..", "............", "............",
        ),
        {"o": LAVENDER, "P": PINK, "G": MINT, "B": CYAN, "Y": GOLD},
    ),
    "accessibility": (
        (
            "............", ".....oo.....", "....oHHo....", ".....oo.....",
            "..oooooooo..", ".oHHHHHHHHo.", "..oHHHHHHo..", "...oHHHHo...",
            "..oHHHHHHo..", ".oHo....oHo.", ".oo......oo.", "............",
        ),
        {"o": PINK, "H": LAVENDER},
    ),
    "monorepo": (
        (
            "............", "...oooooo...", "...oAAAAo...", "...oooooo...",
            "....o..o....", "..o.o..o.o..", ".oooo..oooo.", ".oBBo..oGGo.",
            ".oBBo..oGGo.", ".oooo..oooo.", "............", "............",
        ),
        {"o": CYAN, "A": GOLD, "B": PINK, "G": MINT},
    ),
    "delivery": (
        (
            "............", "...oooooo...", "..oDDDDDDo..", ".oDDDDDDDDo.",
            ".oDDDDDDgDo.", ".oDDDDDggDo.", ".oDgDDggDDo.", ".oDggggDDDo.",
            ".oDDggDDDDo.", "..oDDDDDDo..", "...oooooo...", "............",
        ),
        {"o": CYAN, "D": "#0E1E3A", "g": MINT},
    ),
    "terminal": (
        (
            "............", "..oooooooo..", ".oDDDDDDDDo.", ".oDgDDDDDDo.",
            ".oDDDDDDDDo.", ".oDgggDDDDo.", ".oDDDDDDDDo.", ".oDDDDDDDDo.",
            "..oooooooo..", "............", "............", "............",
        ),
        {"o": CYAN, "D": "#0E1E3A", "g": MINT},
    ),
}


def build_icons() -> None:
    for name, (rows, colors) in ICONS.items():
        c = Canvas(24, 24, None, cell=1)
        for gy, row in enumerate(rows):
            for gx, cell in enumerate(row):
                if cell != ".":
                    c.rect(gx * 2, gy * 2, 2, 2, colors[cell])
        (OUT / "icons" / f"{name}.svg").write_text(c.svg(f"Pixel {name} icon"), encoding="utf-8")
        print(f"  wrote public/pixel/icons/{name}.svg")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    scene_city()
    scene_workshop()
    scene_server()
    scene_gallery()
    scene_portal()
    character_sheet()
    build_icons()
