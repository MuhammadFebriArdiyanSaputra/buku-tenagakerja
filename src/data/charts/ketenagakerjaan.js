import { barOptions, pieOptions, lineOptions, formatId } from "./helpers";

const AGE_GROUPS = ["15-19", "20-24", "25-29", "30-34", "35-39", "40-44", "45-49", "50-54", "55-59", "60+"];
const EDU_GROUPS = ["≤ SD", "SLTP", "SLTA Umum", "SLTA Kejuruan", "Diploma I/II/III", "Universitas"];
const EDU_SHORT = ["≤ SD", "SLTP", "SLTA Umum", "SLTA Kejuruan", "DI/II/III", "Universitas"];
const pctTick = (v) => `${v}%`;

export const KETENAGAKERJAAN_CHARTS = {
    "kondisi_ketenagakerjaan/menurut-kelompok-umur.json": {
        charts: [{
            type: "bar",
            options: barOptions("Populasi Usia Kerja per Kelompok Umur (2024)", { tickFormat: formatId }),
            data: {
                labels: AGE_GROUPS,
                datasets: [{
                    label: "Jumlah Penduduk Usia Kerja Tahun 2024",
                    data: [725818, 726751, 746088, 742770, 731718, 689271, 646759, 568956, 474865, 1043223],
                    backgroundColor: "rgba(20, 83, 45, 0.7)",
                    borderColor: "rgba(20, 83, 45, 1)",
                    borderWidth: 1,
                }],
            },
        }],
    },

    "kondisi_ketenagakerjaan/menurut-tingkat-pendidikan.json": {
        layout: "split",
        charts: [{
            type: "doughnut",
            options: pieOptions(["Proporsi Penduduk Usia Kerja", "per Tingkat Pendidikan (2024)"]),
            data: {
                labels: EDU_GROUPS,
                datasets: [{
                    label: "Jumlah Penduduk",
                    data: [2495516, 1898790, 1461001, 691099, 105450, 444363],
                    backgroundColor: ["#dcfce7", "#bbf7d0", "#86efac", "#4ade80", "#22c55e", "#16a34a"],
                    borderColor: "#ffffff",
                    borderWidth: 2,
                }],
            },
        }],
    },

    "kondisi_ketenagakerjaan/AK-menurut-kelompok-umur.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jumlah Angkatan Kerja per Kelompok Umur (2024)", { tickFormat: formatId }),
            data: {
                labels: AGE_GROUPS,
                datasets: [{
                    label: "Jumlah Angkatan Kerja Tahun 2024",
                    data: [227330, 521143, 540114, 570325, 574774, 570260, 541640, 465543, 374237, 611384],
                    backgroundColor: "rgba(5, 150, 105, 0.7)",
                    borderColor: "rgba(4, 120, 87, 1)",
                    borderWidth: 1,
                }],
            },
        }],
    },

    "kondisi_ketenagakerjaan/AK-menurut-tingkat-pendidikan.json": {
        layout: "split",
        charts: [{
            type: "doughnut",
            options: pieOptions(["Proporsi Angkatan Kerja", "per Tingkat Pendidikan (2024)"]),
            data: {
                labels: EDU_GROUPS,
                datasets: [{
                    label: "Jumlah Angkatan Kerja",
                    data: [1737470, 1175301, 1072042, 545065, 84678, 382194],
                    backgroundColor: ["#fecaca", "#fca5a5", "#f87171", "#ef4444", "#dc2626", "#b91c1c"],
                    borderColor: "#ffffff",
                    borderWidth: 2,
                }],
            },
        }],
    },

    "kondisi_ketenagakerjaan/TP-menurut-kelompok-umur.json": {
        charts: [{
            type: "line",
            options: lineOptions("TPAK per Kelompok Umur (2024)", { tickFormat: pctTick }),
            data: {
                labels: [...AGE_GROUPS.slice(0, 9), "65+"],
                datasets: [
                    {
                        label: "Laki-laki",
                        data: [38.37, 83.15, 91.45, 95.2, 96.19, 97.81, 98.24, 97.2, 94.05, 78.63],
                        borderColor: "rgb(59, 130, 246)",
                        backgroundColor: "rgba(59, 130, 246, 0.5)",
                        tension: 0.1,
                    },
                    {
                        label: "Perempuan",
                        data: [23.82, 59.57, 52.51, 57.61, 60.35, 67.07, 68.78, 66.02, 62.8, 42.73],
                        borderColor: "rgb(236, 72, 153)",
                        backgroundColor: "rgba(236, 72, 153, 0.5)",
                        tension: 0.1,
                    },
                    {
                        label: "Total",
                        data: [31.32, 71.71, 72.39, 76.78, 78.55, 82.73, 83.75, 81.82, 78.81, 60.97],
                        borderColor: "rgb(22, 163, 74)",
                        backgroundColor: "rgba(22, 163, 74, 0.5)",
                        tension: 0.1,
                        borderWidth: 3,
                    },
                ],
            },
        }],
    },

    "kondisi_ketenagakerjaan/TP-menurut-tingkat-pendidikan.json": {
        charts: [{
            type: "bar",
            options: barOptions("TPAK per Tingkat Pendidikan (2024)", { horizontal: true, tickFormat: pctTick }),
            data: {
                labels: EDU_SHORT,
                datasets: [{
                    label: "Tingkat Partisipasi Angkatan Kerja (%) Tahun 2024",
                    data: [69.62, 61.9, 73.38, 78.87, 80.3, 86.01],
                    backgroundColor: "rgba(132, 100, 219, 0.7)",
                    borderColor: "rgba(107, 33, 168, 1)",
                    borderWidth: 1,
                }],
            },
        }],
    },

    "penduduk_bekerja/menurut-umur.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jumlah Penduduk Bekerja per Kelompok Umur (2024)", { tickFormat: formatId }),
            data: {
                labels: AGE_GROUPS,
                datasets: [{
                    label: "Jumlah Penduduk Bekerja (2024)",
                    data: [183271, 440935, 508080, 558099, 566807, 560926, 533907, 462707, 370301, 602556],
                    backgroundColor: "rgba(107, 33, 168, 0.7)",
                    borderColor: "rgba(107, 33, 168, 1)",
                    borderWidth: 1,
                }],
            },
        }],
    },

    "penduduk_bekerja/menurut-tingkat-pendidikan.json": {
        layout: "split",
        charts: [{
            type: "doughnut",
            options: pieOptions(["Proporsi Penduduk Bekerja", "per Tingkat Pendidikan (2024)"]),
            data: {
                labels: EDU_SHORT,
                datasets: [{
                    label: "Jumlah Penduduk Bekerja",
                    data: [1700900, 1137074, 1005949, 497092, 81310, 365264],
                    backgroundColor: ["#e0e7ff", "#c7d2fe", "#a5b4fc", "#818cf8", "#6366f1", "#4f46e5"],
                    borderColor: "#ffffff",
                    borderWidth: 2,
                }],
            },
        }],
    },

    "penduduk_bekerja/menurut-jenis-pekerjaan.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jumlah Penduduk Bekerja per Jenis Pekerjaan (2024)", { horizontal: true, tickFormat: formatId }),
            data: {
                labels: [
                    "Profesional/Teknisi", "Kepemimpinan", "Tata Usaha", "Usaha Penjualan",
                    "Usaha Jasa", "Tani/Kebun/Ternak", "Produksi/Operator", "Lainnya (TNI/POLRI)",
                ],
                datasets: [{
                    label: "Jumlah Penduduk Bekerja (2024)",
                    data: [293122, 39739, 200935, 970019, 241198, 1892047, 1109168, 41361],
                    backgroundColor: "rgba(2, 132, 199, 0.7)",
                    borderColor: "rgba(3, 105, 161, 1)",
                    borderWidth: 1,
                }],
            },
        }],
    },

    "penduduk_bekerja/menurut-status-pekerjaan.json": {
        layout: "split",
        charts: [{
            type: "pie",
            options: pieOptions(["Proporsi Penduduk Bekerja", "per Status Pekerjaan (2024)"]),
            data: {
                labels: [
                    "Berusaha sendiri", "Dibantu pekerja tidak tetap", "Dibantu pekerja tetap",
                    "Buruh/Karyawan", "Pekerja bebas pertanian", "Pekerja bebas non-pertanian", "Pekerja keluarga",
                ],
                datasets: [{
                    label: "Jumlah Penduduk Bekerja",
                    data: [1012029, 890711, 143048, 1334427, 287725, 279306, 840343],
                    backgroundColor: ["#fde68a", "#fcd34d", "#fbbf24", "#f59e0b", "#d97706", "#b45309", "#92400e"],
                    borderColor: "#ffffff",
                    borderWidth: 2,
                }],
            },
        }],
    },

    "penduduk_bekerja/menurut-sektor-lapangan-usaha.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jumlah Penduduk Bekerja per Sektor Lapangan Usaha (2024)", { horizontal: true, tickFormat: formatId }),
            data: {
                labels: [
                    "Pertanian", "Pertambangan", "Industri", "Listrik/Gas/Air", "Pengadaan Air/Sampah",
                    "Konstruksi", "Perdagangan", "Transportasi", "Akomodasi", "Informasi & Komunikasi",
                    "Jasa Keuangan", "Real Estat", "Jasa Perusahaan", "Pemerintahan",
                    "Jasa Pendidikan", "Jasa Kesehatan", "Jasa Lainnya",
                ],
                datasets: [{
                    label: "Jumlah Penduduk Bekerja (2024)",
                    data: [
                        1942346, 42379, 415003, 9866, 17098, 251326, 939789, 195598,
                        254298, 26012, 39209, 5457, 44703, 149616, 206299, 57603, 190987,
                    ],
                    backgroundColor: "rgba(13, 148, 136, 0.7)",
                    borderColor: "rgba(15, 118, 110, 1)",
                    borderWidth: 1,
                }],
            },
        }],
    },

    "pengangguran/TPT-menurut-pendidikan.json": {
        charts: [{
            type: "bar",
            options: barOptions("TPT per Tingkat Pendidikan (2024)", { tickFormat: pctTick }),
            data: {
                labels: EDU_SHORT,
                datasets: [{
                    label: "Tingkat Pengangguran Terbuka (%) Tahun 2024",
                    data: [2.1, 3.25, 6.17, 8.8, 3.98, 4.43],
                    backgroundColor: "rgba(190, 18, 60, 0.7)",
                    borderColor: "rgba(159, 18, 57, 1)",
                    borderWidth: 1,
                }],
            },
        }],
    },

    "pengangguran/JPT-menurut-pendidikan.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jumlah Pengangguran Terbuka per Tingkat Pendidikan (2024)", { tickFormat: formatId }),
            data: {
                labels: EDU_SHORT,
                datasets: [{
                    label: "Jumlah Pengangguran Terbuka (2024)",
                    data: [36570, 38227, 66093, 47973, 3368, 16930],
                    backgroundColor: "rgba(224, 6, 22, 0.7)",
                    borderColor: "rgba(185, 28, 28, 1)",
                    borderWidth: 1,
                }],
            },
        }],
    },
};
