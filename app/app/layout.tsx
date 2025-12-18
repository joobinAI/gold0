import React from 'react';
import BottomNavigation from "@/components/BottomNavigation";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen w-full bg-[#f3f4f6] flex justify-center sm:items-center font-sans text-gray-800">
            {/* Mobile Simulation Container */}
            <div className="w-full sm:max-w-[440px] bg-white h-[100dvh] sm:h-[95vh] sm:rounded-[2.5rem] shadow-2xl overflow-hidden relative flex flex-col border border-gray-200 transition-all duration-300 ring-8 ring-white/50">

                {/* Status Bar Decoration (Desktop Only) */}
                <div className="hidden sm:block absolute top-0 left-0 w-full h-8 bg-white/80 backdrop-blur-md z-50 border-b border-gray-50 bg-opacity-90" />

                {/* Notch Decoration */}
                <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-36 h-7 bg-gray-900 rounded-b-2xl z-50 shadow-md" />

                {/* Main Scrollable Area */}
                <main className="flex-1 overflow-y-auto no-scrollbar pb-24 pt-8 sm:pt-10 scroll-smooth bg-gray-50/50">
                    {children}
                </main>

                <BottomNavigation />
            </div>
        </div>
    );
}
