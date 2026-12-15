import { useState } from "react";
import {
    FaBookOpen,
    FaUsers,
    FaChartLine,
    FaChartBar,
    FaChartPie,
    FaBuilding,
    FaBalanceScale,
    FaIndustry,
    FaDoorClosed,
    FaBriefcase,
} from "react-icons/fa";
import { useFetchJson } from "../hooks/useFetchJson";

const ICON_MAP = {
    PENDAHULUAN: <FaBookOpen className="mr-3 text-teal-600 shrink-0" />,
    "DATA PEGAWAI DINAS": <FaUsers className="mr-3 text-teal-600 shrink-0" />,
    "KONDISI KETENAGAKERJAAN": <FaChartBar className="mr-3 text-teal-600 shrink-0" />,
    "PENDUDUK BEKERJA": <FaBriefcase className="mr-3 text-teal-600 shrink-0" />,
    PENGANGGURAN: <FaChartLine className="mr-3 text-teal-600 shrink-0" />,
    "PELATIHAN DAN PEMAGANGAN": <FaIndustry className="mr-3 text-teal-600 shrink-0" />,
    "PENEMPATAN & PENCARIAN KERJA": <FaBuilding className="mr-3 text-teal-600 shrink-0" />,
    "TENAGA KERJA ASING (TKA)": <FaUsers className="mr-3 text-teal-600 shrink-0" />,
    "DATA PERUSAHAAN": <FaBuilding className="mr-3 text-teal-600 shrink-0" />,
    "NORMA DAN REGULASI KERJA": <FaBalanceScale className="mr-3 text-teal-600 shrink-0" />,
    "HUBUNGAN INDUSTRIAL & UMP": <FaChartPie className="mr-3 text-teal-600 shrink-0" />,
    PENUTUP: <FaDoorClosed className="mr-3 text-teal-600 shrink-0" />,
};

export default function Sidebar({ activeFile, onSelect }) {
    const { data: menu, loading, error } = useFetchJson("/data/navigation.json");
    const [openSections, setOpenSections] = useState({});

    const toggleSection = (title) => {
        setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
    };

    const renderItem = (item, key, parentTitle) => (
        <li key={key}>
            <div className="flex items-start">
                <span className="mr-2 text-slate-500 leading-5">•</span>
                <div className="flex-1">
                    {!item.children ? (
                        <button
                            onClick={() => onSelect({ ...item, parentTitle })}
                            className={`hover:text-teal-600 whitespace-pre-line text-left text-slate-700 ${
                                activeFile === item.file ? "font-bold text-teal-700" : ""
                            }`}
                        >
                            {item.title}
                        </button>
                    ) : (
                        <span className="font-medium whitespace-pre-line text-slate-800">
                            {item.title}
                        </span>
                    )}
                </div>
            </div>
            {item.children && (
                <ul className="ml-4 mt-1 space-y-1">
                    {item.children.map((child, idx) => renderItem(child, idx, item.title))}
                </ul>
            )}
        </li>
    );

    return (
        <aside className="bg-white p-4 rounded-lg shadow-md h-full overflow-auto max-h-screen">
            <h1 className="text-xl font-bold mb-4 text-teal-800 flex items-center">
                <FaBookOpen className="mr-2 shrink-0" />
                Buku Tenaga Kerja
            </h1>

            {loading && <p className="text-sm text-slate-500">Memuat menu...</p>}
            {error && <p className="text-sm text-red-500">Gagal memuat menu.</p>}

            <ul className="space-y-2">
                {menu?.map((section, idx) => {
                    const subItems = section.children || section.items || [];
                    return (
                        <li key={idx}>
                            <button
                                onClick={() => toggleSection(section.title)}
                                className="font-semibold w-full text-left text-slate-800 hover:bg-teal-50 flex items-center p-2 rounded-md"
                            >
                                {ICON_MAP[section.title] || (
                                    <FaBookOpen className="mr-3 text-teal-600 shrink-0" />
                                )}
                                <span className="flex-1">{section.title}</span>
                            </button>
                            {openSections[section.title] && (
                                <ul className="ml-6 mt-1 text-sm space-y-1 border-l-2 border-slate-200 pl-4">
                                    {subItems.map((item, i) => renderItem(item, i, section.title))}
                                </ul>
                            )}
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
}
