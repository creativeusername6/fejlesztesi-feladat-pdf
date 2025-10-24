import React from "react";
import type {ExtractResult} from "../types/ExtractResult";

const ResultTable: React.FC<{ data: ExtractResult }> = ({ data }) => {
    return (
        <div style={{ marginTop: "2rem", textAlign: "left" }}>
            <h3>Allergének</h3>
            <table border={1} cellPadding={6}>
                <tbody>
                {Object.entries(data.allergenek).map(([key, value]) => (
                    <tr key={key}>
                        <td>{key}</td>
                        <td>{value ? "Tartalmaz" : "Nem tartalmaz"}</td>
                    </tr>
                ))}
                </tbody>
            </table>

            <h3 style={{ marginTop: "1rem" }}>Tápérték adatok</h3>
            <table border={1} cellPadding={6}>
                <tbody>
                {Object.entries(data.tapertek).map(([key, value]) => (
                    <tr key={key}>
                        <td>{key}</td>
                        <td>{value || "-"}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default ResultTable;