import axios from "axios"
import type { ExtractResult } from "../types/ExtractResult.ts";

export async function uploadPdf(file: File): Promise<ExtractResult> {
    const formData = new FormData();
    formData.append("file", file);

    try {
        const response = await axios.post("http://localhost:8000/api/extract/", formData, {
            headers: { "Content-Type": "multipart/form-data" },
            responseType: "text",
        });

        const cleaned = response.data
            .replace(/```json|```/g, "")
            .trim();

        const parsed = JSON.parse(cleaned);
        return parsed;
    } catch (error) {
        console.error("Feldolgozási hiba:", error);
        throw error;
    }
}