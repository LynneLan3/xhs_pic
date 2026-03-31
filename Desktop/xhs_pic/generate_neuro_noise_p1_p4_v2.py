from PIL import Image, ImageDraw, ImageFont
import math
import os

W, H = 1242, 1660
OUT_DIR = "/Users/lanling/Desktop/xhs_pic"

FONT_TITLE = "/System/Library/Fonts/STHeiti Medium.ttc"
FONT_BODY = "/System/Library/Fonts/STHeiti Light.ttc"
FONT_MONO = "/Users/lanling/.agents/skills/canvas-design/canvas-fonts/IBMPlexMono-Regular.ttf"


def base_canvas(page):
    img = Image.new("RGB", (W, H), "#02050A")
    d = ImageDraw.Draw(img)

    # ultra-dark subtle grid
    for x in range(72, W, 60):
        d.line([(x, 0), (x, H)], fill=(34, 60, 88), width=1)
    for y in range(72, H, 60):
        d.line([(0, y), (W, y)], fill=(34, 60, 88), width=1)

    # outer frame
    d.rounded_rectangle((42, 42, W-42, H-42), radius=34, outline=(96, 148, 190), width=2)

    # top title rail
    d.rectangle((72, 82, W-72, 230), outline=(84, 130, 170), width=1)
    d.text((92, 102), "神经炎症 · 单点拆解", font=ImageFont.truetype(FONT_TITLE, 52), fill=(214, 234, 250))
    d.text((94, 176), "NEUROINFLAMMATION / SYSTEM NOISE", font=ImageFont.truetype(FONT_MONO, 27), fill=(128, 177, 214))
    d.text((W-215, 104), f"P{page}/4", font=ImageFont.truetype(FONT_MONO, 30), fill=(120, 170, 208))
    return img


def p1():
    img = base_canvas(1)
    d = ImageDraw.Draw(img)

    x0, y0, x1, y1 = 86, 285, W-86, 1270
    d.rounded_rectangle((x0, y0, x1, y1), radius=24, outline=(102, 154, 194), width=2)

    mid = (y0 + y1)//2
    d.line((x0+24, mid, x1-24, mid), fill=(88, 128, 164), width=1)

    clean = []
    for x in range(x0+34, x1-34, 8):
        t = (x-(x0+34))/34
        y = y0 + 120 + int(24*math.sin(t))
        clean.append((x, y))
    d.line(clean, fill=(144, 216, 255), width=4)

    noise = []
    for x in range(x0+34, x1-34, 6):
        t = (x-(x0+34))/9
        y = mid + 180 + int(40*math.sin(t*1.7) + 33*math.sin(t*0.81+0.9))
        noise.append((x, y))
    d.line(noise, fill=(255, 153, 153), width=4)

    d.text((x0+40, y0+44), "Clean Signal", font=ImageFont.truetype(FONT_MONO, 32), fill=(139, 210, 245))
    d.text((x0+40, mid+62), "Neural Noise", font=ImageFont.truetype(FONT_MONO, 32), fill=(248, 168, 168))

    d.text((88, 1320), "脑雾真相 01：为什么你的大脑信号里全是“杂音”？", font=ImageFont.truetype(FONT_BODY, 46), fill=(224, 238, 249))
    d.text((88, 1392), "机制深度拆解系列：神经炎症篇", font=ImageFont.truetype(FONT_BODY, 36), fill=(148, 193, 224))

    out = os.path.join(OUT_DIR, "today_neuro_p1_cover.png")
    img.save(out)
    return out


def p2():
    img = base_canvas(2)
    d = ImageDraw.Draw(img)

    d.text((90, 284), "信噪比（Signal-to-Noise Ratio）理论", font=ImageFont.truetype(FONT_TITLE, 54), fill=(220, 237, 250))

    L = (86, 390, W//2-20, 1040)
    R = (W//2+20, 390, W-86, 1040)
    d.rounded_rectangle(L, radius=20, outline=(100, 160, 206), width=2)
    d.rounded_rectangle(R, radius=20, outline=(180, 126, 126), width=2)

    d.text((L[0]+30, 430), "正常状态", font=ImageFont.truetype(FONT_TITLE, 46), fill=(196, 232, 252))
    d.text((R[0]+30, 430), "脑雾状态", font=ImageFont.truetype(FONT_TITLE, 46), fill=(245, 198, 198))

    d.text((L[0]+30, 520), "有效信号", font=ImageFont.truetype(FONT_BODY, 36), fill=(175, 216, 243))
    d.rounded_rectangle((L[0]+30, 570, L[0]+400, 625), radius=12, fill=(135, 212, 252))
    d.text((L[0]+30, 658), "背景噪音", font=ImageFont.truetype(FONT_BODY, 36), fill=(175, 216, 243))
    d.rounded_rectangle((L[0]+30, 708, L[0]+220, 763), radius=12, fill=(90, 124, 158))

    d.text((R[0]+30, 520), "有效信号", font=ImageFont.truetype(FONT_BODY, 36), fill=(233, 205, 205))
    d.rounded_rectangle((R[0]+30, 570, R[0]+220, 625), radius=12, fill=(112, 139, 164))
    d.text((R[0]+30, 658), "背景噪音", font=ImageFont.truetype(FONT_BODY, 36), fill=(233, 205, 205))
    d.rounded_rectangle((R[0]+30, 708, R[0]+400, 763), radius=12, fill=(245, 142, 142))

    lines = [
        "PM视角：脑雾不是信号中断，而是信噪比过低。",
        "当背景噪音（炎症）盖过有效指令（思考），",
        "你的系统就会表现为“反应迟钝”。",
    ]
    y = 1120
    for ln in lines:
        d.text((90, y), ln, font=ImageFont.truetype(FONT_BODY, 42), fill=(214, 232, 246))
        y += 68

    out = os.path.join(OUT_DIR, "today_neuro_p2_snr.png")
    img.save(out)
    return out


def p3():
    img = base_canvas(3)
    d = ImageDraw.Draw(img)

    d.text((90, 284), "认识你的大脑“IT维护员”：小胶质细胞", font=ImageFont.truetype(FONT_TITLE, 54), fill=(220, 237, 250))

    cx, cy = W//2, 860
    d.ellipse((cx-140, cy-140, cx+140, cy+140), fill=(126, 191, 232), outline=(176, 224, 250), width=3)
    for i in range(12):
        ang = i * math.pi / 6
        x1 = cx + int(120*math.cos(ang))
        y1 = cy + int(120*math.sin(ang))
        x2 = cx + int(320*math.cos(ang))
        y2 = cy + int(320*math.sin(ang))
        d.line((x1, y1, x2, y2), fill=(145, 210, 246), width=5)
        d.ellipse((x2-12, y2-12, x2+12, y2+12), fill=(153, 216, 250))

    d.rounded_rectangle((88, 430, 576, 660), radius=18, outline=(104, 168, 206), width=2)
    d.text((116, 470), "正常时", font=ImageFont.truetype(FONT_TITLE, 46), fill=(196, 236, 254))
    d.text((116, 542), "清理碎片、保护神经", font=ImageFont.truetype(FONT_BODY, 38), fill=(166, 210, 239))

    d.rounded_rectangle((666, 430, 1154, 660), radius=18, outline=(195, 132, 132), width=2)
    d.text((694, 470), "受损时", font=ImageFont.truetype(FONT_TITLE, 46), fill=(252, 206, 206))
    d.text((694, 542), "过度活跃、误伤突触", font=ImageFont.truetype(FONT_BODY, 38), fill=(238, 184, 184))

    d.text((90, 1320), "同一维护机制，一旦失衡就会从“保护”转向“误伤”。", font=ImageFont.truetype(FONT_BODY, 42), fill=(214, 232, 246))

    out = os.path.join(OUT_DIR, "today_neuro_p3_microglia.png")
    img.save(out)
    return out


def p4():
    img = base_canvas(4)
    d = ImageDraw.Draw(img)

    d.text((90, 284), "哪些变量在给你的大脑“制造噪音”？", font=ImageFont.truetype(FONT_TITLE, 54), fill=(220, 237, 250))

    items = [
        ("01", "长期高压", "皮质醇过载"),
        ("02", "超加工食物", "脂多糖入循环"),
        ("03", "蓝光污染", "褪黑素抑制"),
    ]

    y = 420
    for idx, title, desc in items:
        d.rounded_rectangle((88, y, W-88, y+290), radius=22, outline=(102, 154, 194), width=2)
        d.ellipse((116, y+44, 214, y+142), fill=(122, 196, 238), outline=(176, 224, 250), width=2)
        d.text((145, y+72), idx, font=ImageFont.truetype(FONT_MONO, 36), fill=(23, 51, 72))
        d.text((250, y+58), title, font=ImageFont.truetype(FONT_TITLE, 56), fill=(213, 235, 250))
        d.text((250, y+146), desc, font=ImageFont.truetype(FONT_BODY, 42), fill=(166, 210, 239))
        y += 340

    out = os.path.join(OUT_DIR, "today_neuro_p4_triggers.png")
    img.save(out)
    return out


def main():
    outs = [p1(), p2(), p3(), p4()]
    for p in outs:
        print(p)


if __name__ == "__main__":
    main()
