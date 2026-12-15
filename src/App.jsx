import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ContentPanel from "./components/ContentPanel";

export default function App() {
    const [selectedItem, setSelectedItem] = useState(null);
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    const handleSelect = (item) => {
        setSelectedItem(item);
        setShowMobileMenu(false);
    };

    return (
        <div className="print-layout max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
            <button
                onClick={() => setShowMobileMenu((prev) => !prev)}
                className="no-print md:hidden mb-4 px-3 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded font-medium"
            >
                {showMobileMenu ? "✕ Tutup Menu" : "☰ Menu"}
            </button>

            <div className="print-layout grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className={`no-print ${showMobileMenu ? "block" : "hidden"} md:block md:col-span-1`}>
                    <Sidebar activeFile={selectedItem?.file} onSelect={handleSelect} />
                </div>

                <div className="print-content md:col-span-3 min-w-0">
                    <ContentPanel selectedItem={selectedItem} />
                </div>
            </div>
        </div>
    );
}
