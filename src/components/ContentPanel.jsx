import { useFetchJson } from "../hooks/useFetchJson";
import { KataPengantarPage, VisiMisiPage, TujuanSasaranPage } from "../pages/IntroPages";
import { MAP_CONFIGS } from "../data/mapConfigs";
import { PEGAWAI_CHARTS } from "../data/charts/pegawai";
import { KETENAGAKERJAAN_CHARTS } from "../data/charts/ketenagakerjaan";
import { PROGRAM_PERUSAHAAN_UMP_CHARTS } from "../data/charts/programPerusahaanUmp";
import LampungMap from "./LampungMap";
import ChartPage from "./ChartPage";
import DataTable from "./DataTable";

const INTRO_PAGES = {
    "pendahuluan/kata-pengantar.json": KataPengantarPage,
    "pendahuluan/visi-misi.json": VisiMisiPage,
    "pendahuluan/tujuan-sasaran.json": TujuanSasaranPage,
};

const CHART_CONFIGS = {
    ...PEGAWAI_CHARTS,
    ...KETENAGAKERJAAN_CHARTS,
    ...PROGRAM_PERUSAHAAN_UMP_CHARTS,
};

export default function ContentPanel({ selectedItem }) {
    const fileUrl = selectedItem?.file ? `/data/${selectedItem.file}` : null;
    const { data, loading } = useFetchJson(fileUrl);

    const handleExportPdf = () => {
        window.print();
    };

    const renderContent = () => {
        if (!selectedItem) {
            return (
                <div className="text-center p-6 sm:p-8 text-slate-600">
                    Selamat Datang! Silakan pilih item dari menu di samping untuk melihat data.
                </div>
            );
        }

        const { file } = selectedItem;
        const IntroComponent = INTRO_PAGES[file];
        if (IntroComponent) return <IntroComponent />;

        const mapConfig = MAP_CONFIGS[file];
        if (mapConfig) {
            return <LampungMap {...mapConfig} dataFromHtml={data} selectedItem={selectedItem} />;
        }

        const chartConfig = CHART_CONFIGS[file];
        if (chartConfig) {
            return <ChartPage {...chartConfig} dataFromHtml={data} selectedItem={selectedItem} />;
        }

        return <DataTable data={data} selectedItem={selectedItem} />;
    };

    return (
        <main className="p-4 sm:p-6 rounded-lg shadow-md bg-white overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4">
                <div className="min-w-0">
                    {selectedItem && (
                        <>
                            <h2 className="text-lg sm:text-2xl font-bold whitespace-pre-line text-slate-800 break-words">
                                {data?.judul || selectedItem.title}
                            </h2>
                            {selectedItem.parentTitle && (
                                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                                    {selectedItem.parentTitle}
                                </p>
                            )}
                        </>
                    )}
                </div>
                {selectedItem && (
                    <button
                        onClick={handleExportPdf}
                        disabled={loading}
                        className="no-print w-full sm:w-auto justify-center bg-teal-600 text-white text-sm sm:text-base font-semibold py-2 px-4 rounded hover:bg-teal-700 disabled:bg-slate-400 flex items-center gap-2 transition-colors shrink-0"
                    >
                        Ekspor ke PDF
                    </button>
                )}
            </div>

            <div id="konten-pdf" className="border-t border-slate-200 pt-4 sm:pt-6">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-10">
                        <div className="w-8 h-8 border-4 border-teal-400 border-t-transparent rounded-full animate-spin mb-2" />
                        <p className="text-sm text-slate-500">Memuat data...</p>
                    </div>
                ) : (
                    renderContent()
                )}
            </div>
        </main>
    );
}
