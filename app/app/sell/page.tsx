"use client";

import { useState } from "react";
import { ArrowDown, Coins } from "lucide-react";
import { toPersianDigits } from "@/lib/persian";

export default function SellPage() {
    const [grams, setGrams] = useState("");

    return (
        <div className="px-6 py-8 space-y-6">
            <h1 className="text-2xl font-black text-gray-900 mb-8">فروش طلا</h1>

            {/* Input Section */}
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 relative">
                <label className="text-xs text-gray-400 font-bold mb-2 block">مقدار طلا (گرم)</label>
                <input
                    type="text"
                    value={grams}
                    onChange={(e) => setGrams(e.target.value)}
                    placeholder="0.000"
                    className="w-full text-4xl font-black text-gray-900 placeholder:text-gray-200 outline-none bg-transparent mb-4"
                />

                <div className="w-full h-px bg-gray-100 my-4"></div>

                <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-500">مبلغ دریافتی (تومان):</span>
                    <span className="text-xl font-black text-rose-500">{toPersianDigits("0")} <span className="text-xs font-medium text-gray-400">تومان</span></span>
                </div>

                {/* Swap Icon */}
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 shadow-lg rounded-full flex items-center justify-center text-gray-400">
                    <ArrowDown size={20} />
                </div>
            </div>

            {/* Gold Balance */}
            <div className="bg-gradient-to-r from-gray-50 to-white p-4 rounded-2xl flex justify-between items-center border border-gray-100 mt-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center text-gold-600">
                        <Coins size={20} />
                    </div>
                    <div className="text-sm">
                        <p className="font-bold text-gray-800">موجودی طلا</p>
                        <p className="text-xs text-gray-400">گرم ۱۸ عیار</p>
                    </div>
                </div>
                <p className="font-black text-gold-600 text-lg">{toPersianDigits("12.450")}</p>
            </div>

            <button className="w-full h-16 bg-gray-900 text-white rounded-2xl font-bold text-xl shadow-lg shadow-gray-400/30 mt-8 active:scale-95 transition-transform hover:bg-rose-600 hover:shadow-rose-500/30">
                تایید و فروش
            </button>
        </div>
    );
}
