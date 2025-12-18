"use client";

import React, { useState } from 'react';
import { ArrowLeft, Smartphone } from 'lucide-react';
import Link from 'next/link';

export default function SignupPage() {
    const [phone, setPhone] = useState('');

    return (
        <div className="h-full flex flex-col px-6 pt-12 pb-6">
            {/* Header Image/Icon */}
            <div className="flex-1 flex flex-col items-center justify-center -mt-10">
                <div className="w-24 h-24 bg-gold-50 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-gold-100 ring-4 ring-white">
                    <Smartphone size={40} className="text-gold-500" />
                </div>
                <h1 className="text-2xl font-extrabold text-gray-900 mb-2">ثبت نام در وال‌گلد</h1>
                <p className="text-gray-500 text-sm text-center max-w-[200px] leading-relaxed">
                    برای دسترسی به بازار آنلاین طلا شماره همراه خود را وارد کنید
                </p>
            </div>

            {/* Form */}
            <div className="w-full space-y-4 mb-20 animate-slide-up">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700 mr-1">شماره تلفن همراه</label>
                    <div className="relative">
                        <input
                            type="tel"
                            placeholder="09123456789"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full h-14 pr-4 pl-12 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-gold-400 focus:shadow-lg focus:shadow-gold-100 transition-all outline-none font-bold text-lg text-left dir-ltr placeholder:text-gray-300"
                            autoFocus
                        />
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                            <Smartphone size={20} />
                        </div>
                    </div>
                </div>

                <button className="w-full h-14 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:bg-black hover:shadow-xl hover:shadow-gray-400/30 transition-all flex items-center justify-center gap-2 active:scale-95">
                    ادامه
                    <ArrowLeft size={20} />
                </button>

                <p className="text-xs text-center text-gray-400 mt-4 leading-6">
                    با ورود به برنامه، <Link href="#" className="underline decoration-gold-400 underline-offset-4 text-gray-600 hover:text-black">قوانین و مقررات</Link> وال‌گلد را می‌پذیرم.
                </p>
            </div>

            <div className="text-center">
                <Link href="/app/login" className="px-6 py-2 rounded-full border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">
                    قبلا ثبت نام کرده‌اید؟ ورود
                </Link>
            </div>
        </div>
    );
}
