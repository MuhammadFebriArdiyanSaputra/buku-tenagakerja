export const formatId = (val) => new Intl.NumberFormat("id-ID").format(val);

export const barOptions = (title, { horizontal = false, legend = false, stacked = false, tickFormat } = {}) => ({
    indexAxis: horizontal ? "y" : "x",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: legend, position: "top" },
        ...(title && { title: { display: true, text: title, font: { size: 14 } } }),
    },
    ...(stacked && { scales: { x: { stacked: true }, y: { stacked: true } } }),
    ...(!stacked && tickFormat && {
        scales: {
            [horizontal ? "x" : "y"]: { ticks: { callback: tickFormat } },
        },
    }),
});

export const pieOptions = (title) => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { position: "bottom" },
        ...(title && { title: { display: true, text: title, font: { size: 14 } } }),
    },
});

export const lineOptions = (title, { legend = true, beginAtZero = false, tickFormat } = {}) => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: legend, position: "top" },
        ...(title && { title: { display: true, text: title, font: { size: 14 } } }),
    },
    scales: {
        y: {
            beginAtZero,
            ...(tickFormat && { ticks: { callback: tickFormat } }),
        },
    },
});
