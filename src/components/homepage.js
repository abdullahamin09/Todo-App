import { CircleCheck } from "lucide-react";
import TodoFilters from "./todoFilters";
import TodoForm from "./todoForm";

export default function Homepage() {
    return (
        <div className="max-w-4xl mx-auto p-6 md:p-10 bg-[#F2F4FF] min-h-screen font-sans">

            {/* 1. Progress Overview Card */}
            <div className="bg-white rounded-2xl p-8 mb-8 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-[#3A4374] font-bold text-lg">Progress Overview</h2>
                    <span className="text-[#4CAF50] font-bold text-xl">0%</span>
                </div>

                {/* Progress Bar Container */}
                <div className="w-full bg-[#F2F4FF] rounded-full h-3 mb-8">
                    <div className="bg-[#4CAF50] h-3 rounded-full w-0 transition-all duration-500"></div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 text-center border-t border-[#F2F4FF] pt-6">
                    <div>
                        <p className="text-2xl font-bold text-[#3A4374]">0</p>
                        <p className="text-[#647196] text-xs font-semibold">Total</p>
                    </div>
                    <div className="border-x border-[#F2F4FF]">
                        <p className="text-2xl font-bold text-[#3A4374]">0</p>
                        <p className="text-[#647196] text-xs font-semibold">Active</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-[#3A4374]">0</p>
                        <p className="text-[#647196] text-xs font-semibold">Completed</p>
                    </div>
                </div>
            </div>

            {/* 2. Todo Actions and Filters */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[#F2F4FF] flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <button className="bg-[#1B2333] hover:bg-[#2D3748] text-white px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-2 w-fit transition-colors">
                        <span className="text-lg leading-none">+</span> Add Todo
                    </button>
                    <p className="flex items-center gap-2 text-green-500 text-sm font-medium">
                        <CircleCheck className="w-4"/>
                        Mark all as Read
                    </p>
                </div>
                <div>
                    {/* Filter Segmented Control */}
                    <TodoFilters />
                </div>

                {/* 3. Inline Add Form */}
                <TodoForm />

                {/* 4. Empty State View */}
                <div className="p-20 flex flex-col items-center text-center">
                    <div className="w-20 h-20 border-4 border-[#D1D5DB] rounded-full mb-8"></div>

                    <div className="mb-12">
                        <h3 className="text-[#3A4374] font-bold text-xl mb-2">No Todos Yet</h3>
                        <p className="text-[#647196] text-sm">Add your first todo to get started!</p>
                    </div>

                    <div className="flex flex-col items-center opacity-40">
                        <div className="text-5xl mb-4">▽</div>
                        <h4 className="text-[#3A4374] font-bold text-lg">No Filter Todos</h4>
                    </div>
                </div>
            </div>

        </div>
    );
}