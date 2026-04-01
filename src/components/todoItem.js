const TodoItem = ({ title, createdAt, updatedAt, isCompleted }) => {
    return (
        <div className="bg-white p-5 border-b border-[#F2F4FF] last:border-none flex items-start gap-4 hover:bg-[#F9FAFF] transition-colors group">
            {/* Circular Checkbox Placeholder */}
            <div className={`mt-1 w-6 h-6 rounded-full border-2 border-[#D1D5DB] flex-shrink-0 cursor-pointer ${isCompleted ? 'bg-[#4CAF50] border-[#4CAF50]' : 'bg-white'}`}>
                {isCompleted && (
                    <span className="text-white text-[10px] flex items-center justify-center h-full">✓</span>
                )}
            </div>

            <div className="flex-1">
                <h3 className={`text-[#3A4374] font-bold text-base mb-2 ${isCompleted ? 'line-through opacity-50' : ''}`}>
                    {title || "Task-1"}
                </h3>

                <div className="flex flex-wrap gap-4 text-[#647196] text-[11px] font-medium">
                    <span className="flex items-center gap-1.5 uppercase">
                        <span className="opacity-60 text-sm">📅</span>
                        Created {createdAt || "Jul 7, 11:40 AM"}
                    </span>
                    <span className="flex items-center gap-1.5 uppercase">
                        Update {updatedAt || "Jul 7, 11:40 AM"}
                    </span>
                </div>
            </div>
        </div>
    );
};