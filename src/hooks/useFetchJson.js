import { useEffect, useState } from "react";

export function useFetchJson(url) {
    const [state, setState] = useState({ url: null, data: null, error: null });

    useEffect(() => {
        if (!url) return;

        const controller = new AbortController();

        fetch(url, { signal: controller.signal })
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => setState({ url, data, error: null }))
            .catch((err) => {
                if (err.name !== "AbortError") {
                    setState({ url, data: null, error: err.message || "Gagal memuat data" });
                }
            });

        return () => controller.abort();
    }, [url]);

    if (!url) return { data: null, loading: false, error: null };

    const isCurrent = state.url === url;
    return {
        data: isCurrent ? state.data : null,
        loading: !isCurrent,
        error: isCurrent ? state.error : null,
    };
}
