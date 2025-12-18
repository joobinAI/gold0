"use client";

import { useState } from "react";
import { ArrowDown, Wallet } from "lucide-react";
import { toPersianDigits } from "@/lib/persian";

export default function BuyPage() {
    const [amount, setAmount] = useState("");

    return (
        <div className="px-6 py-8 space-y-6">
            <h1 className="text-2xl font-black text-gray-900 mb-8">خرید طلا</h1>

            {/* Input Section */}
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 relative">
                <label className="text-xs text-gray-400 font-bold mb-2 block">مبلغ پرداختی (تومان)</label>
                <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className="w-full text-4xl font-black text-gray-900 placeholder:text-gray-200 outline-none bg-transparent mb-4"
                />

                <div className="w-full h-px bg-gray-100 my-4"></div>

                <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-500">معادل طلای ۱۸ عیار:</span>
                    <span className="text-xl font-black text-gold-600">{toPersianDigits("0.345")} <span className="text-xs font-medium text-gray-400">گرم</span></span>
                </div>

                {/* Swap Icon */}
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 shadow-lg rounded-full flex items-center justify-center text-gray-400">
                    <ArrowDown size={20} />
                </div>
            </div>

            {/* Wallet Balance */}
            <div className="bg-gradient-to-r from-gray-50 to-white p-4 rounded-2xl flex justify-between items-center border border-gray-100 mt-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                        <Wallet size={20} />
                    </div>
                    <div className="text-sm">
                        <p className="font-bold text-gray-800">موجودی کیف پول</p>
                        <p className="text-xs text-gray-400">قابل برداشت</p>
                    </div>
                </div>
                <p className="font-black text-emerald-600 text-lg">{toPersianDigits("24,500,000")}</p>
            </div>

            <button className="w-full h-16 bg-gradient-to-r from-gold-400 to-gold-600 text-white rounded-2xl font-bold text-xl shadow-lg shadow-gold-500/30 mt-8 active:scale-95 transition-transform">
                تایید و خرید
            </button>

            {/* Keypad Placeholder (Visual only as requested) */}
            <div className="grid grid-cols-3 gap-4 mt-8 opacity-50 pointer-events-none grayscale">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
                    <div key={n} className="h-12 flex items-center justify-center text-xl font-bold text-gray-400">{toPersianDigits(n)}</div>
                ))}
                <div></div>
                <div className="h-12 flex items-center justify-center text-xl font-bold text-gray-400">{toPersianDigits(0)}</div>
            </div>
        </div>
    );
}
