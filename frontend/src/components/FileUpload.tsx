import React, { useState } from "react";
import { uploadPdf } from "../api/extractor";
import type {ExtractResult} from "../types/ExtractResult";
import ResultTable from "./ResultTable";

const FileUpload: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<ExtractResult | null>(null);
    const [loading, setLoading] = useState(false);

    const handleUpload = async () => {
        if (!file) return alert("Kérlek válassz egy PDF-et!");
        setLoading(true);
        try {
            const data = await uploadPdf(file);
            setResult(data);
        } catch {
            alert("Hiba történt a feltöltés során.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <button onClick={handleUpload} disabled={!file || loading}>
                {loading ? "..." : "Feltöltés"}
            </button>

            {result && <ResultTable data={result} />}
        </div>
    )
}

export default FileUpload;