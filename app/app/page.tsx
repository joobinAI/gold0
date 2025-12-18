"use client";

import { Wallet, TrendingUp, History, Coins, ArrowRight } from "lucide-react";
import Link from "next/link";
import GoldPriceChart from "@/components/GoldPriceChart";
import { toPersianDigits } from "@/lib/persian";

export default function AppPage() {
    return (
        <div className="px-5 space-y-6 font-sans pb-10">
            {/* Header */}
            <header className="flex justify-between items-center mb-2 pt-2">
                <div>
                    <h1 className="text-xl font-extrabold text-gray-800 tracking-tight">کیف پول <span className="text-gold-500">طلایی</span></h1>
                    <p className="text-xs text-gray-400 font-medium mt-1">خوش آمدید، کاربر گرامی</p>
                </div>
                <Link href="/app/profile">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-gold-100 to-gold-400 border-2 border-white shadow-lg shadow-gold-200 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                        <span className="text-gold-700 font-bold text-lg">U</span>
                    </div>
                </Link>
            </header>

            {/* Price Chart Section */}
            <section className="animate-fade-in">
                <GoldPriceChart />
            </section>

            {/* Quick Actions */}
            <div className="grid grid-cols-4 gap-3">
                {[
                    { label: "خرید", icon: Wallet, bg: "bg-emerald-50", text: "text-emerald-600", hover: "hover:bg-emerald-100", href: "/app/buy" },
                    { label: "فروش", icon: TrendingUp, bg: "bg-rose-50", text: "text-rose-600", hover: "hover:bg-rose-100", href: "/app/sell" },
                    { label: "کیف پول", icon: Coins, bg: "bg-gold-50", text: "text-gold-600", hover: "hover:bg-gold-100", href: "/app" },
                    { label: "تاریخچه", icon: History, bg: "bg-blue-50", text: "text-blue-600", hover: "hover:bg-blue-100", href: "/app" },
                ].map((action, i) => (
                    <Link key={i} href={action.href} className="flex flex-col items-center gap-2 group cursor-pointer">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${action.bg} ${action.text} ${action.hover} shadow-sm transition-all duration-300 transform group-hover:-translate-y-1 group-active:scale-95`}>
                            <action.icon size={22} strokeWidth={2.5} />
                        </div>
                        <span className="text-[10px] font-bold text-gray-500 group-hover:text-gray-800 transition-colors">{action.label}</span>
                    </Link>
                ))}
            </div>

            {/* Market List */}
            <section>
                <div className="flex justify-between items-center mb-4 px-1">
                    <h3 className="font-bold text-gray-800 text-sm">قیمت لحظه‌ای بازار</h3>
                </div>
                <div className="space-y-4">
                    {[
                        { name: "طلای ۱۸ عیار", ticker: "Gold 18k", price: "13,549,000", change: "+0.4%", positive: true },
                        { name: "سکه امامی", ticker: "Coin Emami", price: "41,200,000", change: "-1.2%", positive: false },
                        { name: "شمش طلا", ticker: "Gold Bar", price: "3,450,000", change: "+0.8%", positive: true },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-[1.5rem] bg-white border border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.02)] hover:shadow-lg hover:shadow-gold-500/5 transition-all cursor-pointer group">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-gold-50 to-white border border-gold-100 flex items-center justify-center text-gold-600 shadow-sm group-hover:scale-105 transition-transform">
                                    <Coins size={18} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-800 text-sm">{item.name}</h4>
                                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">{item.ticker}</p>
                                </div>
                            </div>
                            <div className="text-left rtl:text-right">
                                <p className="font-black text-gray-800 text-sm">{toPersianDigits(item.price)} <span className="text-[9px] text-gray-400 font-normal">تومان</span></p>
                                <p className={`text-[10px] font-bold ${item.positive ? 'text-emerald-500' : 'text-rose-500'}`}>{toPersianDigits(item.change)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
