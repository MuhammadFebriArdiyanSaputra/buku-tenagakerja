import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";

const DATA_DIR = resolve(process.cwd(), "public/data");

function collectFiles(items, acc = []) {
    for (const item of items) {
        if (item.file) acc.push(item.file);
        if (item.children) collectFiles(item.children, acc);
        if (item.items) collectFiles(item.items, acc);
    }
    return acc;
}

describe("Data integritas public/data", () => {
    it("navigation.json valid dan semua file JSON yang dirujuk tersedia", () => {
        const navPath = resolve(DATA_DIR, "navigation.json");
        expect(existsSync(navPath)).toBe(true);

        const nav = JSON.parse(readFileSync(navPath, "utf-8"));
        expect(Array.isArray(nav)).toBe(true);

        const files = collectFiles(nav);
        expect(files.length).toBeGreaterThan(0);

        for (const relFile of files) {
            const fullPath = resolve(DATA_DIR, relFile);
            expect(existsSync(fullPath), `File hilang: ${relFile}`).toBe(true);
            expect(() => JSON.parse(readFileSync(fullPath, "utf-8"))).not.toThrow();
        }
    });

    it("GeoJSON Provinsi Lampung valid", () => {
        const geoPath = resolve(DATA_DIR, "Kabupaten-Kota (Provinsi Lampung).geojson");
        expect(existsSync(geoPath)).toBe(true);
        const geo = JSON.parse(readFileSync(geoPath, "utf-8"));
        expect(geo.type).toBe("FeatureCollection");
        expect(Array.isArray(geo.features)).toBe(true);
    });
});
