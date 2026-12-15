import { Doughnut, Bar, Pie, Line, Radar } from "react-chartjs-2";
import StatCard from "./StatCard";
import DataTable from "./DataTable";

const CHART_COMPONENTS = {
    bar: Bar,
    doughnut: Doughnut,
    pie: Pie,
    line: Line,
    radar: Radar,
};

const STAT_GRID_COLS = {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
};

function getChartHeightClass(chart) {
    if (chart.heightClass) return chart.heightClass;
    if (chart.type === "bar" && chart.options?.indexAxis === "y") {
        const count = chart.data?.labels?.length || 0;
        return count > 10 ? "h-[460px] sm:h-[520px]" : "h-80 sm:h-96";
    }
    if (chart.type === "doughnut" || chart.type === "pie" || chart.type === "radar") {
        return "h-72 sm:h-80";
    }
    return "h-72 sm:h-80 md:h-96";
}

function renderChart(chart, idx) {
    const ChartComponent = CHART_COMPONENTS[chart.type] || Bar;
    const heightClass = getChartHeightClass(chart);
    const mergedOptions = {
        responsive: true,
        maintainAspectRatio: false,
        ...chart.options,
    };

    return (
        <div
            key={idx}
            className={`bg-white p-3 sm:p-4 rounded-lg shadow-md min-w-0 ${chart.className || ""}`}
        >
            {chart.title && (
                <h3 className="font-bold text-center mb-2 text-sm sm:text-base text-slate-700">
                    {chart.title}
                </h3>
            )}
            <div className={`relative w-full ${heightClass}`}>
                <ChartComponent data={chart.data} options={mergedOptions} />
            </div>
        </div>
    );
}

export default function ChartPage({
    stats,
    charts = [],
    layout = "stack",
    gridClass = "grid-cols-1",
    dataFromHtml,
    selectedItem,
}) {
    const statColsClass = STAT_GRID_COLS[Math.min(stats?.length || 1, 4)] || "md:grid-cols-3";

    return (
        <div className="space-y-6 sm:space-y-8">
            {stats?.length > 0 && (
                <div className={`grid grid-cols-1 ${statColsClass} gap-3 sm:gap-4`}>
                    {stats.map((s, idx) => (
                        <StatCard key={idx} {...s} />
                    ))}
                </div>
            )}

            {layout === "split" && charts.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8">
                    <div className="lg:col-span-2 space-y-6 min-w-0">
                        {charts.map(renderChart)}
                    </div>
                    <div className="lg:col-span-3 min-w-0">
                        <DataTable data={dataFromHtml} selectedItem={selectedItem} />
                    </div>
                </div>
            ) : (
                <>
                    {charts.length > 0 && (
                        <div className={`grid gap-6 sm:gap-8 ${gridClass}`}>
                            {charts.map(renderChart)}
                        </div>
                    )}
                    <DataTable data={dataFromHtml} selectedItem={selectedItem} />
                </>
            )}
        </div>
    );
}
