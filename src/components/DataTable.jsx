export default function DataTable({ data, selectedItem }) {
    if (!selectedItem) return null;

    if (!data) {
        return (
            <p className="text-sm text-red-500 mt-4">
                Data untuk "{selectedItem.title}" belum tersedia atau gagal dimuat.
            </p>
        );
    }

    return (
        <div>
            {data.isi && (
                <div
                    className="prose max-w-none text-slate-700"
                    dangerouslySetInnerHTML={{ __html: data.isi }}
                />
            )}
            {data.kolom && data.data && (
                <div className="overflow-x-auto mt-4">
                    <table className="w-full border border-slate-200 text-sm">
                        <thead className="bg-slate-100 text-left text-slate-700">
                            <tr>
                                {data.kolom.map((kol, idx) => (
                                    <th key={idx} className="px-4 py-2 border-b-2 border-slate-200">
                                        {kol}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="text-slate-600">
                            {data.data.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-slate-50 border-b border-slate-200">
                                    {row.map((cell, cIdx) => (
                                        <td key={cIdx} className="px-4 py-2 border-r border-slate-200">
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
