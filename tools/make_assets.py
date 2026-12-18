#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, deterministic): urban obstacle line."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
A = (244, 114, 182); BG = (26, 7, 20); CARD = (46, 15, 34); TXT = (253, 242, 248); MUT = (227, 168, 200)
TITLE = 'Parkour Movement Planner'; SUB = 'Flow the line — after the checks.'; N = "1753"
def font(s, bold=False):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, s) if os.path.exists(p) else ImageFont.load_default()
def frame(t=1.0):
    W, H = 1200, 750; im = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(im, "RGBA")
    for i in range(28):
        d.ellipse([W-420+i*6, -260+i*4, W+80-i*2, 240-i*2], fill=A+(7,))
    d.rounded_rectangle([48, 44, W-48, H-44], 32, fill=CARD+(235,), outline=A+(120,), width=2)
    d.text((88, 80), f"ARA {N}", font=font(26, True), fill=A)
    d.text((88, 118), TITLE, font=font(44, True), fill=TXT)
    d.text((88, 182), SUB, font=font(25), fill=MUT)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        x = W-330+i*78; d.rounded_rectangle([x, 78, x+62, 118], 20, fill=A+(255,) if i == 0 else CARD+(255,))
        d.text((x+16, 87), lab, font=font(20, True), fill=(80, 7, 36) if i == 0 else TXT)
    hs=[150,230,180,270,200,240]
    for i,h in enumerate(hs):
        x=120+i*165; hh=int(h*(0.4+0.6*t))
        d.rounded_rectangle([x,560-hh,x+120,560], 12, fill=A+(90+int(22*i),), outline=A+(255,), width=2)
    d.line([(110,430),(360,300),(600,380),(1080,290)], fill=TXT+(255,), width=5)
    d.ellipse([588,368,624,404], fill=A+(255,))
    for i, (lab, val) in enumerate([('Difficulty', '52'), ('Flow time', '1:51'), ('Safety', '80')]):
        x = 88+i*348; d.rounded_rectangle([x, 612, x+316, 690], 20, fill=BG, outline=A+(110,))
        d.text((x+22, 626), lab, font=font(19), fill=MUT); d.text((x+22, 650), val, font=font(32, True), fill=TXT)
    return im
if __name__ == "__main__":
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(1.0).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(0.15+0.85*i/11) for i in range(12)] + [frame(1.0)]*4
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True, append_images=frames[1:], duration=140, loop=0)
    print("assets ok")
