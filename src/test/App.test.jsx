import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import App from "../App";
import DataTable from "../components/DataTable";
import StatCard from "../components/StatCard";

describe("Komponen UI", () => {
    beforeEach(() => {
        vi.stubGlobal(
            "fetch",
            vi.fn(() =>
                Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve([]),
                })
            )
        );
    });

    it("merender App dan pesan selamat datang", () => {
        render(<App />);
        expect(screen.getByText(/Buku Tenaga Kerja/i)).toBeInTheDocument();
        expect(screen.getByText(/Selamat Datang!/i)).toBeInTheDocument();
    });

    it("merender StatCard dengan judul dan nilai", () => {
        render(<StatCard title="Total PNS" value="166" />);
        expect(screen.getByText("Total PNS")).toBeInTheDocument();
        expect(screen.getByText("166")).toBeInTheDocument();
    });

    it("merender DataTable dengan kolom dan baris", () => {
        render(
            <DataTable
                selectedItem={{ title: "Uji Tabel" }}
                data={{
                    kolom: ["Kabupaten", "Jumlah"],
                    data: [["Metro", "100"]],
                }}
            />
        );
        expect(screen.getByText("Kabupaten")).toBeInTheDocument();
        expect(screen.getByText("Metro")).toBeInTheDocument();
        expect(screen.getByText("100")).toBeInTheDocument();
    });
});
