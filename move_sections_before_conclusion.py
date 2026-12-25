from docx import Document

PATH = "sensorlar_yordamida_piyodalar_otish_yolagi_toldirilgan.docx"
doc = Document(PATH)

paragraphs = doc.paragraphs
start = next((i for i, p in enumerate(paragraphs) if p.text.strip() == "SENSORLI ISHLASH SXEMASI"), None)
conclusion = next((i for i, p in enumerate(paragraphs) if p.text.strip() == "XULOSA"), None)

if start is None or conclusion is None:
    raise RuntimeError("Kerakli bo'lim topilmadi.")
if start < conclusion:
    print("Bo'limlar allaqachon xulosadan oldinda.")
else:
    body = doc._element.body
    # Include the page-break paragraph immediately before the schematic heading.
    first = paragraphs[start]._p.getprevious()
    if first is None or first.tag != paragraphs[start]._p.tag:
        first = paragraphs[start]._p
    items = []
    current = first
    while current is not None:
        following = current.getnext()
        items.append(current)
        if following is None:
            break
        current = following
    target = doc.paragraphs[conclusion]._p
    for item in items:
        body.remove(item)
    for item in items:
        target.addprevious(item)
    doc.save(PATH)
    print("Rasm va kod XULOSA bo'limidan oldinga ko'chirildi.")
