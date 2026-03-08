// lib/loadData.ts
// NOTE: When running `npm run dev` from inside the Frontend/ folder,
// process.cwd() = .../Heart-Disease-Analysis-with-Tableau/Frontend
// so '../data/' correctly points to the project-root /data/ folder.
import Papa from "papaparse";
import fs from "fs";
import path from "path";
import { HeartRecord } from "./dataUtils";

export function loadHeartData(): HeartRecord[] {
    // Look for CSV one level up → project root's /data/ folder
    const csvPath = path.join(
        process.cwd(),
        "..",
        "data",
        "heart_disease_cleaned.csv",
    );
    const csv = fs.readFileSync(csvPath, "utf8");
    const { data } = Papa.parse<HeartRecord>(csv, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
    });
    return data.filter(
        (row) => row.HeartDisease === "Yes" || row.HeartDisease === "No",
    );
}
