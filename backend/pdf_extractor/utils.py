from PyPDF2 import PdfReader
import pytesseract
from pdf2image import convert_from_bytes

def extract_text_from_pdf(file):
    try:
        reader = PdfReader(file)
        text = "".join([p.extract_text() or "" for p in reader.pages])
        if text.strip():
            return text
    except Exception:
        pass

    try:
        file.seek(0)
        images = convert_from_bytes(file.read())
        text = ""
        for image in images:
            text += pytesseract.image_to_string(image, lang='hun')
        return text
    except Exception as e:
        print(f"OCR feldolgozási hiba: {e}")
        return ""
