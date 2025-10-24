import os
import re
import json
from dotenv import load_dotenv
import google.generativeai as genai
from rest_framework.views import APIView
from rest_framework.response import Response
from .utils import extract_text_from_pdf

class ExtractView(APIView):
    def post(self, request):
        pdf_file = request.FILES.get("file")
        if not pdf_file:
            return Response({"error": "Nincs feltöltött fájl."}, status=400)

        text = extract_text_from_pdf(pdf_file)

        if not text.strip():
            return Response({"error": "A PDF nem tartalmazott olvasható szöveget."}, status=400)

        api_key = os.getenv("GOOGLE_API_KEY")
        if not api_key:
            return Response({"error": "Google API key not found"}, status=500)

        genai.configure(api_key=api_key)
        model = genai.GenerativeModel("gemini-2.5-flash")

        prompt = f"""
        Elemezd az alábbi termékleírást, és add vissza az allergéneket és a tápérték jellemzőket
        pontos JSON formátumban a következő struktúrával:

        {{
          "allergenek": {{
            "gluten": boolean,
            "tojas": boolean,
            "rak": boolean,
            "hal": boolean,
            "foldimogyoro": boolean,
            "szoja": boolean,
            "tej": boolean,
            "diofelek": boolean,
            "zeller": boolean,
            "mustar": boolean
          }},
          "tapertek": {{
            "energia": "string",
            "zsir": "string",
            "szenhidrat": "string",
            "cukor": "string",
            "feherje": "string",
            "natrium": "string"
          }}
        }}

        Csak a JSON-t add vissza, magyarázat nélkül.

        Szöveg:
        {text}
        """

        response = model.generate_content(prompt)
        raw = response.text or ""

        clean_text = re.sub(r"```json|```", "", raw).strip()

        try:
            data = json.loads(clean_text)
        except json.JSONDecodeError:
            data = {"raw_output": clean_text}

        return Response(data)
