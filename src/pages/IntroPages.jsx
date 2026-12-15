import { FaQuoteLeft, FaBullseye, FaTasks, FaBook, FaListOl } from "react-icons/fa";

export function KataPengantarPage() {
    return (
        <div className="bg-teal-50/50 p-8 rounded-lg relative">
            <FaQuoteLeft className="absolute top-4 left-4 text-5xl text-teal-200" />
            <div className="relative z-10 space-y-4 text-slate-700">
                <p className="text-justify">
                    Buku Data Ketenagakerjaan Provinsi Lampung ini memuat informasi dan data tentang
                    kondisi ketenagakerjaan di Provinsi Lampung pada tahun 2024, hasil capaian
                    pelaksanaan program kegiatan ketenagakerjaan tahun 2024 di Provinsi Lampung yang
                    berasal dari berbagai sumber yang selanjutnya dikompilasi oleh Dinas Tenaga Kerja
                    Provinsi Lampung. Buku Data ini diharapkan dapat dipergunakan oleh para{" "}
                    <em>stakeholder</em> sebagai bahan dalam perumusan kebijakan guna meningkatkan
                    pembangunan Ketenagakerjaan di Provinsi Lampung.
                </p>
                <div className="pt-6 text-right">
                    <p>Bandar Lampung, Februari 2025</p>
                    <p className="font-bold">Plh. KEPALA DINAS</p>
                    <p className="uppercase">Tenaga Kerja Provinsi Lampung</p>
                    <p className="mt-6 font-bold underline">YURI AGUSTINA PRIMASARI, S.E., M.M</p>
                    <p>Pembina Tk. I</p>
                    <p>NIP. 19690825 199603 2 003</p>
                </div>
            </div>
        </div>
    );
}

export function VisiMisiPage() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-teal-500">
                <div className="flex items-center text-2xl font-bold text-slate-800 mb-4">
                    <FaBullseye className="text-teal-500 mr-3" />
                    VISI
                </div>
                <div className="text-center space-y-2">
                    <p className="text-slate-600 uppercase">VISI PROVINSI LAMPUNG ADALAH</p>
                    <p className="font-bold text-xl text-teal-700 tracking-wide">
                        “RAKYAT LAMPUNG BERJAYA”
                    </p>
                </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-amber-500">
                <div className="flex items-center text-2xl font-bold text-slate-800 mb-4">
                    <FaTasks className="text-amber-500 mr-3" />
                    MISI
                </div>
                <div className="text-center space-y-2">
                    <p className="text-slate-600">
                        Sejalan dengan RPJMD Provinsi Lampung 2019–2024, Dinas Tenaga Kerja Provinsi
                        Lampung dalam melaksanakan Program dan Kegiatan mengacu pada misi 3 yaitu:
                    </p>
                    <p className="mt-2 font-bold text-base text-amber-700 uppercase tracking-wide">
                        “MENINGKATKAN KUALITAS SDM, MENGUPAYAKAN PERLINDUNGAN PEMBERDAYAAN PEREMPUAN
                        DAN PENYANDANG DISABILITAS”
                    </p>
                </div>
            </div>
        </div>
    );
}

export function TujuanSasaranPage() {
    return (
        <div className="space-y-8">
            <div className="text-center bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-center text-2xl font-bold text-slate-800 mb-4">
                    <FaBook className="text-teal-500 mr-3" />
                    TUJUAN
                </div>
                <p className="mt-2 font-medium text-slate-700">
                    “Meningkatnya Penyerapan Tenaga Kerja dengan Indikator
                    <br />
                    Tingkat Pengangguran Terbuka (TPT)”
                </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-center text-2xl font-bold text-slate-800 mb-4">
                    <FaListOl className="text-amber-500 mr-3" />
                    SASARAN STRATEGIS
                </div>
                <ol className="list-decimal list-inside space-y-3 font-medium text-slate-700 md:px-8">
                    <li>
                        Meningkatnya Penempatan Tenaga Kerja dengan Indikator Persentase Penempatan
                        Tenaga Kerja.
                    </li>
                    <li>
                        Meningkatnya Tenaga Kerja Yang Mendapat Perlindungan Ketenagakerjaan —
                        Persentase Tenaga Kerja Di Perusahaan Yang Mendapat Perlindungan
                        Ketenagakerjaan.
                    </li>
                </ol>
            </div>
        </div>
    );
}
