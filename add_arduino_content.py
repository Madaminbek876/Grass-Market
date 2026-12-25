from docx import Document
from docx.shared import Cm, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.section import WD_SECTION
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from PIL import Image, ImageDraw, ImageFont

SOURCE = "sensorlar_yordamida_piyodalar_otish_yolagi_toldirilgan.docx"
IMAGE = "piyodalar_sensor_sxemasi.png"

def font(size, bold=False):
    candidates = [
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
        "C:/Windows/Fonts/calibrib.ttf" if bold else "C:/Windows/Fonts/calibri.ttf",
    ]
    for candidate in candidates:
        try:
            return ImageFont.truetype(candidate, size)
        except OSError:
            pass
    return ImageFont.load_default()

def box(draw, xy, title, body, fill, title_font, body_font):
    x1, y1, x2, y2 = xy
    draw.rounded_rectangle(xy, radius=22, fill=fill, outline="#17324D", width=3)
    draw.text((x1 + 18, y1 + 14), title, font=title_font, fill="#102A43")
    draw.multiline_text((x1 + 18, y1 + 62), body, font=body_font, fill="#243B53", spacing=8)

def arrow(draw, start, end, label, label_pos, draw_font):
    draw.line([start, end], fill="#2563EB", width=6)
    import math
    angle = math.atan2(end[1] - start[1], end[0] - start[0])
    side = 18
    pts = [end,
           (end[0] - side * math.cos(angle - 0.55), end[1] - side * math.sin(angle - 0.55)),
           (end[0] - side * math.cos(angle + 0.55), end[1] - side * math.sin(angle + 0.55))]
    draw.polygon(pts, fill="#2563EB")
    draw.text(label_pos, label, font=draw_font, fill="#1D4ED8")

def make_diagram():
    im = Image.new("RGB", (1800, 1040), "#F8FAFC")
    draw = ImageDraw.Draw(im)
    title_font = font(38, True)
    box_title = font(31, True)
    body_font = font(25)
    small = font(22, True)
    draw.text((70, 38), "Sensorli piyodalar o'tish yo'lagi — ulanish sxemasi", font=title_font, fill="#102A43")
    box(draw, (80, 180, 470, 410), "PIR sensori", "VCC → 5V\nGND → GND\nOUT → D2", "#E0F2FE", box_title, body_font)
    box(draw, (80, 620, 470, 880), "HC-SR04 ultratovush", "VCC → 5V\nGND → GND\nTRIG → D3\nECHO → D4", "#DCFCE7", box_title, body_font)
    box(draw, (680, 330, 1130, 720), "ARDUINO UNO", "D2  ← PIR OUT\nD3  → HC-SR04 TRIG\nD4  ← HC-SR04 ECHO\nD8–D13 → chiqishlar", "#FEF3C7", box_title, body_font)
    box(draw, (1350, 140, 1720, 430), "Transport svetofori", "Qizil LED → D8\nSariq LED → D9\nYashil LED → D10", "#FEE2E2", box_title, body_font)
    box(draw, (1350, 610, 1720, 900), "Piyoda svetofori", "Qizil LED → D11\nYashil LED → D12\nBuzzer → D13", "#EDE9FE", box_title, body_font)
    arrow(draw, (470, 295), (680, 445), "piyoda aniqlandi", (485, 335), small)
    arrow(draw, (470, 750), (680, 595), "masofa nazorati", (480, 670), small)
    arrow(draw, (1130, 470), (1350, 305), "svetofor signallari", (1135, 360), small)
    arrow(draw, (1130, 610), (1350, 755), "ruxsat / buzzer", (1145, 700), small)
    draw.text((80, 955), "Eslatma: LEDlar uchun 220 Ω rezistor qo'llang. Bu maket sxemasi; haqiqiy yo'l svetofori uchun sertifikatlangan kontroller zarur.", font=font(21), fill="#475569")
    im.save(IMAGE, quality=95)

def shade(paragraph, fill):
    p_pr = paragraph._p.get_or_add_pPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    p_pr.append(shd)

CODE = '''// Sensorli piyodalar o'tish yo'lagi (Arduino UNO)
// PIR OUT=D2, HC-SR04 TRIG=D3, ECHO=D4
// Avto LED: qizil=D8, sariq=D9, yashil=D10
// Piyoda LED: qizil=D11, yashil=D12, buzzer=D13

const byte PIR = 2, TRIG = 3, ECHO = 4;
const byte CAR_RED = 8, CAR_YELLOW = 9, CAR_GREEN = 10;
const byte PED_RED = 11, PED_GREEN = 12, BUZZER = 13;
const unsigned long PED_TIME = 8000; // piyoda uchun ruxsat vaqti, ms

long distanceCm() {
  digitalWrite(TRIG, LOW); delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long duration = pulseIn(ECHO, HIGH, 30000);
  return duration ? duration * 0.034 / 2 : 999;
}

void normalMode() {
  digitalWrite(CAR_GREEN, HIGH); digitalWrite(CAR_YELLOW, LOW); digitalWrite(CAR_RED, LOW);
  digitalWrite(PED_RED, HIGH); digitalWrite(PED_GREEN, LOW);
}

void pedestrianCrossing() {
  digitalWrite(CAR_GREEN, LOW); digitalWrite(CAR_YELLOW, HIGH); delay(2000);
  digitalWrite(CAR_YELLOW, LOW); digitalWrite(CAR_RED, HIGH);
  digitalWrite(PED_RED, LOW); digitalWrite(PED_GREEN, HIGH);
  unsigned long started = millis();
  while (millis() - started < PED_TIME || distanceCm() < 80) {
    tone(BUZZER, 1800, 120); delay(500); // piyoda yo'lakda bo'lsa vaqt uzayadi
  }
  digitalWrite(PED_GREEN, LOW); digitalWrite(PED_RED, HIGH); delay(1000);
}

void setup() {
  pinMode(PIR, INPUT); pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);
  for (byte pin = CAR_RED; pin <= BUZZER; pin++) pinMode(pin, OUTPUT);
  normalMode();
}

void loop() {
  if (digitalRead(PIR) == HIGH || distanceCm() < 100) {
    delay(300); // qisqa xalaqitlarni filtrlash
    if (digitalRead(PIR) == HIGH || distanceCm() < 100) pedestrianCrossing();
    normalMode();
    delay(1500); // takroriy chaqiruvdan himoya
  }
}'''

make_diagram()
doc = Document(SOURCE)
doc.add_page_break()
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("SENSORLI ISHLASH SXEMASI")
r.bold = True; r.font.size = Pt(15)
doc.add_picture(IMAGE, width=Cm(16.5))
cap = doc.add_paragraph("1-rasm. Arduino Uno, PIR va HC-SR04 sensorlari asosidagi maket ulanish sxemasi.")
cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
cap.runs[0].italic = True; cap.runs[0].font.size = Pt(10)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("ARDUINO KODI")
r.bold = True; r.font.size = Pt(15)
for line in CODE.splitlines():
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.space_before = Pt(0)
    shade(p, "F1F5F9")
    run = p.add_run(line if line else " ")
    run.font.name = "Consolas"; run._element.rPr.rFonts.set(qn("w:eastAsia"), "Consolas")
    run.font.size = Pt(8)
doc.save(SOURCE)
print(SOURCE)
