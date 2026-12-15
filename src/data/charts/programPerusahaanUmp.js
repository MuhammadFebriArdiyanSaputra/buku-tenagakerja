import { barOptions, pieOptions, lineOptions, formatId } from "./helpers";

const pemaganganConfig = (year, labels, peserta, terserap) => ({
    charts: [{
        type: "bar",
        options: barOptions(`Jumlah Peserta Pemagangan dan Penyerapan (${year})`, { horizontal: true, legend: true }),
        data: {
            labels,
            datasets: [
                { label: "Jumlah Peserta", data: peserta, backgroundColor: "rgba(37, 99, 235, 0.7)" },
                { label: "Yang Terserap", data: terserap, backgroundColor: "rgba(22, 163, 74, 0.7)" },
            ],
        },
    }],
});

const TKA_TREND = {
    labels: ["2022", "2023", "2024"],
    datasets: [{
        label: "Total TKA",
        data: [135, 128, 91],
        borderColor: "rgb(190, 18, 60)",
        backgroundColor: "rgba(190, 18, 60, 0.5)",
    }],
};

const tkaConfig = (year, labels, data) => ({
    gridClass: "grid-cols-1 lg:grid-cols-3",
    charts: [
        {
            type: "line",
            className: "lg:col-span-1",
            options: lineOptions("Total TKA per Tahun", { legend: false, beginAtZero: true }),
            data: TKA_TREND,
        },
        {
            type: "bar",
            className: "lg:col-span-2",
            options: barOptions(`Top 10 Perusahaan Pengguna TKA (${year})`, { horizontal: true }),
            data: {
                labels,
                datasets: [{ label: "Jumlah TKA", data, backgroundColor: "rgba(190, 18, 60, 0.7)" }],
            },
        },
    ],
});

const TOP5_PP_PKB = [
    { label: "B. Lampung", pp: 838, pkb: 254, lks: 143 },
    { label: "Lamsel", pp: 183, pkb: 73, lks: 56 },
    { label: "Lamteng", pp: 131, pkb: 47, lks: 26 },
    { label: "Metro", pp: 108, pkb: 32, lks: 18 },
    { label: "Lampura", pp: 70, pkb: 27, lks: 19 },
];

export const PROGRAM_PERUSAHAAN_UMP_CHARTS = {
    "pelatihan_dan_pemagangan/lulusan-pelatihan.json": {
        charts: [{
            type: "line",
            options: lineOptions("Realisasi Jumlah Lulusan Pelatihan per BLK (2022-2024)", { beginAtZero: true }),
            data: {
                labels: ["2022", "2023", "2024"],
                datasets: [
                    { label: "BLK B. Lampung", data: [448, 336, 396], borderColor: "rgb(59, 130, 246)", backgroundColor: "rgba(59, 130, 246, 0.5)", tension: 0.1 },
                    { label: "BLK Kalianda", data: [356, 352, 272], borderColor: "rgb(236, 72, 153)", backgroundColor: "rgba(236, 72, 153, 0.5)", tension: 0.1 },
                    { label: "BLK Metro", data: [368, 304, 272], borderColor: "rgb(22, 163, 74)", backgroundColor: "rgba(22, 163, 74, 0.5)", tension: 0.1 },
                    { label: "BLK Way Abung", data: [276, 336, 288], borderColor: "rgb(245, 158, 11)", backgroundColor: "rgba(245, 158, 11, 0.5)", tension: 0.1 },
                ],
            },
        }],
    },

    "pelatihan_dan_pemagangan/jumlah-pelatihan-kerja-pemerintah-swasta.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jumlah Lulusan LPK per Kabupaten/Kota (2024)", { horizontal: true, legend: true, stacked: true }),
            data: {
                labels: [
                    "B.Lampung", "Lamsel", "Tanggamus", "Metro", "Lamteng", "Lamtim", "Lampura",
                    "Lambar", "Tuba", "Way Kanan", "Pringsewu", "Pesawaran", "Tuba Barat", "Mesuji", "Pesibar",
                ],
                datasets: [
                    { label: "Lulusan LPK Pemerintah", data: [396, 272, 0, 272, 0, 0, 288, 0, 0, 0, 0, 0, 0, 0, 0], backgroundColor: "rgba(34, 197, 94, 0.7)" },
                    { label: "Lulusan LPK Swasta", data: [2664, 2405, 1008, 2100, 3671, 1635, 734, 630, 172, 927, 1520, 148, 36, 85], backgroundColor: "rgba(59, 130, 246, 0.7)" },
                ],
            },
        }],
    },

    "pelatihan_dan_pemagangan/peserta-pemagangan-2022.json": pemaganganConfig(
        2022,
        ["PT. HARI KARYA", "CV. EXPERTA UTAMA", "RS. GRAHA HUSADA", "PT. RAMAYANA L.S.", "PT. FAJAR AGUNG", "PT. GRAHA KEDATON", "PT. TRANSMART", "LAINNYA"],
        [35, 38, 30, 30, 20, 20, 20, 163],
        [19, 26, 30, 21, 18, 9, 11, 146]
    ),

    "pelatihan_dan_pemagangan/peserta-pemagangan-2023.json": pemaganganConfig(
        2023,
        ["PT. SEAPI", "PTPN 7", "PT. Fermentech", "PT. Lautan Teduh", "PT. Hari Karya", "PT. Dukonst", "CV. Experta", "Hotel Nusantara", "LAINNYA"],
        [13, 10, 10, 15, 10, 10, 10, 12, 98],
        [6, 2, 2, 10, 9, 8, 7, 11, 47]
    ),

    "pelatihan_dan_pemagangan/peserta-pemagangan-2024.json": pemaganganConfig(
        2024,
        ["PT. Fermentech", "PT. Fajar Agung", "PT. Lautan Teduh", "PT. Hari Karya", "RS. Graha Husada", "RS. Urip S.", "Hotel Radisson", "Hotel Nusantara", "LAINNYA"],
        [14, 15, 10, 10, 20, 10, 20, 16, 76],
        [3, 12, 9, 10, 19, 5, 16, 7, 54]
    ),

    "penempatan_dan_pencarian_kerja/pencari-kerja-lowongan-penempatan.json": {
        charts: [{
            type: "bar",
            options: barOptions("Pencari Kerja vs Lowongan vs Penempatan (2024)", { legend: true }),
            data: {
                labels: ["B. Lampung", "Lamsel", "Lamtim", "Lamteng", "Lampura", "Metro", "Tanggamus"],
                datasets: [
                    { label: "Pencari Kerja", data: [3094, 1687, 6017, 3164, 2352, 3077, 4616], backgroundColor: "rgba(239, 68, 68, 0.7)" },
                    { label: "Lowongan", data: [490, 1102, 252, 417, 150, 3089, 3333], backgroundColor: "rgba(59, 130, 246, 0.7)" },
                    { label: "Penempatan", data: [188, 69, 213, 370, 136, 2964, 3327], backgroundColor: "rgba(22, 163, 74, 0.7)" },
                ],
            },
        }],
    },

    "penempatan_dan_pencarian_kerja/penempatan-pmi-kabupaten-kota-jenis-kelamin.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jumlah Penempatan PMI per Kabupaten/Kota (2024)", { horizontal: true, legend: true, stacked: true }),
            data: {
                labels: ["Lamtim", "Lamteng", "Lamsel", "Tanggamus", "Pesawaran", "Pringsewu", "Lampura", "Lainnya"],
                datasets: [
                    { label: "Laki-laki", data: [2726, 982, 620, 409, 339, 385, 225, 734], backgroundColor: "rgba(59, 130, 246, 0.7)" },
                    { label: "Perempuan", data: [6926, 2722, 1753, 1066, 1069, 796, 819, 2704], backgroundColor: "rgba(236, 72, 153, 0.7)" },
                ],
            },
        }],
    },

    "penempatan_dan_pencarian_kerja/penempatan-pmi-negara-tujuan.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jumlah Penempatan PMI per Negara Tujuan (2024)", { horizontal: true, legend: true, stacked: true }),
            data: {
                labels: ["Taiwan", "Hongkong", "Malaysia", "Singapura", "Jepang", "Korea Selatan", "Lainnya"],
                datasets: [
                    { label: "Formal", data: [6993, 46, 1143, 1, 477, 4, 382], backgroundColor: "rgba(14, 165, 233, 0.7)" },
                    { label: "Informal", data: [6002, 6259, 1175, 1317, 0, 414, 5], backgroundColor: "rgba(244, 114, 182, 0.7)" },
                ],
            },
        }],
    },

    "penempatan_dan_pencarian_kerja/penempatan-tenaga-kerja-akad.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jumlah Penempatan Tenaga Kerja AKAD per Kabupaten/Kota (2024)", { legend: true, stacked: true }),
            data: {
                labels: ["Lamsel", "Lamteng", "Lampura", "Tuba", "Pesawaran", "B. Lampung", "Lainnya"],
                datasets: [
                    { label: "Laki-laki", data: [17, 9, 14, 15, 30, 15, 625], backgroundColor: "rgba(59, 130, 246, 0.7)" },
                    { label: "Perempuan", data: [164, 121, 122, 130, 95, 88, 501], backgroundColor: "rgba(236, 72, 153, 0.7)" },
                ],
            },
        }],
    },

    "tenaga_kerja_asing/TKA-tahun-2022.json": tkaConfig(
        2022,
        ["PT. SAN XIONG STEEL", "PT FERBE PARTNER", "PT. GGP", "PT AUTUM BAJA", "PT AGUNG JAYARAYA", "PT. LAMPUNG INTERPERTIWI", "LAINNYA"],
        [38, 14, 6, 6, 5, 5, 51]
    ),

    "tenaga_kerja_asing/TKA-tahun-2023.json": tkaConfig(
        2023,
        ["PT. SAN XIONG STEEL", "PT. INDONESIA EVERGREEN", "PT. FERMENTECH", "PT. NEW HOPE", "PT AUTUM BAJA", "LAINNYA"],
        [30, 17, 8, 7, 6, 60]
    ),

    "tenaga_kerja_asing/TKA-tahun-2024.json": tkaConfig(
        2024,
        ["PT. SAN XIONG STEEL", "PT. FERMENTECH", "PT. NEW HOPE", "SEKOLAH PELITA BANGSA", "PT. CREST INT.", "PT. HAIDA BIOTECH.", "LAINNYA"],
        [30, 11, 7, 6, 6, 6, 25]
    ),

    "data_perusahaan/perusahaan-menurut-sensus-ekonomi.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jumlah Perusahaan per Skala Usaha (Sensus Ekonomi 2016)", { legend: true, stacked: true }),
            data: {
                labels: [
                    "Lambar", "Tanggamus", "Lamsel", "Lamtim", "Lamteng", "Lampura", "Way Kanan",
                    "Tuba", "Pesawaran", "Pringsewu", "Mesuji", "Tuba Barat", "Pesisir Barat", "B. Lampung", "Metro",
                ],
                datasets: [
                    { label: "Mikro", data: [22397, 47458, 76272, 102432, 104546, 51341, 34369, 30173, 38437, 36483, 14843, 19249, 9869, 104418, 20796], backgroundColor: "rgba(219, 234, 254, 1)" },
                    { label: "Kecil", data: [1933, 3116, 6451, 8101, 9535, 3447, 2108, 3453, 2814, 3671, 1645, 1833, 904, 10938, 2575], backgroundColor: "rgba(147, 197, 253, 1)" },
                    { label: "Menengah", data: [152, 175, 619, 490, 744, 335, 109, 364, 133, 343, 84, 120, 67, 2946, 459], backgroundColor: "rgba(59, 130, 246, 1)" },
                    { label: "Besar", data: [3, 11, 82, 21, 52, 28, 12, 22, 4, 18, 6, 9, 1, 244, 26], backgroundColor: "rgba(29, 78, 216, 1)" },
                ],
            },
        }],
    },

    "data_perusahaan/tenaga-kerja-menurut-sensus-ekonomi.json": {
        layout: "split",
        charts: [{
            type: "doughnut",
            options: pieOptions("Proporsi Tenaga Kerja per Skala Usaha (Sensus Ekonomi 2016)"),
            data: {
                labels: ["Besar", "Menengah", "Kecil", "Mikro"],
                datasets: [{
                    label: "Jumlah Tenaga Kerja",
                    data: [1115325, 315059, 116298, 109134],
                    backgroundColor: ["#e0e7ff", "#a5b4fc", "#6366f1", "#4338ca"],
                    borderColor: "#ffffff",
                    borderWidth: 2,
                }],
            },
        }],
    },

    "data_perusahaan/program-jaminan-sosial-ketenagakerjaan.json": {
        charts: [{
            type: "bar",
            options: barOptions("Tenaga Kerja vs. Peserta BPJS Ketenagakerjaan (2024)", { legend: true }),
            data: {
                labels: ["B. Lampung", "Metro", "Tanggamus", "Lamteng", "Lamsel", "Lampura", "Tuba", "Lainnya"],
                datasets: [
                    { label: "Jumlah Tenaga Kerja", data: [424525, 68880, 150258, 495551, 375143, 207102, 161123, 1035544], backgroundColor: "rgba(156, 163, 175, 0.7)" },
                    { label: "Total Peserta BPJS", data: [170881, 25858, 54670, 159971, 117206, 64556, 49780, 246200], backgroundColor: "rgba(34, 197, 94, 0.7)" },
                ],
            },
        }],
    },

    "data_perusahaan/tenaga-kerja-disabilitas.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jumlah Tenaga Kerja Disabilitas per Perusahaan (2024)", { horizontal: true, legend: true, stacked: true }),
            data: {
                labels: ["CV. SHIHA ALI BERKAH", "PT. SUMBER ALFARIA TRIJAYA", "PT. GREAT GIANT PINEAPPLE", "BATIK CIPRAT SILABI", "RS. MARDI WALUYO", "LAINNYA"],
                datasets: [
                    { label: "Laki-laki", data: [10, 24, 8, 4, 4, 24], backgroundColor: "rgba(59, 130, 246, 0.7)" },
                    { label: "Perempuan", data: [13, 3, 4, 6, 2, 7], backgroundColor: "rgba(236, 72, 153, 0.7)" },
                ],
            },
        }],
    },

    "norma_dan_regulasi_kerja/norma-k3-dan-norma-kerja.json": {
        charts: [{
            type: "radar",
            className: "max-w-lg mx-auto w-full",
            options: {
                plugins: { title: { display: true, text: "Profil Penerapan Norma Kerja di Kota Besar (2024)", font: { size: 16 } } },
                scales: { r: { beginAtZero: true } },
            },
            data: {
                labels: [
                    "B. Lampung", "Lamsel", "Tanggamus", "Metro", "Lamteng", "Lamtim", "Lampura",
                    "Lambar", "Tuba", "Way Kanan", "Pringsewu", "Pesawaran", "Tuba Barat", "Mesuji", "Pesisir Barat",
                ],
                datasets: [
                    { label: "Kebebasan Berserikat", data: [87, 85, 1, 14, 72, 35, 15, 0, 11, 7, 7, 5, 8, 4, 0], backgroundColor: "rgba(59, 130, 246, 0.7)" },
                    { label: "Kerja & Istirahat", data: [2149, 403, 82, 267, 258, 142, 155, 3, 90, 105, 151, 72, 35, 52, 28], backgroundColor: "rgba(236, 72, 153, 0.7)" },
                    { label: "Pengupahan", data: [2763, 527, 106, 343, 332, 182, 200, 4, 116, 135, 194, 92, 46, 67, 36], backgroundColor: "rgba(22, 163, 74, 0.7)" },
                    { label: "Kerja Perempuan", data: [2456, 468, 94, 305, 295, 162, 177, 4, 103, 120, 173, 72, 41, 60, 32], backgroundColor: "rgba(245, 158, 11, 0.7)" },
                ],
            },
        }],
    },

    "norma_dan_regulasi_kerja/perusahaan-dgn-pp-pkb.json": {
        charts: [{
            type: "bar",
            options: barOptions("Top 5 Perusahaan Berdasarkan Regulasi Internal (2024)", { horizontal: true, legend: true }),
            data: {
                labels: TOP5_PP_PKB.map((d) => d.label),
                datasets: [
                    { label: "Dgn. Peraturan Perusahaan (PP)", data: TOP5_PP_PKB.map((d) => d.pp), backgroundColor: "rgba(75, 192, 192, 0.7)" },
                    { label: "Dgn. Perjanjian Kerja Bersama (PKB)", data: TOP5_PP_PKB.map((d) => d.pkb), backgroundColor: "rgba(255, 159, 64, 0.7)" },
                    { label: "Dgn. LKS Bipartit", data: TOP5_PP_PKB.map((d) => d.lks), backgroundColor: "rgba(153, 102, 255, 0.7)" },
                ],
            },
        }],
    },

    "hubungan_industrial_ump/jumlah-kasus-ump-umk.json": {
        charts: [{
            type: "bar",
            options: {
                responsive: true,
                plugins: {
                    legend: { position: "top" },
                    title: { display: true, text: "Jumlah Kasus Hubungan Industrial vs UMP/UMK (2024)", font: { size: 16 } },
                },
                scales: {
                    y: { type: "linear", display: true, position: "left", title: { display: true, text: "Jumlah Kasus" } },
                    y1: {
                        type: "linear",
                        display: true,
                        position: "right",
                        grid: { drawOnChartArea: false },
                        title: { display: true, text: "Rupiah (Rp)" },
                        ticks: { callback: formatId },
                    },
                },
            },
            data: {
                labels: [
                    "B. Lampung", "Lamsel", "Lamteng", "Way Kanan", "Lampura", "Metro", "Tanggamus",
                    "Lamtim", "Lambar", "Tuba", "Pringsewu", "Pesawaran", "Tuba Barat", "Mesuji", "Pesisir Barat",
                ],
                datasets: [
                    { type: "bar", label: "Jumlah Kasus", data: [31, 17, 16, 13, 3, 1, 0, 0, 0, 1, 1, 2, 1, 1, 0], backgroundColor: "rgba(239, 68, 68, 0.7)", yAxisID: "y" },
                    {
                        type: "line",
                        label: "UMP/UMK (Rp)",
                        data: [3103631, 2889193, 2716497, 2885122, 2716497, 2726104, 2716497, 2716497, 2716497, 2716497, 2716497, 2716497, 2716497, 2903310, 2716497],
                        borderColor: "rgb(59, 130, 246)",
                        backgroundColor: "rgba(59, 130, 246, 0.5)",
                        yAxisID: "y1",
                        tension: 0.1,
                    },
                ],
            },
        }],
    },

    "hubungan_industrial_ump/jumlah-perselisihan-hubungan-industrial.json": {
        charts: [{
            type: "bar",
            options: barOptions("Jenis Perselisihan Hubungan Industrial (2024)", { horizontal: true, legend: true, stacked: true }),
            data: {
                labels: ["B. Lampung", "Lamsel", "Lamteng", "Way Kanan", "Lampura", "Metro", "Tuba Barat", "Tuba", "Mesuji", "Pringsewu", "Pesawaran"],
                datasets: [
                    { label: "Perselisihan Hak", data: [0, 3, 16, 12, 3, 0, 1, 1, 3, 1, 0], backgroundColor: "rgba(234, 179, 8, 0.7)" },
                    { label: "Mogok Kerja", data: [0, 2, 0, 0, 0, 1, 0, 0, 0, 0, 0], backgroundColor: "rgba(239, 68, 68, 0.7)" },
                    { label: "Lainnya (Perusahaan Berselisih)", data: [31, 12, 1, 1, 0, 0, 1, 0, 0, 0, 2], backgroundColor: "rgba(107, 114, 128, 0.7)" },
                ],
            },
        }],
    },

    "hubungan_industrial_ump/perkembangan-ump.json": {
        charts: [{
            type: "line",
            options: lineOptions("Perkembangan UMP dan UMK (2019-2025)", { tickFormat: (v) => `Rp ${formatId(v)}` }),
            data: {
                labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025"],
                datasets: [
                    { label: "UMP Lampung", data: [2241269, 2432001, 2432001, 2440486, 2633284, 2716497, 2893070], borderColor: "rgb(220, 38, 38)", backgroundColor: "rgba(220, 38, 38, 0.5)", borderWidth: 4, order: 0 },
                    { label: "UMK B. Lampung", data: [2445141, 2653222, 2739983, 2770794, 2991349, 3103631, 3305367], borderColor: "rgb(37, 99, 235)", backgroundColor: "rgba(37, 99, 235, 0.5)", borderWidth: 2, order: 1 },
                    { label: "UMK Way Kanan", data: [2380000, 2617538, 2645837, 2461850, 2847450, 2885122, 3072655], borderColor: "rgb(22, 163, 74)", backgroundColor: "rgba(22, 163, 74, 0.5)", borderWidth: 2, order: 2 },
                    { label: "UMK Mesuji", data: [2385874, 2588911, 2673569, 2536682, 2873227, 2903310, 3092260], borderColor: "rgb(245, 158, 11)", backgroundColor: "rgba(245, 158, 11, 0.5)", borderWidth: 2, order: 3 },
                    { label: "UMK Lamsel", data: [2365835, 2567168, 2651885, 2459317, 2861097, 2889193, 3076990], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                    { label: "UMK Lamteng", data: [2250956, 2442513, 2442513, 2444079, 2637161, 2716497, 2893070], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                    { label: "UMK Lampura", data: [2268750, 2461850, 2461850, 2440486, 2656089, 2716497, 2893070], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                    { label: "UMK Lamtim", data: [2241406, 2432150, 2432150, 2443960, 2633284, 2716497, 2893070], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                    { label: "UMK Lambar", data: [2328399, 2526545, 2526545, 2645837, 2726426, 2716497, 2893070], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                    { label: "UMK Metro", data: [2242540, 2433381, 2433381, 2472144, 2642290, 2726104, 2903301], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                    { label: "UMK Tuba", data: [2251694, 2443313, 2443313, 2659506, 2635078, 2716497, 2893070], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                    { label: "UMK Tuba Barat", data: [2278263, 2472144, 2472144, 2673569, 2667690, 2716497, 2893070], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                    { label: "UMK Tanggamus", data: [2241269, 2432001, 2432001, 2440486, 2633284, 2716497, 2893070], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                    { label: "UMK Pesawaran", data: [2241269, 2432001, 2432001, 2440486, 2633284, 2716497, 2893070], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                    { label: "UMK Pringsewu", data: [2241269, 2432001, 2432001, 2440486, 2633284, 2716497, 2893070], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                    { label: "UMK Pesisir Barat", data: [2241269, 2432001, 2432001, 2440486, 2633284, 2716497, 2893070], borderColor: "rgba(107, 114, 128, 0.5)", borderWidth: 1, borderDash: [5, 5], hidden: true },
                ],
            },
        }],
    },
};
