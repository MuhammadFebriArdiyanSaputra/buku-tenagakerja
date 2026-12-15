import { FaUsers, FaVenusMars, FaMosque, FaUserTie } from "react-icons/fa";
import { barOptions } from "./helpers";

export const PEGAWAI_CHARTS = {
    "data_pegawai_dinas/berdasarkan-jeniskelamin.json": {
        layout: "split",
        stats: [
            { icon: <FaUsers />, title: "Total PNS", value: "166", colorClass: "border-teal-500" },
            { icon: <FaVenusMars className="text-blue-500" />, title: "Laki-laki", value: "103", colorClass: "border-blue-500" },
            { icon: <FaVenusMars className="text-pink-500" />, title: "Perempuan", value: "63", colorClass: "border-pink-500" },
        ],
        charts: [
            {
                type: "doughnut",
                title: "Proporsi Berdasarkan Jenis Kelamin",
                data: {
                    labels: ["Laki-laki", "Perempuan"],
                    datasets: [{
                        label: "Jumlah PNS",
                        data: [103, 63],
                        backgroundColor: ["rgba(59, 130, 246, 0.7)", "rgba(236, 72, 153, 0.7)"],
                        borderColor: ["rgba(59, 130, 246, 1)", "rgba(236, 72, 153, 1)"],
                        borderWidth: 1,
                    }],
                },
            },
        ],
    },

    "data_pegawai_dinas/berdasarkan-agama.json": {
        stats: [
            { icon: <FaMosque />, title: "Islam", value: "158", colorClass: "border-green-600" },
            { icon: <FaUsers />, title: "Protestan", value: "3", colorClass: "border-blue-500" },
            { icon: <FaUsers />, title: "Katolik", value: "2", colorClass: "border-yellow-500" },
            { icon: <FaUsers />, title: "Hindu", value: "3", colorClass: "border-red-500" },
        ],
        charts: [
            {
                type: "doughnut",
                title: "Proporsi Berdasarkan Agama",
                className: "max-w-md mx-auto w-full",
                data: {
                    labels: ["Islam", "Protestan", "Katolik", "Hindu"],
                    datasets: [{
                        label: "Jumlah PNS",
                        data: [158, 3, 2, 3],
                        backgroundColor: [
                            "rgba(22, 163, 74, 0.7)",
                            "rgba(59, 130, 246, 0.7)",
                            "rgba(234, 179, 8, 0.7)",
                            "rgba(239, 68, 68, 0.7)",
                        ],
                        borderWidth: 1,
                    }],
                },
            },
        ],
    },

    "data_pegawai_dinas/berdasarkan-pangkat-golongan.json": {
        charts: [
            {
                type: "bar",
                options: barOptions("Jumlah PNS per Golongan", { legend: true }),
                data: {
                    labels: ["Golongan IV", "Golongan III", "Golongan II", "Golongan I"],
                    datasets: [{ label: "Jumlah", data: [41, 111, 14, 0], backgroundColor: "rgba(34, 197, 94, 0.7)" }],
                },
            },
        ],
    },

    "data_pegawai_dinas/berdasarkan-pendidikan.json": {
        charts: [
            {
                type: "bar",
                options: barOptions("Jumlah PNS per Tingkat Pendidikan", { horizontal: true }),
                data: {
                    labels: ["S3", "S2", "S1", "SM/D3", "SLTA", "SLTP", "SD"],
                    datasets: [{
                        label: "Jumlah",
                        data: [1, 44, 97, 3, 22, 0, 0],
                        backgroundColor: "rgba(21, 128, 61, 0.8)",
                        borderColor: "rgba(22, 101, 52, 1)",
                        borderWidth: 1,
                    }],
                },
            },
        ],
    },

    "data_pegawai_dinas/berdasarkan-jabatan.json": {
        layout: "split",
        stats: [
            { icon: <FaUserTie />, title: "Fungsional", value: "76", colorClass: "border-green-500" },
            { icon: <FaUsers />, title: "Pelaksana", value: "53", colorClass: "border-blue-500" },
            { icon: <FaUsers />, title: "Struktural (Eselon)", value: "37", colorClass: "border-yellow-500" },
        ],
        charts: [
            {
                type: "doughnut",
                title: "Proporsi Berdasarkan Jabatan",
                data: {
                    labels: ["Fungsional", "Pelaksana", "Eselon"],
                    datasets: [{
                        label: "Jumlah PNS",
                        data: [76, 53, 37],
                        backgroundColor: ["rgba(34, 197, 94, 0.7)", "rgba(59, 130, 246, 0.7)", "rgba(234, 179, 8, 0.7)"],
                        borderWidth: 1,
                    }],
                },
            },
        ],
    },

    "data_pegawai_dinas/jumlah-pthl.json": {
        stats: [
            { icon: <FaUsers />, title: "Total PTHL", value: "13", colorClass: "border-teal-500" },
            { icon: <FaVenusMars className="text-blue-500" />, title: "Laki-laki", value: "9", colorClass: "border-blue-500" },
            { icon: <FaVenusMars className="text-pink-500" />, title: "Perempuan", value: "4", colorClass: "border-pink-500" },
        ],
        charts: [
            {
                type: "doughnut",
                title: "Proporsi PTHL Berdasarkan Jenis Kelamin",
                className: "max-w-xs mx-auto w-full",
                data: {
                    labels: ["Laki-laki", "Perempuan"],
                    datasets: [{
                        label: "Jumlah PTHL",
                        data: [9, 4],
                        backgroundColor: ["rgba(59, 130, 246, 0.7)", "rgba(236, 72, 153, 0.7)"],
                        borderColor: ["rgba(59, 130, 246, 1)", "rgba(236, 72, 153, 1)"],
                        borderWidth: 1,
                    }],
                },
            },
        ],
    },

    "data_pegawai_dinas/data-pegawai-fungsional.json": {
        stats: [{ icon: <FaUserTie />, title: "Total Pegawai Fungsional", value: "76", colorClass: "border-cyan-700" }],
        charts: [
            {
                type: "bar",
                options: barOptions("Jumlah Pegawai per Jabatan Fungsional", { horizontal: true }),
                data: {
                    labels: [
                        "Pengawas Ketenagakerjaan", "Instruktur BLK", "Pengantar Kerja",
                        "Instruktur BPPD", "Mediator", "Perencana", "Penguji K3",
                        "Analis Kepegawaian", "Analisis Keuangan",
                    ],
                    datasets: [{
                        label: "Jumlah",
                        data: [33, 28, 4, 3, 2, 2, 2, 1, 1],
                        backgroundColor: "rgba(14, 116, 144, 0.8)",
                        borderColor: "rgba(21, 94, 117, 1)",
                        borderWidth: 1,
                    }],
                },
            },
        ],
    },

    "data_pegawai_dinas/data-instruktur-berdasarkan-kejuruan.json": {
        gridClass: "grid-cols-1 lg:grid-cols-2",
        charts: [
            {
                type: "pie",
                title: "Distribusi Instruktur per Unit Kerja",
                data: {
                    labels: ["BLK Bandar Lampung", "BLK Metro", "BLK Kalianda", "BPPD", "BLK Way Abung"],
                    datasets: [{
                        data: [17, 6, 4, 3, 1],
                        backgroundColor: ["#065f46", "#047857", "#059669", "#10b981", "#34d399"],
                    }],
                },
            },
            {
                type: "bar",
                title: "Jumlah Instruktur per Kejuruan",
                options: { indexAxis: "y", responsive: true },
                data: {
                    labels: [
                        "TIK", "Teknik Las", "Otomotif", "Bisnis Manajemen", "Pariwisata",
                        "Refrigeration", "Teknik Listrik", "Garmen", "Pengolahan Hasil Pertanian", "Produktivitas",
                    ],
                    datasets: [{
                        label: "Jumlah Instruktur",
                        data: [5, 5, 4, 3, 3, 2, 2, 2, 1, 3],
                        backgroundColor: "rgba(13, 148, 136, 0.8)",
                    }],
                },
            },
        ],
    },
};
