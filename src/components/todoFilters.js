export default function TodoFilters() {
    return (
        <div className="flex items-center justify-center py-4">
            <div className="bg-[#F2F4FF] py-1 px-2 w-fit rounded-xl flex items-center gap-1 self-center">
                <button className="bg-white text-[#3A4374] px-4 py-2 rounded-lg text-xs font-bold shadow-sm flex items-center gap-2">
                    <span className="opacity-60">≡</span> All 0
                </button>
                <button className="text-[#647196] px-4 py-2 rounded-lg text-xs font-bold hover:bg-[#E0E4F1] transition-colors flex items-center gap-2">
                    <span className="opacity-60">🕒</span> Active 0
                </button>
                <button className="text-[#647196] px-4 py-2 rounded-lg text-xs font-bold hover:bg-[#E0E4F1] transition-colors flex items-center gap-2">
                    <span className="opacity-60">✓</span> Completed 0
                </button>
            </div>
        </div>
    );
}