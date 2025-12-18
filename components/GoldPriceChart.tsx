"use client";

import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toPersianDigits, formatPrice } from '@/lib/persian';

const data = [
    { date: '1403/09/20', price: 13200000 },
    { date: '1403/09/21', price: 13350000 },
    { date: '1403/09/22', price: 13280000 },
    { date: '1403/09/23', price: 13450000 },
    { date: '1403/09/24', price: 13540000 },
    { date: '1403/09/25', price: 13600000 },
    { date: '1403/09/26', price: 13561000 },
];

export default function GoldPriceChart() {
    return (
        <div className="w-full h-[250px] bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4 px-2">
                <h3 className="font-bold text-gray-800 text-sm">نمودار قیمت (۷ روز گذشته)</h3>
                <div className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-lg">
                    {toPersianDigits("+۲۰.۵۴٪")}
                </div>
            </div>

            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={data}
                    margin={{ top: 5, right: 0, left: -20, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#d4af37" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke="#f3f4f6" />
                    <XAxis
                        dataKey="date"
                        tickFormatter={(value) => toPersianDigits(value.split('/')[2])}
                        tick={{ fontSize: 10, fill: '#9ca3af' }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <YAxis
                        tickFormatter={(value) => toPersianDigits(value / 1000000)}
                        tick={{ fontSize: 10, fill: '#9ca3af' }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        labelFormatter={(label) => `تاریخ: ${toPersianDigits(label)}`}
                        formatter={(value: any) => [formatPrice(Number(value)), 'قیمت']}
                    />
                    <Area
                        type="monotone"
                        dataKey="price"
                        stroke="#d4af37"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorPrice)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
