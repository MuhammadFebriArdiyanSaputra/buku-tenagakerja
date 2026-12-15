import { useState } from "react";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import { useFetchJson } from "../hooks/useFetchJson";
import DataTable from "./DataTable";

export default function LampungMap({
    values,
    grades,
    colors,
    legendTitle,
    unit = "",
    dataFromHtml,
    selectedItem,
}) {
    const { data: geoData, loading } = useFetchJson(
        "/data/Kabupaten-Kota (Provinsi Lampung).geojson"
    );
    const [hoveredInfo, setHoveredInfo] = useState({
        name: "Ketuk / arahkan ke wilayah",
        value: "",
    });

    const getColor = (val) => {
        for (let i = grades.length - 1; i >= 0; i--) {
            if (val > grades[i]) return colors[i];
        }
        return colors[0];
    };

    const formatVal = (val) => {
        if (typeof val !== "number") return val;
        const formatted = val.toLocaleString("id-ID");
        return unit ? `${formatted}${unit}` : formatted;
    };

    const style = (feature) => {
        const val = values[feature.properties.kabkot] ?? 0;
        return {
            fillColor: getColor(val),
            weight: 2,
            opacity: 1,
            color: "white",
            dashArray: "3",
            fillOpacity: 0.7,
        };
    };

    const onEachFeature = (feature, layer) => {
        const showInfo = (target) => {
            target.setStyle({
                weight: 4,
                color: "#666",
                dashArray: "",
                fillOpacity: 0.9,
            });
            const name = feature.properties.kabkot;
            const val = values[name];
            setHoveredInfo({
                name,
                value: val !== undefined ? `Jumlah: ${formatVal(val)}` : "Data tidak tersedia",
            });
        };

        layer.on({
            mouseover: (e) => showInfo(e.target),
            click: (e) => showInfo(e.target),
            mouseout: () => {
                layer.setStyle(style(feature));
                setHoveredInfo({ name: "Ketuk / arahkan ke wilayah", value: "" });
            },
        });
    };

    if (loading || !geoData) {
        return <div className="py-8 text-center text-slate-500">Memuat data peta...</div>;
    }

    return (
        <div>
            <div className="h-[340px] sm:h-[440px] md:h-[500px] w-full rounded-lg shadow-md relative">
                <MapContainer
                    center={[-4.8, 105.0]}
                    zoom={8}
                    scrollWheelZoom={false}
                    style={{ height: "100%", width: "100%", borderRadius: "inherit" }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <GeoJSON data={geoData} style={style} onEachFeature={onEachFeature} />
                    <div className="absolute top-2 right-2 max-w-[180px] sm:max-w-xs p-2 bg-white/90 shadow-lg rounded-md z-[1000]">
                        <h4 className="font-bold text-xs sm:text-sm text-slate-800">{hoveredInfo.name}</h4>
                        <span className="text-[11px] sm:text-sm text-slate-600">{hoveredInfo.value}</span>
                    </div>
                    <div className="hidden sm:block absolute bottom-2 left-2 p-2 bg-white/90 shadow-lg rounded-md z-[1000]">
                        <h4 className="font-bold mb-1 text-sm">{legendTitle}</h4>
                        {grades.map((grade, i) => (
                            <div key={i} className="flex items-center gap-1.5">
                                <span
                                    className="inline-block w-4 h-4 shrink-0"
                                    style={{ background: colors[i] }}
                                />
                                <span className="text-xs">
                                    {formatVal(grade)}
                                    {grades[i + 1] !== undefined ? ` - ${formatVal(grades[i + 1])}` : "+"}
                                </span>
                            </div>
                        ))}
                    </div>
                </MapContainer>
            </div>
            <div className="mt-3 sm:hidden p-3 bg-slate-50 rounded-md border border-slate-200">
                <h4 className="font-bold mb-2 text-xs text-slate-700">{legendTitle}</h4>
                <div className="grid grid-cols-2 gap-1.5">
                    {grades.map((grade, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                            <span
                                className="inline-block w-3.5 h-3.5 shrink-0 rounded-xs"
                                style={{ background: colors[i] }}
                            />
                            <span className="text-[11px] text-slate-600">
                                {formatVal(grade)}
                                {grades[i + 1] !== undefined ? ` - ${formatVal(grades[i + 1])}` : "+"}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="mt-6 sm:mt-8">
                <h3 className="text-base sm:text-lg font-bold text-slate-700 mb-3 sm:mb-4">
                    Tabel Detail
                </h3>
                <DataTable data={dataFromHtml} selectedItem={selectedItem} />
            </div>
        </div>
    );
}
